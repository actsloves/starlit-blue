"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { currentUserId } from "@/auth";
import { putImage, deleteImage } from "@/lib/storage";
import { newMemorialId, newOwnerToken } from "@/lib/ids";

function toDate(v: FormDataEntryValue | null): Date | null {
  const s = typeof v === "string" ? v.trim() : "";
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d;
}

function str(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

function toInt(v: FormDataEntryValue | null): number | null {
  const n = parseInt(str(v), 10);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function setOwnerCookie(memorialId: string, token: string) {
  const jar = await cookies();
  jar.set(`mem_owner_${memorialId}`, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

// 소유 확인 — 로그인 계정(ownerId) 또는 익명 쿠키 토큰(ownerToken).
export async function isOwner(memorialId: string): Promise<boolean> {
  const m = await db.memorial.findUnique({ where: { id: memorialId }, select: { ownerToken: true, ownerId: true } });
  if (!m) return false;

  const uid = await currentUserId();
  if (uid && m.ownerId === uid) return true;

  const jar = await cookies();
  const token = jar.get(`mem_owner_${memorialId}`)?.value;
  return !!token && token === m.ownerToken;
}

async function assertOwner(memorialId: string) {
  if (!(await isOwner(memorialId))) throw new Error("forbidden");
}

// 첫 안치 — 무료. 로그인한 계정에 연결(자리 게이트: /begin은 로그인 필수).
export async function createMemorial(fd: FormData): Promise<{ id: string } | { error: string }> {
  const ownerId = await currentUserId();
  if (!ownerId) return { error: "로그인이 필요해요." };

  const name = str(fd.get("name"));
  if (!name) return { error: "이름이 필요해요." };

  const wantedPlace = str(fd.get("placeId"));

  // 직접 올린 장소 사진(있으면 이게 배경, placeId는 null).
  let customPlaceImage: string | null = null;
  const placePhoto = fd.get("placePhoto");
  if (wantedPlace === "custom" && placePhoto instanceof File && placePhoto.size > 0) {
    customPlaceImage = (await putImage(placePhoto)).url;
  }

  // 커스텀이 아니면 유효한 장소로 보정(없거나 잘못되면 활성 장소 첫 번째).
  let placeId: string | null = null;
  if (!customPlaceImage) {
    const place =
      (wantedPlace && wantedPlace !== "custom" ? await db.place.findUnique({ where: { id: wantedPlace } }) : null) ??
      (await db.place.findFirst({ where: { active: true }, orderBy: { order: "asc" } }));
    placeId = place?.id ?? null;
  }

  // 아이 사진(선택)
  let photoUrl: string | null = null;
  const photo = fd.get("photo");
  if (photo instanceof File && photo.size > 0) {
    photoUrl = (await putImage(photo)).url;
  }

  const id = newMemorialId();
  const ownerToken = newOwnerToken();

  await db.$transaction(async (tx) => {
    await tx.memorial.create({
      data: {
        id,
        placeId,
        customPlaceImage,
        name,
        ownerId,
        birthDate: toDate(fd.get("birthDate")),
        deathDate: toDate(fd.get("deathDate")),
        daysTogether: toInt(fd.get("daysTogether")),
        epitaph: str(fd.get("epitaph")) || null,
        ownerToken,
      },
    });
    if (photoUrl) {
      await tx.memorialPhoto.create({
        data: { memorialId: id, url: photoUrl, isMain: true, order: 0 },
      });
    }
  });

  await setOwnerCookie(id, ownerToken);
  revalidatePath("/");
  return { id };
}

// 메모리얼에 사진 추가(소유자만).
export async function addPhoto(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const memorialId = str(fd.get("memorialId"));
  if (!memorialId) return { error: "잘못된 요청이에요." };
  try {
    await assertOwner(memorialId);
  } catch {
    return { error: "권한이 없어요." };
  }
  const photo = fd.get("photo");
  if (!(photo instanceof File) || photo.size === 0) return { error: "사진이 필요해요." };

  // 사진은 메모리얼당 최대 3장.
  const count = await db.memorialPhoto.count({ where: { memorialId } });
  if (count >= 3) return { error: "사진은 최대 3장까지 올릴 수 있어요." };

  const { url } = await putImage(photo);
  await db.memorialPhoto.create({
    data: { memorialId, url, caption: str(fd.get("caption")) || null, order: count },
  });
  revalidatePath(`/memorial/${memorialId}`);
  return { ok: true };
}

// 대표(커버) 사진 지정 — 소유자만. 하나만 isMain=true.
export async function setMainPhoto(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const memorialId = str(fd.get("memorialId"));
  const photoId = str(fd.get("photoId"));
  if (!memorialId || !photoId) return { error: "잘못된 요청이에요." };
  try {
    await assertOwner(memorialId);
  } catch {
    return { error: "권한이 없어요." };
  }
  const photo = await db.memorialPhoto.findFirst({ where: { id: photoId, memorialId }, select: { id: true } });
  if (!photo) return { error: "사진을 찾을 수 없어요." };

  await db.$transaction([
    db.memorialPhoto.updateMany({ where: { memorialId }, data: { isMain: false } }),
    db.memorialPhoto.update({ where: { id: photoId }, data: { isMain: true } }),
  ]);
  revalidatePath(`/memorial/${memorialId}`);
  return { ok: true };
}

// 사진 삭제 — 소유자만. 대표를 지우면 남은 것 중 가장 앞을 대표로 승격.
export async function deletePhoto(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const memorialId = str(fd.get("memorialId"));
  const photoId = str(fd.get("photoId"));
  if (!memorialId || !photoId) return { error: "잘못된 요청이에요." };
  try {
    await assertOwner(memorialId);
  } catch {
    return { error: "권한이 없어요." };
  }
  const photo = await db.memorialPhoto.findFirst({
    where: { id: photoId, memorialId },
    select: { id: true, url: true, isMain: true },
  });
  if (!photo) return { error: "사진을 찾을 수 없어요." };

  await db.memorialPhoto.delete({ where: { id: photo.id } });
  await deleteImage(photo.url);

  if (photo.isMain) {
    const next = await db.memorialPhoto.findFirst({ where: { memorialId }, orderBy: { order: "asc" }, select: { id: true } });
    if (next) await db.memorialPhoto.update({ where: { id: next.id }, data: { isMain: true } });
  }
  revalidatePath(`/memorial/${memorialId}`);
  return { ok: true };
}

"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

// TODO(auth): 어드민 보호 — 지금은 로그인 전이라 열려 있음. 배포 전 반드시 게이트.
function str(v: FormDataEntryValue | null): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function updatePlace(fd: FormData): Promise<{ ok: true } | { error: string }> {
  const id = str(fd.get("id"));
  if (!id) return { error: "id가 없어요." };

  const order = Number(str(fd.get("order")));
  await db.place.update({
    where: { id },
    data: {
      titleEn: str(fd.get("titleEn")),
      titleKo: str(fd.get("titleKo")),
      descEn: str(fd.get("descEn")),
      descKo: str(fd.get("descKo")),
      order: Number.isFinite(order) ? order : 0,
      active: str(fd.get("active")) === "on",
    },
  });

  revalidatePath("/admin/places");
  revalidatePath("/begin");
  return { ok: true };
}

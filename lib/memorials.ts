import { db } from "@/lib/db";

export type OwnedMemorial = { id: string; name: string; photoUrl: string | null };

// 로그인 계정이 만든 자리들 — 최근 순. 대표 사진(없으면 첫 사진).
export async function getOwnedMemorials(ownerId: string): Promise<OwnedMemorial[]> {
  const rows = await db.memorial.findMany({
    where: { ownerId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      photos: { orderBy: [{ isMain: "desc" }, { order: "asc" }], take: 1, select: { url: true } },
    },
  });
  return rows.map((r) => ({ id: r.id, name: r.name, photoUrl: r.photos[0]?.url ?? null }));
}

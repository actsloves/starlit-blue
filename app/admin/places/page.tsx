import { db } from "@/lib/db";
import PlaceEditor from "@/components/admin/PlaceEditor";

// 장소(Place) 어드민 — 이미지별 타이틀/내용(en·ko)·노출·순서 편집.
// TODO(auth): 로그인 붙기 전까지 열려 있음. 배포 전 반드시 보호.
export const metadata = { title: "Places · admin" };

export default async function PlacesAdmin() {
  const places = await db.place.findMany({ orderBy: { order: "asc" } });

  return (
    <main className="min-h-[100svh] w-full bg-[#0b0a14] px-5 py-10 text-white/90">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header className="flex items-baseline justify-between">
          <h1 className="text-lg font-medium">Places</h1>
          <span className="text-xs text-white/40">{places.length} places · 저장하면 캐러셀에 바로 반영</span>
        </header>

        {places.length === 0 ? (
          <p className="text-sm text-white/50">
            등록된 장소가 없어요. <code className="text-white/70">public/images/places/</code>에 이미지를 넣고
            <code className="ml-1 text-white/70">npx tsx prisma/seed-places.ts</code>를 실행하세요.
          </p>
        ) : (
          <div className="flex flex-col gap-5">
            {places.map((p) => (
              <PlaceEditor key={p.id} place={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

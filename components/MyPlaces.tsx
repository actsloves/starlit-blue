import Link from "next/link";
import type { OwnedMemorial } from "@/lib/memorials";

// 내 아이들 — 오른쪽 위 계정 아래, 늘 그 자리에서 기다린다. 클릭하면 그 아이에게로.
export default function MyPlaces({
  items,
  labels,
}: {
  items: OwnedMemorial[];
  labels: { title: string; visit: string };
}) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label={labels.title}
      className="soft-scroll fixed right-3 top-16 z-40 flex max-h-[56svh] w-auto flex-col gap-1.5 overflow-y-auto overflow-x-hidden pr-0.5 text-right sm:right-5 sm:w-56 sm:gap-1 sm:pr-1"
    >
      {items.map((m) => (
        <Link
          key={m.id}
          href={`/memorial/${m.id}?lit=1`}
          className="nest-entry group flex items-center justify-end gap-2.5 rounded-full py-1 pl-1 pr-0.5 transition-colors duration-500 sm:pl-3 sm:pr-1"
        >
          <span className="hidden min-w-0 flex-col items-end sm:flex">
            <span className="truncate text-[13px] font-light text-[var(--silver-dim)] transition-colors duration-500 group-hover:text-[var(--silver)]">
              {m.name}
            </span>
            <span className="text-[10px] tracking-wide text-transparent transition-colors duration-500 group-hover:text-[var(--amber-soft)]">
              {labels.visit}
            </span>
          </span>
          <span
            className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-[rgba(217,214,236,0.14)] transition-shadow duration-500 group-hover:ring-[rgba(240,189,131,0.5)] sm:h-8 sm:w-8"
            style={{ boxShadow: "0 0 0 0 rgba(240,189,131,0)" }}
          >
            {m.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.photoUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="flex h-full w-full items-center justify-center bg-[rgba(217,214,236,0.04)] text-[10px] text-[var(--silver-faint)]">
                {m.name.slice(0, 1)}
              </span>
            )}
          </span>
        </Link>
      ))}
    </nav>
  );
}

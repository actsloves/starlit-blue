import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";

export default async function Privacy() {
  const dict = getDictionary(await getLocale());
  const t = dict.legal.privacy;
  return (
    <main className="mx-auto flex min-h-[100svh] max-w-2xl flex-col gap-8 px-6 py-24">
      <Link href="/" className="door-quiet self-start text-sm">
        {dict.common.home}
      </Link>
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-extralight tracking-wide text-[var(--silver)]">{t.title}</h1>
        <p className="text-xs font-light text-[var(--silver-faint)]">{dict.legal.updated}</p>
      </div>
      <div className="flex flex-col gap-5">
        {t.body.map((p, i) => (
          <p key={i} className="text-sm font-light leading-loose text-[var(--silver-dim)]">
            {p}
          </p>
        ))}
      </div>
      <p className="text-xs font-light text-[var(--silver-faint)]">{dict.legal.contact}</p>
    </main>
  );
}

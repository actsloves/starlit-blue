import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.blog.title,
    description: dict.blog.intro,
    alternates: { canonical: "/blog" },
    openGraph: { type: "website", title: `${dict.blog.title} · ${dict.meta.siteName}`, description: dict.blog.intro, url: "/blog" },
  };
}

export default async function BlogIndex() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const posts = getAllPosts();
  const fmtDate = (d: string) =>
    d ? new Date(d).toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "long", day: "numeric" }) : "";

  return (
    <main className="relative min-h-[100svh] w-full">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-24">
        <Link href="/" className="text-[13px] tracking-wide text-[var(--silver-faint)] transition-colors duration-500 hover:text-[var(--silver-dim)]">
          ← {dict.meta.siteName}
        </Link>

        <header className="mb-14 mt-10">
          <h1 className="text-3xl font-extralight tracking-wide text-[var(--silver)]">{dict.blog.title}</h1>
          <p className="mt-3 text-[15px] font-light leading-relaxed text-[var(--silver-dim)]">{dict.blog.intro}</p>
        </header>

        {posts.length === 0 ? (
          <p className="text-sm font-light text-[var(--silver-faint)]">{dict.blog.empty}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-[rgba(217,214,236,0.08)]">
            {posts.map((p) => (
              <li key={p.slug} className="py-7 first:pt-0">
                <Link href={`/blog/${p.slug}`} className="group block">
                  <p className="text-xs tracking-wide text-[var(--silver-faint)]">{fmtDate(p.date)}</p>
                  <h2 className="mt-2 text-xl font-light text-[var(--silver)] transition-colors duration-500 group-hover:text-white">{p.title}</h2>
                  <p className="mt-2 text-[15px] font-light leading-relaxed text-[var(--silver-dim)]">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}

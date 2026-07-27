import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts, getPost } from "@/lib/blog";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";
import MdxArticle from "@/components/blog/MdxArticle";
import BlogCta from "@/components/blog/BlogCta";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  const meta = getDictionary(await getLocale()).meta;
  if (!post) return { title: meta.siteName };
  const title = `${post.meta.title} · ${meta.siteName}`;
  return {
    title: post.meta.title,
    description: post.meta.description,
    keywords: post.meta.keywords,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      siteName: meta.siteName,
      title,
      description: post.meta.description,
      url: `/blog/${slug}`,
      images: [{ url: "/images/world-1.png", alt: post.meta.title }],
    },
    twitter: { card: "summary_large_image", title, description: post.meta.description, images: ["/images/world-1.png"] },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const date = post.meta.date
    ? new Date(post.meta.date).toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "long", day: "numeric" })
    : "";

  return (
    <main className="relative min-h-[100svh] w-full">
      <div className="mx-auto max-w-2xl px-6 py-20 sm:py-24">
        <nav className="text-[13px] tracking-wide text-[var(--silver-faint)]">
          <Link href="/" className="transition-colors duration-500 hover:text-[var(--silver-dim)]">{dict.meta.siteName}</Link>
          <span className="px-2" aria-hidden>·</span>
          <Link href="/blog" className="transition-colors duration-500 hover:text-[var(--silver-dim)]">{dict.blog.title}</Link>
        </nav>

        <article>
          <header className="mb-10 mt-10">
            {date && <p className="text-xs tracking-wide text-[var(--silver-faint)]">{date}</p>}
            <h1 className="mt-3 text-3xl font-extralight leading-tight tracking-wide text-[var(--silver)]">{post.meta.title}</h1>
            {post.meta.description && (
              <p className="mt-4 text-[15px] font-light leading-relaxed text-[var(--silver-dim)]">{post.meta.description}</p>
            )}
          </header>

          <MdxArticle source={post.content} />

          <BlogCta />
        </article>
      </div>
    </main>
  );
}

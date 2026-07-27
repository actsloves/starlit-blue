import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { isOwner } from "@/app/actions/memorial";
import { auth } from "@/auth";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";
import { fmt as tmpl } from "@/lib/fmt";
import { localizePlace } from "@/lib/places";
import Motes from "@/components/Motes";
import ShareLink from "@/components/memorial/ShareLink";
import GuestbookForm from "@/components/memorial/GuestbookForm";
import CommentForm from "@/components/memorial/CommentForm";
import AddPhoto from "@/components/memorial/AddPhoto";
import OwnerPhotoControls from "@/components/memorial/OwnerPhotoControls";
import { LightboxProvider, PhotoTrigger } from "@/components/memorial/Lightbox";

function fmtDate(d: Date | null, locale: string): string | null {
  return d
    ? new Date(d).toLocaleDateString(locale === "ko" ? "ko-KR" : "en-US", { year: "numeric", month: "long", day: "numeric" })
    : null;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const meta = getDictionary(locale).meta;
  const m = await db.memorial.findUnique({
    where: { id },
    select: {
      name: true,
      epitaph: true,
      photos: { orderBy: [{ isMain: "desc" }, { order: "asc" }], take: 1, select: { url: true } },
    },
  });
  if (!m) return { title: meta.siteName };

  const description = m.epitaph || (locale === "ko" ? `${m.name}의 자리 · ${meta.siteName}` : `In memory of ${m.name} · ${meta.siteName}`);
  const image = m.photos[0]?.url ?? "/images/world-1.png";
  const title = `${m.name} · ${meta.siteName}`;
  return {
    title: m.name,
    description,
    robots: { index: false, follow: false }, // 개인 추모 페이지 — 검색 비노출, 공유 링크로만
    openGraph: { type: "profile", siteName: meta.siteName, title, description, url: `/memorial/${id}`, images: [{ url: image, alt: m.name }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function MemorialPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lit?: string }>;
}) {
  const { id } = await params;
  const lit = (await searchParams).lit === "1";

  const locale = await getLocale();
  const dict = getDictionary(locale);
  const t = dict.memorial;

  const m = await db.memorial.findUnique({
    where: { id },
    include: {
      place: true,
      photos: { orderBy: { order: "asc" } },
      posts: {
        orderBy: { createdAt: "desc" },
        include: { comments: { orderBy: { createdAt: "asc" } } },
      },
    },
  });
  if (!m) notFound();

  const owner = await isOwner(id);
  const signedIn = !!(await auth())?.user;
  const main = m.photos.find((p) => p.isMain) ?? m.photos[0] ?? null;
  const gallery = m.photos.filter((p) => p.id !== main?.id);
  // 라이트박스 순서: 대표 사진 먼저, 그다음 갤러리.
  const photoUrls = [main?.url, ...gallery.map((p) => p.url)].filter(Boolean) as string[];
  const birth = fmtDate(m.birthDate, locale);
  const death = fmtDate(m.deathDate, locale);
  const place = m.place ? localizePlace(m.place, locale) : null;
  const sceneImage = m.customPlaceImage ?? place?.image ?? "/images/world-1.png";
  const sceneName = place?.title;

  return (
    <main className="relative min-h-[100svh] w-full overflow-hidden">
      {/* 고른 장소 = 화면 고정 배경. 흐릿+톤다운으로 은은히 보이되 글 가독. 스크롤해도 반복 없음. */}
      <div aria-hidden className="fixed inset-0 z-0">
        <Image
          src={sceneImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{ filter: "blur(4px) brightness(0.82) saturate(1)", transform: "scale(1.06)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,6,15,0.32) 0%, rgba(7,6,15,0.42) 45%, rgba(7,6,15,0.56) 100%)",
          }}
        />
      </div>
      <Motes />

      {/* 홈 — 왼쪽 위(공유 링크로 온 방문자도 처음으로) */}
      <Link
        href="/"
        aria-label={dict.common.home}
        className="fixed left-3 top-4 z-50 flex items-center gap-1.5 text-[13px] tracking-wide text-[var(--silver-faint)] transition-colors duration-700 hover:text-[var(--silver-dim)] sm:left-5 sm:top-5"
        style={{ textShadow: "0 1px 12px rgba(7,6,15,0.9)" }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V21h14V9.5" />
        </svg>
        {dict.common.home}
      </Link>

      <LightboxProvider photos={photoUrls}>
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center gap-8 px-5 py-16 text-center sm:gap-10 sm:px-6 sm:py-24">
        {/* 초상 — 테두리 없이, 부드러운 앰버 글로우 + 가장자리가 배경에 녹아든다 */}
        <div className="flex flex-col items-center gap-5">
          <div
            className="relative h-56 w-56 overflow-hidden rounded-[4px] sm:h-64 sm:w-64"
            style={{ boxShadow: "0 0 64px -6px rgba(240,189,131,0.35), inset 0 0 55px 16px rgba(7,6,15,0.5)" }}
          >
            {main ? (
              <PhotoTrigger index={0} className="absolute inset-0 cursor-zoom-in">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={main.url} alt={m.name} className="h-full w-full object-cover" style={{ filter: "saturate(0.82) brightness(0.86)" }} />
                <span aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(46,38,86,0.25), rgba(10,10,30,0.42))" }} />
              </PhotoTrigger>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[var(--silver-faint)]">
                <span className="text-sm">{t.noPhoto}</span>
              </div>
            )}
          </div>
          <div aria-hidden className="h-6 w-40 rounded-[100%]" style={{ background: "radial-gradient(ellipse, rgba(240,189,131,0.2), rgba(240,189,131,0) 70%)" }} />
          {owner && main && <OwnerPhotoControls memorialId={m.id} photoId={main.id} isMain />}
        </div>

        {/* 이름 · 날짜 · 비석 문구 */}
        <div className="flex flex-col items-center gap-4" style={{ textShadow: "0 1px 16px rgba(7,6,15,0.9)" }}>
          <h1 className={`text-2xl font-light tracking-wide text-[var(--silver)]${lit ? " name-lit" : ""}`}>{m.name}</h1>
          {birth || death ? (
            <p className="text-sm font-light text-[var(--silver-dim)]">
              {birth ?? "…"} — {death ?? "…"}
            </p>
          ) : m.daysTogether ? (
            <p className="text-sm font-light text-[var(--silver-dim)]">
              {tmpl(t.together, { n: m.daysTogether })}
            </p>
          ) : null}
          {m.epitaph && (
            <p className="mt-2 max-w-md whitespace-pre-line text-lg font-extralight leading-loose text-[var(--silver)]">“{m.epitaph}”</p>
          )}
          {sceneName && (
            <p className="mt-2 text-xs tracking-wide text-[var(--silver-faint)]">{sceneName}</p>
          )}
        </div>

        {/* 갤러리 + 소유자 사진 추가 */}
        <div className="flex w-full flex-col items-center gap-5">
          {gallery.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {gallery.map((p, i) => (
                <div key={p.id} className="flex flex-col items-center">
                  <PhotoTrigger index={i + 1} className="cursor-zoom-in">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.url} alt="" className="h-20 w-20 rounded-[2px] object-cover opacity-85 transition-opacity duration-300 hover:opacity-100" />
                  </PhotoTrigger>
                  {owner && <OwnerPhotoControls memorialId={m.id} photoId={p.id} isMain={false} />}
                </div>
              ))}
            </div>
          )}
          {owner && m.photos.length < 3 && <AddPhoto memorialId={m.id} />}
        </div>

        {/* 공유 */}
        <div className="flex w-full flex-col items-center gap-3" style={{ textShadow: "0 1px 14px rgba(7,6,15,0.9)" }}>
          <p className="text-xs font-light tracking-wide text-[var(--silver-faint)]">{t.shareHint}</p>
          <ShareLink id={m.id} />
        </div>

        {/* 그 아이에게 남기는 말 */}
        <section
          className="mt-6 flex w-full flex-col items-center gap-8 border-t border-[rgba(217,214,236,0.1)] pt-12"
          style={{ textShadow: "0 1px 14px rgba(7,6,15,0.85)" }}
        >
          <h2 className="text-sm tracking-[0.2em] text-[var(--silver-dim)]">{tmpl(t.guestbook.heading, { name: m.name })}</h2>

          <GuestbookForm memorialId={m.id} petName={m.name} signedIn={signedIn} />

          {m.posts.length > 0 && (
            <ul className="mt-4 flex w-full max-w-lg flex-col gap-8">
              {m.posts.map((post) => (
                <li key={post.id} className="flex flex-col gap-2 text-left">
                  <p className="whitespace-pre-wrap text-sm font-light leading-relaxed text-[var(--silver)]">{post.body}</p>
                  <p className="text-xs text-[var(--silver-faint)]">
                    {post.authorName || dict.common.anon} · {fmtDate(post.createdAt, locale)}
                  </p>

                  {post.comments.length > 0 && (
                    <ul className="mt-1 flex flex-col gap-2 border-l border-[rgba(217,214,236,0.12)] pl-4">
                      {post.comments.map((c) => (
                        <li key={c.id} className="flex flex-col">
                          <p className="whitespace-pre-wrap text-[13px] font-light leading-relaxed text-[var(--silver-dim)]">{c.body}</p>
                          <p className="text-[11px] text-[var(--silver-faint)]">
                            {c.authorName || dict.common.anon} · {fmtDate(c.createdAt, locale)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="pl-1">
                    <CommentForm postId={post.id} memorialId={m.id} signedIn={signedIn} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      </LightboxProvider>
    </main>
  );
}

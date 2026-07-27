import type { Metadata, Viewport } from "next";
import { Noto_Serif_KR } from "next/font/google";
import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";
import { auth, signOut } from "@/auth";
import { LocaleProvider } from "@/components/LocaleProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SoundToggle from "@/components/SoundToggle";
import MyPlaces from "@/components/MyPlaces";
import { getOwnedMemorials } from "@/lib/memorials";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const serif = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  variable: "--font-serif",
  display: "swap",
  preload: false, // 한글 글리프는 크므로 프리로드하지 않는다
});

export async function generateMetadata(): Promise<Metadata> {
  const m = getDictionary(await getLocale()).meta;
  const locale = await getLocale();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: m.title, template: m.titleTemplate },
    description: m.description,
    applicationName: m.siteName,
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: m.siteName,
      title: m.title,
      description: m.description,
      url: "/",
      locale: locale === "ko" ? "ko_KR" : "en_US",
      images: [{ url: "/images/world-1.png", alt: m.siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: ["/images/world-1.png"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#07060f",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const session = await auth();
  const firstName = session?.user?.name?.split(" ")[0];
  const ownerId = session?.user ? (session.user as { id?: string }).id : null;
  const myPlaces = ownerId ? await getOwnedMemorials(ownerId) : [];
  return (
    <html lang={locale} className={serif.variable}>
      <body>
        <LocaleProvider dict={dict} locale={locale}>
          {children}
          {/* 계정 · 언어 선택 — 오른쪽 위, 어디서나 */}
          <div
            className="fixed right-3 top-4 z-50 flex items-center gap-3 sm:right-5 sm:top-5 sm:gap-4"
            style={{ textShadow: "0 1px 10px rgba(7,6,15,0.95), 0 0 3px rgba(7,6,15,0.85)" }}
          >
            {session?.user ? (
              <div className="flex items-center gap-2 text-[13px] tracking-wide text-[var(--silver-dim)]">
                {firstName && (
                  <>
                    <span>{firstName}</span>
                    <span aria-hidden>·</span>
                  </>
                )}
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/" });
                  }}
                >
                  <button type="submit" className="transition-colors duration-700 hover:text-[var(--silver-dim)]">
                    {dict.common.signOut}
                  </button>
                </form>
              </div>
            ) : (
              <Link
                href="/enter"
                className="text-[13px] tracking-wide text-[var(--silver-dim)] transition-colors duration-700 hover:text-[var(--silver)]"
              >
                {dict.common.signIn}
              </Link>
            )}
            <LanguageSwitcher locale={locale} />
          </div>
          {/* 내 아이들 — 계정 아래, 언제든 갈 수 있도록 */}
          <MyPlaces items={myPlaces} labels={{ title: dict.nest.title, visit: dict.nest.visit }} />
          {/* 소리 — 오른쪽 아래, 기본 꺼짐 */}
          <div className="fixed bottom-5 right-6 z-50">
            <SoundToggle />
          </div>
        </LocaleProvider>
        {/* Google Analytics 4 — NEXT_PUBLIC_GA_ID 설정 시에만 로딩 */}
        {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
      </body>
    </html>
  );
}

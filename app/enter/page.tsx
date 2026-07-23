import Link from "next/link";
import { redirect } from "next/navigation";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";
import { auth, signIn } from "@/auth";

// 로그인 페이지 — 구글(+ 개발용 dev). 'Make a place'로 왔으면(next) 그 문맥으로 안내.
export default async function Enter({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const t = getDictionary(await getLocale()).enter;
  const session = await auth();
  const isDev = process.env.NODE_ENV !== "production";

  // 오픈 리다이렉트 방지: 내부 경로(/…)만 허용.
  const nextParam = (await searchParams).next;
  const gated = typeof nextParam === "string" && nextParam.startsWith("/");
  const dest = gated ? nextParam! : "/";

  // 이미 로그인된 채 게이트로 왔다면 곧장 목적지로.
  if (session?.user && gated) redirect(dest);

  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="flex flex-col items-center gap-3">
        <h1 className="text-2xl font-extralight tracking-wide text-[var(--silver)]">
          {session?.user ? t.title : gated ? t.gateTitle : t.title}
        </h1>
        <p className="max-w-sm text-sm font-light leading-loose text-[var(--silver-dim)]">
          {session?.user ? t.signedIn : gated ? t.gateSubtitle : t.subtitle}
        </p>
      </div>

      {session?.user ? (
        <Link href={dest} className="door text-[15px]">
          {t.back}
        </Link>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: dest });
            }}
          >
            <button type="submit" className="door text-[15px]">
              <span className="flex items-center gap-2.5">
                <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden>
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6 1.5 7.4 2.8l5.5-5.4C33.6 3.5 29.3 2 24 2 14.6 2 6.5 7.4 2.6 15.3l6.4 5c1.9-5.6 7.1-9.8 15-9.8z" />
                  <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-2.8-.4-4H24v7.6h12.7c-.3 2-1.7 5-4.9 7l6.3 4.9c3.7-3.4 6-8.4 6-15.5z" />
                  <path fill="#FBBC05" d="M9 28.3c-.5-1.4-.8-2.8-.8-4.3s.3-2.9.8-4.3l-6.4-5C1.1 17.6 0 20.7 0 24s1.1 6.4 2.6 9.3l6.4-5z" />
                  <path fill="#34A853" d="M24 46c5.3 0 9.7-1.7 13-4.7l-6.3-4.9c-1.7 1.2-4 2-6.7 2-7.9 0-13.1-4.2-15-9.8l-6.4 5C6.5 40.6 14.6 46 24 46z" />
                </svg>
                {t.google}
              </span>
            </button>
          </form>

          {isDev && (
            <form
              action={async () => {
                "use server";
                await signIn("dev", { redirectTo: dest });
              }}
            >
              <button type="submit" className="door-quiet text-sm">
                {t.dev}
              </button>
            </form>
          )}

          {/* 약관 동의 안내 — Stripe/분쟁 대비 최소 고지 */}
          <p className="mt-1 max-w-xs text-[11px] font-light leading-relaxed text-[var(--silver-faint)]">
            {t.legalPre}{" "}
            <Link href="/terms" className="underline decoration-[rgba(217,214,236,0.3)] underline-offset-2 hover:text-[var(--silver-dim)]">
              {t.terms}
            </Link>{" "}
            {t.legalAnd}{" "}
            <Link href="/privacy" className="underline decoration-[rgba(217,214,236,0.3)] underline-offset-2 hover:text-[var(--silver-dim)]">
              {t.privacy}
            </Link>
            .
          </p>
        </div>
      )}

      {!session?.user && (
        <Link href="/" className="door-quiet text-sm">
          {t.back}
        </Link>
      )}
    </main>
  );
}

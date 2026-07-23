import Image from "next/image";
import Link from "next/link";
import LivingLight from "./LivingLight";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";

// 첫 문턱 — 그리움의 황혼. 시스템(별밭) 없이, 상실을 먼저 안아준다.
// 정교화: 어둠에서 세계가 떠오르고(threshold), 살아있는 빛(Canvas)이 흐르고, 필름 그레인·비네트가 얹힌다.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export default async function DuskThreshold() {
  const t = getDictionary(await getLocale()).threshold;
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[var(--night)]">
      {/* 세계 — 어둠에서 천천히 떠오른다 */}
      <div className="threshold-image absolute inset-0">
        <Image src="/images/world-1.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
      </div>

      {/* 텍스트 가독을 위한 위·아래 그라데이션 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,6,15,0.55) 0%, rgba(7,6,15,0.05) 28%, rgba(7,6,15,0.05) 55%, rgba(7,6,15,0.8) 100%)",
        }}
      />
      {/* 중앙 시구 뒤 깊이 */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 45% at 50% 46%, rgba(7,6,15,0.5) 0%, rgba(7,6,15,0) 60%)" }}
      />

      {/* 살아있는 빛 */}
      <LivingLight count={64} />

      {/* 비네트 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 52%, rgba(5,5,13,0.6) 100%)" }}
      />
      {/* 필름 그레인 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: GRAIN, backgroundSize: "140px 140px", opacity: 0.06, mixBlendMode: "overlay" }}
      />

      {/* 시 한 줄 + 조용한 문 하나 */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1
          className="content-rise delay-1 max-w-[26ch] text-2xl font-extralight leading-relaxed text-[var(--silver)] sm:text-3xl md:text-[2.4rem] md:leading-[1.5]"
          style={{ textShadow: "0 2px 24px rgba(7,6,15,0.7)" }}
        >
          {t.titleL1}
          <br />
          {t.titleL2}
        </h1>
        <p
          className="content-rise delay-2 mt-5 text-sm font-light tracking-wide text-[var(--silver-dim)] sm:text-base"
          style={{ textShadow: "0 2px 18px rgba(7,6,15,0.8)" }}
        >
          {t.subtitle}
        </p>

        <div className="content-rise delay-3 mt-12 flex flex-col items-center gap-5">
          <Link href="/begin" className="door text-[15px]">
            {t.primary}
          </Link>
        </div>
      </div>
    </section>
  );
}

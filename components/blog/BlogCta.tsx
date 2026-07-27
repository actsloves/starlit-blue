import Link from "next/link";
import { getLocale } from "@/lib/locale-server";
import { getDictionary } from "@/lib/i18n";

// 글 끝의 조용한 권유 — 권하지 않고 느끼게. /begin(로그인 게이트)으로.
export default async function BlogCta() {
  const dict = getDictionary(await getLocale());
  return (
    <aside className="mt-16 flex flex-col items-center gap-5 border-t border-[rgba(217,214,236,0.12)] pt-12 text-center">
      <p className="max-w-md text-[15px] font-light leading-loose text-[var(--silver-dim)]">{dict.blog.ctaBody}</p>
      <Link href="/begin" className="door text-[15px]">
        {dict.threshold.primary}
      </Link>
    </aside>
  );
}

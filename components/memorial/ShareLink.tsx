"use client";

import { useEffect, useState } from "react";
import { useI18n } from "../LocaleProvider";

// 공유 링크 — 사랑하는 사람과 함께 찾아올 수 있도록.
export default function ShareLink({ id }: { id: string }) {
  const t = useI18n().dict.memorial;
  const [copied, setCopied] = useState(false);
  // 서버/첫 클라 렌더를 일치시키고(하이드레이션), 마운트 후 절대 URL로 올린다.
  const [url, setUrl] = useState(`/memorial/${id}`);
  useEffect(() => {
    setUrl(`${window.location.origin}/memorial/${id}`);
  }, [id]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      /* 클립보드 권한 없을 수 있음 — 조용히 무시 */
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={copy}
        className="max-w-sm break-all rounded-[3px] border border-[rgba(217,214,236,0.18)] px-5 py-3 text-sm font-light text-[var(--silver-dim)] transition-colors duration-700 hover:border-[rgba(240,189,131,0.4)] hover:text-[var(--silver)]"
      >
        {url}
      </button>
      <p className="h-4 text-xs text-[var(--amber-soft)]">{copied ? t.copied : ""}</p>
    </div>
  );
}

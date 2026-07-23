"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/lib/i18n";

// 구석의 작은 언어 선택. 쿠키에 저장(localStorage 미사용) 후 새로고침.
// 언어가 늘어나도 lib/i18n 의 locales/localeLabels 만 추가하면 그대로 동작.
export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const choose = (code: Locale) => {
    document.cookie = `locale=${code}; path=/; max-age=31536000; samesite=lax`;
    setOpen(false);
    if (code !== locale) router.refresh();
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1 text-[13px] tracking-wide text-[var(--silver-dim)] transition-colors duration-700 hover:text-[var(--silver)]"
      >
        {localeLabels[locale]}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 mt-3 min-w-[7rem] overflow-hidden rounded-[3px] border border-[rgba(217,214,236,0.14)] bg-[rgba(7,6,15,0.82)] py-1 backdrop-blur-sm"
        >
          {locales.map((code) => (
            <li key={code}>
              <button
                type="button"
                role="option"
                aria-selected={code === locale}
                onClick={() => choose(code)}
                className={`block w-full px-4 py-2 text-left text-[13px] tracking-wide transition-colors duration-500 hover:text-[var(--silver)] ${
                  code === locale ? "text-[var(--silver)]" : "text-[var(--silver-dim)]"
                }`}
              >
                {localeLabels[code]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

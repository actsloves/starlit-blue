"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// 사진 라이트박스 — 썸네일 클릭 시 크게, ‹ › 로 다음/이전, Esc·바깥클릭으로 닫기.
const Ctx = createContext<{ open: (i: number) => void } | null>(null);

export function LightboxProvider({ photos, children }: { photos: string[]; children: React.ReactNode }) {
  const [idx, setIdx] = useState<number | null>(null);
  const open = useCallback((i: number) => setIdx(i), []);
  const close = useCallback(() => setIdx(null), []);
  const go = useCallback(
    (d: number) => setIdx((v) => (v === null ? v : (v + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [idx, close, go]);

  const many = photos.length > 1;

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {idx !== null && photos[idx] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
          onClick={close}
        >
          <button
            type="button"
            aria-label="close"
            onClick={close}
            className="absolute right-5 top-5 z-10 text-white/60 transition-colors hover:text-white"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>

          {many && (
            <button
              type="button"
              aria-label="prev"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              className="absolute left-2 z-10 p-3 text-white/60 transition-colors hover:text-white sm:left-6"
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="15 18 9 12 15 6" /></svg>
            </button>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[idx]}
            alt=""
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-[92vw] rounded-[3px] object-contain shadow-2xl"
          />

          {many && (
            <button
              type="button"
              aria-label="next"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              className="absolute right-2 z-10 p-3 text-white/60 transition-colors hover:text-white sm:right-6"
            >
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          )}

          {many && (
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-wide text-white/45">
              {idx + 1} / {photos.length}
            </span>
          )}
        </div>
      )}
    </Ctx.Provider>
  );
}

export function PhotoTrigger({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(Ctx);
  return (
    <button type="button" onClick={() => ctx?.open(index)} className={className}>
      {children}
    </button>
  );
}

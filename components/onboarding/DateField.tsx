"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// 로케일에 맞는 날짜 피커(달력 팝업). 네이티브 date는 형식이 브라우저 로케일을 따라가서 대체.
// 값은 "yyyy-mm-dd"(서버 액션 new Date()와 호환). 상단 월/년 빠른 선택 + 날짜 그리드.

function parse(v: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
  return m ? { y: +m[1], mo: +m[2], d: +m[3] } : null;
}
const iso = (y: number, mo: number, d: number) =>
  `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

export default function DateField({
  value,
  onChange,
  locale,
}: {
  value: string;
  onChange: (v: string) => void;
  locale: string;
}) {
  const loc = locale === "ko" ? "ko-KR" : "en-US";
  const parsed = parse(value);
  const today = new Date();
  const thisYear = today.getFullYear();

  const [open, setOpen] = useState(false);
  const [vy, setVy] = useState(parsed?.y ?? thisYear);
  const [vm, setVm] = useState(parsed?.mo ?? today.getMonth() + 1); // 1-based
  const ref = useRef<HTMLDivElement>(null);

  // 열 때 보이는 달을 현재 값 기준으로 맞춘다.
  useEffect(() => {
    if (open && parsed) {
      setVy(parsed.y);
      setVm(parsed.mo);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // 바깥 클릭 시 닫기
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const years = useMemo(() => Array.from({ length: thisYear - 1979 }, (_, i) => thisYear - i), [thisYear]);
  const months = useMemo(
    () => Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleDateString(loc, { month: "long" })),
    [loc],
  );
  const weekdays = useMemo(
    () => Array.from({ length: 7 }, (_, i) => new Date(2001, 0, 7 + i).toLocaleDateString(loc, { weekday: "short" })),
    [loc],
  );

  const label = parsed
    ? new Date(parsed.y, parsed.mo - 1, parsed.d).toLocaleDateString(loc, { year: "numeric", month: "long", day: "numeric" })
    : locale === "ko" ? "날짜 선택" : "Select a date";

  const firstDow = new Date(vy, vm - 1, 1).getDay();
  const daysInMonth = new Date(vy, vm, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const step = (delta: number) => {
    let m = vm + delta;
    let y = vy;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    setVm(m);
    setVy(y);
  };

  const pick = (d: number) => {
    onChange(iso(vy, vm, d));
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative w-full max-w-xs">
      {/* 트리거 — 밑줄 필드 + 달력 아이콘 */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between border-b border-[rgba(217,214,236,0.22)] pb-2 text-left text-base font-light outline-none transition-colors duration-500 hover:border-[rgba(240,189,131,0.4)]"
      >
        <span className={parsed ? "text-[var(--silver)]" : "text-[var(--silver-faint)]"}>{label}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--silver-dim)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>

      {/* 달력 팝업 */}
      {open && (
        <div className="absolute left-1/2 top-full z-40 mt-3 w-[280px] -translate-x-1/2 rounded-[4px] border border-[rgba(217,214,236,0.16)] bg-[rgba(9,8,20,0.96)] p-4 backdrop-blur-sm">
          {/* 헤더: 이전달 · 월/년 선택 · 다음달 */}
          <div className="mb-3 flex items-center justify-between gap-2">
            <button type="button" aria-label="prev" onClick={() => step(-1)} className="p-1 text-[var(--silver-dim)] hover:text-[var(--silver)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <div className="flex items-center gap-1.5">
              <select value={vm} onChange={(e) => setVm(+e.target.value)} aria-label={locale === "ko" ? "월" : "Month"} className="appearance-none bg-transparent text-center text-sm font-light text-[var(--silver)] outline-none">
                {months.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}
              </select>
              <select value={vy} onChange={(e) => setVy(+e.target.value)} aria-label={locale === "ko" ? "년" : "Year"} className="appearance-none bg-transparent text-center text-sm font-light text-[var(--silver)] outline-none">
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
            <button type="button" aria-label="next" onClick={() => step(1)} className="p-1 text-[var(--silver-dim)] hover:text-[var(--silver)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>

          {/* 요일 */}
          <div className="mb-1 grid grid-cols-7 text-center text-[10px] tracking-wide text-[var(--silver-faint)]">
            {weekdays.map((w, i) => <span key={i} className="py-1">{w}</span>)}
          </div>

          {/* 날짜 그리드 */}
          <div className="grid grid-cols-7 gap-y-1 text-center">
            {cells.map((d, i) => {
              const selected = !!parsed && parsed.y === vy && parsed.mo === vm && parsed.d === d;
              return d === null ? (
                <span key={i} />
              ) : (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(d)}
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-light transition-colors duration-300 ${
                    selected ? "bg-[rgba(240,189,131,0.85)] text-[#12101c]" : "text-[var(--silver-dim)] hover:bg-[rgba(240,189,131,0.14)] hover:text-[var(--silver)]"
                  }`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

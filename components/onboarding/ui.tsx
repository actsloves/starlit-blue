"use client";

import type { ReactNode } from "react";
import { useI18n } from "../LocaleProvider";

// 의식의 공통 조각들 — 모두 고요하고 절제되게.

export function Prompt({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`text-balance text-xl font-extralight leading-relaxed text-[var(--silver)] sm:text-2xl sm:leading-relaxed ${className}`}
      style={{ textShadow: "0 2px 20px rgba(7,6,15,0.6)" }}
    >
      {children}
    </p>
  );
}

export function Whisper({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-sm font-light leading-loose text-[var(--silver-dim)] ${className}`}>
      {children}
    </p>
  );
}

// 나직한 글 입력(밑줄만). 폼이 아니라 한 마디를 적는 느낌.
export function Field({
  value,
  onChange,
  placeholder,
  autoFocus,
  center = true,
  type = "text",
  lang,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  center?: boolean;
  type?: string;
  lang?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      autoFocus={autoFocus}
      placeholder={placeholder}
      lang={lang}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full max-w-sm border-b border-[rgba(217,214,236,0.22)] bg-transparent pb-2 text-lg font-light text-[var(--silver)] caret-[var(--amber)] outline-none transition-colors duration-700 placeholder:text-[var(--silver-faint)] focus:border-[rgba(240,189,131,0.5)] ${
        center ? "text-center" : ""
      }`}
    />
  );
}

// 주(主) 행동 — 요란하지 않은 문.
export function RiteButton({
  children,
  onClick,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="door text-[15px] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

// 보조 행동 — 텍스트 링크 톤(건너뛰기·다시 등).
export function QuietButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="door-quiet text-sm">
      {children}
    </button>
  );
}

// 되돌아가기 — 구석에 아주 작게.
export function BackLink({ onClick }: { onClick: () => void }) {
  const { dict } = useI18n();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dict.common.back}
      className="absolute left-6 top-6 z-30 flex items-center gap-1.5 text-[13px] tracking-wide text-[var(--silver-faint)] transition-colors duration-700 hover:text-[var(--silver-dim)]"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <polyline points="15 18 9 12 15 6" />
      </svg>
      {dict.common.back}
    </button>
  );
}

// 한 단계의 공통 레이아웃 — 화면 가운데, 너른 여백.
export function StepShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100svh] w-full flex-col items-center justify-center gap-8 px-5 py-20 text-center sm:gap-10 sm:px-6 sm:py-24">
      {children}
    </div>
  );
}

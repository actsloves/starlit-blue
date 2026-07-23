"use client";

import type { StepProps } from "../types";
import { useI18n } from "../../LocaleProvider";
import { fmt } from "@/lib/fmt";
import DateField from "../DateField";
import { Prompt, Whisper, RiteButton, QuietButton, StepShell } from "../ui";

// 2. 출생~사망 — 태어난 날 / 떠난 날. 건너뛰기 가능.
export default function Step2Dates({ data, set, next }: StepProps) {
  const { dict, locale } = useI18n();
  const t = dict.rite.s2;
  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">{fmt(t.prompt, { name: data.name })}</Prompt>

      <div className="rite-rise rite-d2 relative z-30 flex w-full max-w-sm flex-col gap-8">
        <div className="flex flex-col items-center gap-3">
          <Whisper>{t.born}</Whisper>
          <DateField locale={locale} value={data.birthDate} onChange={(v) => set({ birthDate: v })} />
        </div>
        <div className="flex flex-col items-center gap-3">
          <Whisper>{t.parted}</Whisper>
          <DateField locale={locale} value={data.deathDate} onChange={(v) => set({ deathDate: v })} />
        </div>
      </div>

      {/* 또는, 대략 며칠 (날짜를 모를 때) */}
      <div className="rite-rise rite-d3 flex w-full max-w-sm flex-col items-center gap-3">
        <Whisper className="text-center">{t.orDays}</Whisper>
        <div className="flex items-baseline gap-2">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            value={data.daysTogether}
            onChange={(e) => set({ daysTogether: e.target.value })}
            placeholder={t.daysPlaceholder}
            className="w-28 border-b border-[rgba(217,214,236,0.22)] bg-transparent pb-1.5 text-center text-lg font-light text-[var(--silver)] caret-[var(--amber)] outline-none transition-colors duration-500 placeholder:text-[var(--silver-faint)] focus:border-[rgba(240,189,131,0.5)]"
          />
          <span className="text-sm font-light text-[var(--silver-dim)]">{t.daysUnit}</span>
        </div>
      </div>

      <div className="rite-rise rite-d4 mt-2 flex flex-col items-center gap-5">
        <RiteButton onClick={next}>{t.next}</RiteButton>
        <QuietButton onClick={next}>{t.skip}</QuietButton>
      </div>
    </StepShell>
  );
}

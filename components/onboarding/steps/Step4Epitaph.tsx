"use client";

import type { StepProps } from "../types";
import { useI18n } from "../../LocaleProvider";
import { fmt } from "@/lib/fmt";
import { Prompt, Whisper, RiteButton, QuietButton, StepShell } from "../ui";

// 4. 비석 문구 — 짧은 한 줄. 선택.
export default function Step4Epitaph({ data, set, next }: StepProps) {
  const t = useI18n().dict.rite.s4;
  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">{fmt(t.prompt, { name: data.name })}</Prompt>
      <Whisper className="rite-rise rite-d2">{t.whisper}</Whisper>

      <div className="rite-rise rite-d2 w-full max-w-md">
        <textarea
          value={data.epitaph}
          onChange={(e) => set({ epitaph: e.target.value })}
          rows={2}
          maxLength={80}
          placeholder={t.placeholder}
          autoFocus
          className="w-full resize-none border-b border-[rgba(217,214,236,0.22)] bg-transparent pb-2 text-center text-lg font-light leading-relaxed text-[var(--silver)] caret-[var(--amber)] outline-none transition-colors duration-700 placeholder:text-[var(--silver-faint)] focus:border-[rgba(240,189,131,0.5)]"
        />
      </div>

      <div className="rite-rise rite-d3 mt-2 flex flex-col items-center gap-5">
        <RiteButton onClick={next}>{t.next}</RiteButton>
        <QuietButton onClick={next}>{t.skip}</QuietButton>
      </div>
    </StepShell>
  );
}

"use client";

import type { StepProps } from "../types";
import { useI18n } from "../../LocaleProvider";
import { Prompt, Whisper, RiteButton, StepShell } from "../ui";

// 0. 진입 — 폼으로 점프 금지. 화면이 고요해지며 한 줄.
export default function Step0Enter({ next }: StepProps) {
  const t = useI18n().dict.rite.s0;
  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">
        {t.line1}
        <br />
        {t.line2}
      </Prompt>
      <div className="rite-rise rite-d3 mt-6">
        <RiteButton onClick={next}>{t.start}</RiteButton>
      </div>
      <Whisper className="rite-rise rite-d4">{t.whisper}</Whisper>
    </StepShell>
  );
}

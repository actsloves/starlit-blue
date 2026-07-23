"use client";

import type { StepProps } from "../types";
import { useI18n } from "../../LocaleProvider";
import { Prompt, Field, RiteButton, StepShell } from "../ui";

// 1. 이름 — 이후 모든 카피에서 {name}.
export default function Step1Name({ data, set, next }: StepProps) {
  const t = useI18n().dict.rite.s1;
  const name = data.name.trim();
  const submit = () => {
    if (name) next();
  };
  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">{t.prompt}</Prompt>
      <div className="rite-rise rite-d2 w-full max-w-sm">
        <Field value={data.name} onChange={(v) => set({ name: v })} placeholder={t.placeholder} autoFocus />
      </div>
      <div className="rite-rise rite-d3 mt-4">
        <RiteButton onClick={submit} disabled={!name}>
          {t.next}
        </RiteButton>
      </div>
    </StepShell>
  );
}

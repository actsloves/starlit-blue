"use client";

import { useRef } from "react";
import type { StepProps } from "../types";
import { useI18n } from "../../LocaleProvider";
import { fmt } from "@/lib/fmt";
import { Prompt, Whisper, RiteButton, QuietButton, StepShell } from "../ui";

// 3. 사진 — 단순 업로드 + 황혼 프레이밍(AI 되살림·여러 안 제거). 실제 File을 보존한다.
export default function Step3Photo({ data, set, next }: StepProps) {
  const t = useI18n().dict.rite.s3;
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set({ photoFile: file, photoPreview: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">{fmt(t.prompt, { name: data.name })}</Prompt>
      <Whisper className="rite-rise rite-d2">{t.whisper}</Whisper>

      <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />

      {data.photoPreview ? (
        <div className="rite-rise flex flex-col items-center gap-6">
          <div
            className="relative h-56 w-56 overflow-hidden rounded-[3px] sm:h-64 sm:w-64"
            style={{ boxShadow: "0 0 60px -10px rgba(240,189,131,0.35), inset 0 0 70px 18px rgba(7,6,15,0.5)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.photoPreview}
              alt=""
              className="h-full w-full object-cover"
              style={{ filter: "saturate(0.78) brightness(0.82)" }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ background: "linear-gradient(160deg, rgba(46,38,86,0.4), rgba(10,10,30,0.5))" }}
            />
          </div>
          <QuietButton onClick={() => fileRef.current?.click()}>{t.another}</QuietButton>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="rite-rise rite-d2 flex h-44 w-44 flex-col items-center justify-center gap-3 rounded-[3px] border border-dashed border-[rgba(217,214,236,0.25)] text-[var(--silver-faint)] transition-colors duration-700 hover:border-[rgba(240,189,131,0.45)] hover:text-[var(--silver-dim)]"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span className="text-[13px] tracking-wide">{t.upload}</span>
        </button>
      )}

      <div className="rite-rise rite-d3 mt-2 flex flex-col items-center gap-4">
        <RiteButton onClick={next} disabled={!data.photoPreview}>
          {t.next}
        </RiteButton>
        <QuietButton onClick={next}>{t.later}</QuietButton>
      </div>
    </StepShell>
  );
}

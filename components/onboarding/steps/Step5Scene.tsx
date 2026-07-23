"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { StepProps } from "../types";
import { CUSTOM_PLACE } from "../types";
import { useI18n } from "../../LocaleProvider";
import { fmt } from "@/lib/fmt";
import { Prompt, Whisper, RiteButton, QuietButton, StepShell } from "../ui";

// 5. 자리 = 장소 고르기. 준비된 15개는 캐러셀, '직접 올린 자리'는 아래 별도 버튼+안내로.
export default function Step5Scene({ data, set, next, places }: StepProps) {
  const t = useI18n().dict.rite.s5;
  const fileRef = useRef<HTMLInputElement>(null);

  const startIndex = Math.max(0, places.findIndex((p) => p.id === data.placeId));
  const [idx, setIdx] = useState(startIndex);
  const custom = data.placeId === CUSTOM_PLACE && !!data.placePhotoPreview;
  const place = places[idx];
  const many = places.length > 1;

  const move = (delta: number) => {
    const n = (idx + delta + places.length) % places.length;
    setIdx(n);
    set({ placeId: places[n].id }); // 화살표를 넘기면 커스텀 해제
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set({ placePhotoFile: file, placePhotoPreview: String(reader.result), placeId: CUSTOM_PLACE });
    reader.readAsDataURL(file);
  };

  const confirm = () => {
    if (!custom && !place) return;
    set({ placeId: custom ? CUSTOM_PLACE : place.id });
    next();
  };

  return (
    <StepShell>
      <Prompt className="rite-rise rite-d1">{fmt(t.prompt, { name: data.name })}</Prompt>

      <input ref={fileRef} type="file" accept="image/*" onChange={onFile} className="hidden" />

      {/* 메인: 커스텀이면 올린 사진, 아니면 캐러셀 장소 */}
      <div className="rite-rise rite-d2 flex w-full max-w-3xl items-center gap-3 sm:gap-5">
        <Arrow dir="left" onClick={() => move(-1)} show={many && !custom} />
        <div className="relative aspect-[16/9] flex-1 overflow-hidden rounded-[3px]">
          {custom ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.placePhotoPreview!} alt="" className="h-full w-full object-cover" />
          ) : (
            place && (
              <Image key={place.id} src={place.image} alt={place.title} fill sizes="(max-width: 768px) 90vw, 44rem" className="rite-unveil object-cover" />
            )
          )}
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 80px 20px rgba(7,6,15,0.5)" }} />
        </div>
        <Arrow dir="right" onClick={() => move(1)} show={many && !custom} />
      </div>

      {/* 이름/캡션 + 점 */}
      <div className="flex min-h-[3.5rem] flex-col items-center gap-2">
        <p className="text-base font-light tracking-wide text-[var(--silver)]">{custom ? t.ownTitle : place?.title}</p>
        {custom ? <Whisper>{t.ownCaption}</Whisper> : place?.caption && <Whisper>{place.caption}</Whisper>}
        {many && !custom && (
          <div className="mt-1 flex items-center gap-1.5">
            {places.map((p, i) => (
              <span key={p.id} className="h-1 w-1 rounded-full transition-colors duration-500" style={{ background: i === idx ? "var(--amber-soft)" : "var(--silver-faint)" }} />
            ))}
          </div>
        )}
      </div>

      <div className="rite-rise rite-d3">
        <RiteButton onClick={confirm}>{t.confirm}</RiteButton>
      </div>

      {/* 직접 올린 자리 — 아래 별도 안내 */}
      <div className="mt-3 flex flex-col items-center gap-3 border-t border-[rgba(217,214,236,0.08)] pt-6">
        {custom ? (
          <div className="flex items-center gap-6">
            <QuietButton onClick={() => fileRef.current?.click()}>{t.ownReplace}</QuietButton>
            <QuietButton onClick={() => set({ placeId: places[idx]?.id ?? "", placePhotoFile: null, placePhotoPreview: null })}>
              {t.backToPlaces}
            </QuietButton>
          </div>
        ) : (
          <>
            <Whisper className="max-w-md text-center text-[var(--silver-faint)]">{t.ownGuide}</Whisper>
            <QuietButton onClick={() => fileRef.current?.click()}>{t.ownUpload}</QuietButton>
          </>
        )}
      </div>
    </StepShell>
  );
}

function Arrow({ dir, onClick, show }: { dir: "left" | "right"; onClick: () => void; show: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir}
      className="shrink-0 p-2 text-[var(--silver-dim)] transition-all duration-500 hover:text-[var(--silver)] disabled:opacity-0"
      disabled={!show}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dir === "left" ? <polyline points="15 18 9 12 15 6" /> : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  );
}

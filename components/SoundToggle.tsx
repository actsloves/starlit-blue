"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "./LocaleProvider";

const TARGET = 0.5; // 배경음은 나직하게

// 소리 — 되도록 일찍 재생(자동재생 정책상 첫 상호작용 시점에), 오른쪽 아래 이퀄라이저로 재생 표시.
// 사용자가 직접 끄면 그 이후엔 자동으로 다시 켜지 않는다. 전역(레이아웃)이라 페이지 이동에도 안 끊김.
export default function SoundToggle() {
  const t = useI18n().dict.common;
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mutedByUser = useRef(false); // 사용자가 직접 끈 적 있으면 자동재생 재시도 안 함
  const [on, setOn] = useState(false);

  const fadeTo = useCallback((target: number, done?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) clearTimeout(fadeRef.current);
    const step = () => {
      const diff = target - audio.volume;
      if (Math.abs(diff) < 0.04) {
        audio.volume = target;
        done?.();
        return;
      }
      audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(diff) * 0.04));
      fadeRef.current = setTimeout(step, 45);
    };
    step();
  }, []);

  const startPlaying = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || mutedByUser.current) return Promise.reject();
    audio.volume = 0;
    return audio.play().then(() => {
      setOn(true);
      fadeTo(TARGET);
    });
  }, [fadeTo]);

  // 로드 시 재생 시도 → 막히면 첫 상호작용에 시작.
  useEffect(() => {
    let done = false;
    const kick = () => {
      if (done) return;
      startPlaying()
        .then(() => {
          done = true;
          removeAll();
        })
        .catch(() => {
          /* 아직 막힘 — 다음 상호작용 대기 */
        });
    };
    const removeAll = () => {
      window.removeEventListener("pointerdown", kick);
      window.removeEventListener("keydown", kick);
      window.removeEventListener("touchstart", kick);
    };
    // 즉시 시도(재방문/이미 상호작용한 경우 바로 재생)
    startPlaying()
      .then(() => {
        done = true;
      })
      .catch(() => {
        // 자동재생 차단 → 첫 상호작용에 시작
        window.addEventListener("pointerdown", kick);
        window.addEventListener("keydown", kick);
        window.addEventListener("touchstart", kick);
      });
    return removeAll;
  }, [startPlaying]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (on) {
      mutedByUser.current = true;
      fadeTo(0, () => audio.pause());
      setOn(false);
    } else {
      mutedByUser.current = false;
      startPlaying().catch(() => setOn(false));
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <audio ref={audioRef} src="/audio/ambient.mp3" loop preload="auto" />

      {/* 이퀄라이저 — 재생 중이면 움직이고, 멈추면 잔잔 */}
      <div aria-hidden className="flex h-4 items-end gap-[2px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="eq-bar w-[2px] rounded-full"
            style={{
              height: "13px",
              background: on ? "var(--amber-soft)" : "var(--silver-faint)",
              animationDuration: `${0.7 + i * 0.22}s`,
              animationDelay: `${i * 0.13}s`,
              animationPlayState: on ? "running" : "paused",
              transform: on ? undefined : "scaleY(0.22)",
              opacity: on ? 0.9 : 0.5,
              transition: "background 0.6s ease, opacity 0.6s ease",
            }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={on ? t.soundOff : t.soundOn}
        aria-pressed={on}
        className="text-[var(--silver-faint)] transition-colors duration-700 hover:text-[var(--silver-dim)]"
      >
        {on ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M11 5 6 9H3v6h3l5 4z" />
            <path d="M16 9a4 4 0 0 1 0 6" />
            <path d="M19 6a8 8 0 0 1 0 12" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M11 5 6 9H3v6h3l5 4z" />
            <line x1="22" y1="9" x2="16" y2="15" />
            <line x1="16" y1="9" x2="22" y2="15" />
          </svg>
        )}
      </button>
    </div>
  );
}

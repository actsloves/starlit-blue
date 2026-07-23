"use client";

import { useEffect, useRef } from "react";

// 살아있는 빛 — Canvas 2D. 유기적(비반복) 드리프트 + additive 글로우 + 은은한 일렁임.
// CSS 원(box-shadow)과 달리 빛이 겹치며 번지고, 위로 천천히 흐른다.
type P = {
  x: number;
  y: number;
  r: number;
  spd: number;
  phase: number;
  amp: number;
  a: number;
  tw: number;
  tws: number;
};

export default function LivingLight({ count = 64 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      t = 0;

    const rnd = () => Math.random();
    const parts: P[] = Array.from({ length: count }, () => ({
      x: rnd(),
      y: rnd(),
      r: 0.6 + rnd() * 2.4,
      spd: 0.006 + rnd() * 0.016, // 위로 흐르는 속도(화면 비율/초)
      phase: rnd() * Math.PI * 2,
      amp: 0.01 + rnd() * 0.05, // 좌우 드리프트 폭
      a: 0.12 + rnd() * 0.4, // 기본 밝기
      tw: rnd() * Math.PI * 2, // 일렁임 위상
      tws: 0.3 + rnd() * 0.9, // 일렁임 속도
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * p.tws + p.tw);
        const alpha = p.a * twinkle;
        const px = (p.x + Math.sin(t * 0.25 + p.phase) * p.amp) * w;
        const py = p.y * h;
        const rad = p.r * (0.8 + 0.5 * twinkle) * 7;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(255,228,183,${alpha})`);
        g.addColorStop(0.35, `rgba(240,189,131,${alpha * 0.38})`);
        g.addColorStop(1, "rgba(240,189,131,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const frame = () => {
      t += 0.016;
      for (const p of parts) {
        p.y -= p.spd * 0.016 * 6;
        if (p.y < -0.06) {
          p.y = 1.06;
          p.x = rnd();
        }
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      t = 12;
      draw(); // 정지 프레임 한 장
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ mixBlendMode: "screen" }}
    />
  );
}

// 떠다니는 빛(motes) — 세계 위를 느리게 드리프트하는 작은 등불 입자들.
// 순수 CSS 애니메이션. 위치/속도는 결정적으로 고정(Math.random 미사용 → 하이드레이션 안전).

type Mote = {
  left: string;
  top: string;
  size: number;
  dur: number;
  delay: number;
  dx: number;
  dy: number;
  opacity: number;
};

const MOTES: Mote[] = [
  { left: "12%", top: "70%", size: 3, dur: 22, delay: 0, dx: 18, dy: -60, opacity: 0.5 },
  { left: "26%", top: "82%", size: 2, dur: 28, delay: 4, dx: -14, dy: -80, opacity: 0.4 },
  { left: "44%", top: "60%", size: 4, dur: 19, delay: 2, dx: 10, dy: -50, opacity: 0.55 },
  { left: "58%", top: "78%", size: 2, dur: 26, delay: 7, dx: 20, dy: -70, opacity: 0.4 },
  { left: "70%", top: "66%", size: 3, dur: 24, delay: 1, dx: -12, dy: -65, opacity: 0.5 },
  { left: "82%", top: "74%", size: 2, dur: 30, delay: 5, dx: 8, dy: -90, opacity: 0.35 },
  { left: "36%", top: "88%", size: 3, dur: 21, delay: 9, dx: -18, dy: -55, opacity: 0.45 },
  { left: "64%", top: "85%", size: 2, dur: 27, delay: 3, dx: 14, dy: -75, opacity: 0.4 },
  { left: "18%", top: "55%", size: 2, dur: 25, delay: 11, dx: 16, dy: -68, opacity: 0.4 },
  { left: "90%", top: "62%", size: 3, dur: 23, delay: 6, dx: -10, dy: -60, opacity: 0.45 },
];

export default function Motes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="mote"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              "--mote-dur": `${m.dur}s`,
              "--mote-delay": `${m.delay}s`,
              "--mote-dx": `${m.dx}px`,
              "--mote-dy": `${m.dy}px`,
              "--mote-opacity": m.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

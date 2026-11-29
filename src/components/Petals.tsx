// src/components/Petals.tsx  (single file: component + styles)
// Rose petals only. Rendered as a BACKGROUND layer (z-index 0) so petals drift
// behind every section instead of floating over the content.
// The page wrapper must put content above it (see routes/index.tsx: <main className="relative z-10">).
import React, { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PETALS_CSS = `
.pt-layer { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.pt-item {
  position: absolute; top: -60px; display: block; opacity: 0;
  animation-name: pt-fall; animation-timing-function: linear; animation-iteration-count: infinite;
  will-change: transform, opacity; perspective: 500px;
}
.pt-item svg {
  display: block; width: 100%; height: 100%;
  animation: pt-flutter var(--flutter, 3.4s) ease-in-out infinite alternate; transform-style: preserve-3d;
  filter: drop-shadow(0 3px 3px rgba(90, 20, 40, .18));
}
@keyframes pt-fall {
  0%   { transform: translate3d(0, -8vh, 0) rotate(0deg);                          opacity: 0; }
  8%   { opacity: .85; }
  25%  { transform: translate3d(var(--sway), 28vh, 0) rotate(70deg); }
  50%  { transform: translate3d(calc(var(--sway) * -0.7), 55vh, 0) rotate(160deg); }
  75%  { transform: translate3d(var(--sway), 82vh, 0) rotate(250deg); }
  92%  { opacity: .85; }
  100% { transform: translate3d(0, 112vh, 0) rotate(330deg);                       opacity: 0; }
}
@keyframes pt-flutter {
  from { transform: rotateY(-58deg) rotateX(18deg); }
  to   { transform: rotateY(58deg)  rotateX(-18deg); }
}
@media (prefers-reduced-motion: reduce) { .pt-layer { display: none; } }
`;

/* Rose shades (deep velvety Indian red, royal crimson, soft rose gold highlight) */
const ROSE_TONES: Array<[string, string, string]> = [
  ["#8B1E3F", "#C43358", "#F28C9F"], // Royal deep rose
  ["#A82447", "#D94B6F", "#FCA5B7"], // Auspicious maroon-rose
  ["#72122C", "#9E2342", "#D45D79"], // Velvet crimson
  ["#C23B5B", "#E86785", "#FFB3C1"], // Fresh damask rose
  ["#5E0F24", "#8C1B39", "#C44865"], // Rich palace red
];

function RosePetal({ base, mid, tip, id }: { base: string; mid: string; tip: string; id: number }) {
  const gradId = `petalGrad-${id}`;
  return (
    <svg viewBox="0 0 32 38" aria-hidden="true" className="w-full h-full overflow-visible">
      <defs>
        <radialGradient id={gradId} cx="45%" cy="30%" r="65%">
          <stop offset="0%" stopColor={tip} />
          <stop offset="45%" stopColor={mid} />
          <stop offset="85%" stopColor={base} />
          <stop offset="100%" stopColor="#4A0B1B" />
        </radialGradient>
        <filter id={`petalShadow-${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#420815" floodOpacity="0.25" />
        </filter>
      </defs>
      {/* Curved organic 3D rose petal silhouette */}
      <path
        d="M16 2 C25 2, 31 10, 30 20 C29 28, 23 35, 16 37 C9 35, 3 28, 2 20 C1 10, 7 2, 16 2 Z"
        fill={`url(#${gradId})`}
        filter={`url(#petalShadow-${id})`}
      />
      {/* Curled top petal rim highlight */}
      <path
        d="M9 5 C13 3, 19 3, 23 5 C26 7, 28 11, 26 13 C23 9, 18 8, 14 8 C10 8, 7 10, 6 12 C5 9, 7 6, 9 5 Z"
        fill={tip}
        opacity="0.6"
      />
      {/* Delicate central spine and soft petal veins */}
      <path
        d="M16 6 Q15 20 16 34"
        stroke="#FFFFFF"
        strokeOpacity="0.25"
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M15 14 Q10 18 7 22 M17 15 Q22 19 25 23"
        stroke="#FFFFFF"
        strokeOpacity="0.15"
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M16 22 Q12 25 10 28 M16 23 Q20 26 22 29"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="0.5"
        fill="none"
      />
    </svg>
  );
}

export function Petals({ count = 18 }: { count?: number }) {
  const reducedMotion = useReducedMotion();
  const isSmall = typeof window !== "undefined" && window.innerWidth < 768;
  const total = isSmall ? Math.ceil(count / 2) : count;

  const petals = useMemo(
    () =>
      Array.from({ length: total }).map((_, i) => {
        const [base, mid, tip] = ROSE_TONES[i % ROSE_TONES.length];
        return {
          id: i,
          base,
          mid,
          tip,
          left: `${((i * 100) / total + Math.sin(i * 99) * 5).toFixed(2)}%`,
          size: 14 + (i % 5) * 4,
          duration: `${11 + (i % 6) * 2}s`,
          flutter: `${2.6 + (i % 4) * 0.6}s`,
          delay: `${-(i % 9) * 1.7}s`,
          sway: `${(i % 2 === 0 ? 1 : -1) * (26 + (i % 4) * 14)}px`,
        };
      }),
    [total],
  );

  if (reducedMotion) return null;

  return (
    <div className="pt-layer" aria-hidden="true">
      <style>{PETALS_CSS}</style>
      {petals.map((p) => (
        <span
          key={p.id}
          className="pt-item"
          style={
            {
              left: p.left,
              width: p.size,
              height: p.size * 1.25,
              animationDuration: p.duration,
              animationDelay: p.delay,
              "--sway": p.sway,
              "--flutter": p.flutter,
            } as React.CSSProperties
          }
        >
          <RosePetal base={p.base} mid={p.mid} tip={p.tip} id={p.id} />
        </span>
      ))}
    </div>
  );
}

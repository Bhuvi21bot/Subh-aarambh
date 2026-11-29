// src/components/IrregularDivider.tsx
// Organic cracked / torn-paper SVG section dividers.
// Two variants:
//   "crack"      — dark spider-web crack lines (ivory bg sections)
//   "torn-light" — torn paper rip revealing the ivory layer below (between coloured bands)
// Usage: <IrregularDivider variant="crack" />
//        <IrregularDivider variant="torn-light" color="#6b1f33" />

import React from "react";

interface IrregularDividerProps {
  /** Visual style of the break */
  variant?: "crack" | "torn-light" | "torn-dark" | "jagged";
  /** Fill colour of the bottom shape (defaults to the page ivory) */
  color?: string;
  /** Stroke/crack colour (crack variant) */
  strokeColor?: string;
  /** Height of the SVG in px (default 40) */
  height?: number;
  className?: string;
}

/** Deterministic pseudo-random helper (no Math.random so SSR is stable) */
function seededRnd(seed: number) {
  const x = Math.sin(seed + 1) * 43758.5453123;
  return x - Math.floor(x);
}

/** Build a jagged torn-paper path across the full width. */
function buildTornPath(
  segments: number,
  amplitude: number,
  seed: number,
  heightPx: number,
): string {
  const pts: string[] = [`M 0 ${heightPx}`];
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * 1440;
    const rnd = seededRnd(seed + i * 7.3);
    const y = heightPx * 0.3 + rnd * amplitude;
    pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  pts.push(`L 1440 ${heightPx}`, `Z`);
  return pts.join(" ");
}

/** Build main crack spine + a few secondary branch lines */
function buildCrackPath(seed: number): React.ReactNode {
  const spinePoints: { x: number; y: number }[] = [];
  const seg = 12;
  for (let i = 0; i <= seg; i++) {
    spinePoints.push({
      x: 400 + i * 54 + seededRnd(seed + i * 13) * 30 - 15,
      y: 10 + seededRnd(seed + i * 7.1) * 24,
    });
  }
  const spineD = spinePoints
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const branches: string[] = [];
  [2, 4, 6, 8, 10].forEach((idx) => {
    const origin = spinePoints[idx];
    if (!origin) return;
    for (let b = 0; b < 2; b++) {
      const angle = (seededRnd(seed + idx * 3 + b) - 0.5) * Math.PI * 0.9;
      const len = 18 + seededRnd(seed + idx + b * 11) * 22;
      const ex = (origin.x + Math.cos(angle) * len).toFixed(1);
      const ey = (origin.y + Math.sin(angle) * len).toFixed(1);
      branches.push(`M ${origin.x.toFixed(1)} ${origin.y.toFixed(1)} L ${ex} ${ey}`);
    }
  });

  return (
    <g>
      <path d={spineD} />
      {branches.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  );
}

export function IrregularDivider({
  variant = "crack",
  color = "#faf8f5",
  strokeColor = "#c9a24a",
  height = 44,
  className = "",
}: IrregularDividerProps) {
  if (variant === "crack") {
    return (
      <div className={`section-crack ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 1440 44"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ width: "100%", height: height, display: "block" }}
        >
          {/* Hairline gold crack lines across the full width */}
          <g
            stroke={strokeColor}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.72"
          >
            {buildCrackPath(42.0)}
          </g>
          {/* Secondary thinner crack cluster offset left */}
          <g
            stroke={strokeColor}
            strokeWidth="0.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
            transform="translate(-260 8) scale(0.72 0.9)"
          >
            {buildCrackPath(97.0)}
          </g>
          {/* Faint maroon inner crack shadow */}
          <g stroke="rgba(107,31,51,0.18)" strokeWidth="2.5" fill="none" strokeLinecap="round">
            {buildCrackPath(42.0)}
          </g>
        </svg>
      </div>
    );
  }

  if (variant === "torn-light") {
    // Torn paper shape: solid fill that "covers" what's below
    const pathD = buildTornPath(60, height * 0.65, 17.5, height);
    return (
      <div className={`section-crack ${className}`} aria-hidden="true">
        <svg
          viewBox={`0 0 1440 ${height}`}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ width: "100%", height, display: "block" }}
        >
          <path d={pathD} fill={color} />
          {/* subtle shadow line at the tear edge */}
          <path
            d={buildTornPath(60, height * 0.65, 17.5, 0).replace("M 0 0", "M 0 0")}
            fill="none"
            stroke="rgba(70,20,25,0.12)"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === "torn-dark") {
    const pathD = buildTornPath(55, height * 0.7, 83.3, height);
    return (
      <div className={`section-crack ${className}`} aria-hidden="true">
        <svg
          viewBox={`0 0 1440 ${height}`}
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ width: "100%", height, display: "block" }}
        >
          <path d={pathD} fill={color} />
          <path
            d={buildTornPath(55, height * 0.7, 83.3, 0)}
            fill="none"
            stroke="rgba(184,134,11,0.25)"
            strokeWidth="1.2"
          />
        </svg>
      </div>
    );
  }

  // "jagged" — sharp geometric zigzag
  const steps = 28;
  const pts: string[] = [`0 ${height}`];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 1440;
    const y = i % 2 === 0 ? 4 : height - 6;
    pts.push(`${x.toFixed(0)} ${y}`);
  }
  pts.push(`1440 ${height}`);
  const jaggedD = `M ${pts.join(" L ")} Z`;
  return (
    <div className={`section-crack ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 1440 ${height}`}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ width: "100%", height, display: "block" }}
      >
        <path d={jaggedD} fill={color} stroke={strokeColor} strokeWidth="1" />
      </svg>
    </div>
  );
}

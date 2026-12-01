// src/components/Ornaments.tsx
import React, { useId } from "react";

const safeId = (raw: string) => raw.replace(/:/g, "");

/* ------------------------------------------------------------------ */
/* Ganesha emblem: halo arch + rays + head + lotus pedestal            */
/* ------------------------------------------------------------------ */
export function GaneshaOrnament({
  className = "w-20 h-20 text-antique-gold",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Halo arch */}
      <path d="M6 64 A44 44 0 0 1 94 64" strokeWidth="1" strokeDasharray="1.5 3" opacity=".7" />
      <path d="M12 64 A38 38 0 0 1 88 64" strokeWidth=".8" opacity=".55" />
      {/* Rays */}
      {Array.from({ length: 11 }).map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="10"
          x2="50"
          y2="15"
          strokeWidth="1"
          opacity=".6"
          transform={`rotate(${-80 + i * 16} 50 64)`}
        />
      ))}

      {/* Head */}
      <g transform="translate(50 62) scale(.78) translate(-50 -50)">
        <path d="M50 8 L58 22 L50 20 L42 22 Z" fill="currentColor" fillOpacity="0.2" />
        <path d="M50 14 L50 6" />
        <circle cx="50" cy="5" r="1.8" fill="currentColor" />
        <path d="M40 24 C40 20, 60 20, 60 24 C64 30, 64 36, 62 42" />
        <path d="M50 22 L50 32" strokeWidth="2" />
        <circle cx="50" cy="27" r="1.6" fill="currentColor" />
        <path
          d="M40 24 C32 24, 25 32, 30 44 C34 50, 39 48, 41 44"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path
          d="M60 24 C68 24, 75 32, 70 44 C66 50, 61 48, 59 44"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <path d="M44 42 C44 54, 46 62, 54 64 C60 66, 64 60, 62 55 C60 52, 56 52, 55 55" />
        <path d="M42 45 L38 48" />
        <circle cx="45" cy="34" r="1.1" fill="currentColor" />
        <circle cx="55" cy="34" r="1.1" fill="currentColor" />
      </g>

      {/* Lotus pedestal */}
      <path
        d="M50 80 C44 84 44 90 50 96 C56 90 56 84 50 80Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M50 96 C40 95 31 89 28 82 C37 83 46 88 50 96Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M50 96 C60 95 69 89 72 82 C63 83 54 88 50 96Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Mandala                                                             */
/* ------------------------------------------------------------------ */
export function MandalaOrnament({
  className = "w-32 h-32 text-antique-gold/10",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="96" strokeDasharray="1.5 4" />
      <circle cx="100" cy="100" r="86" />
      <circle cx="100" cy="100" r="60" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="34" />
      <circle cx="100" cy="100" r="10" fill="currentColor" fillOpacity="0.25" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
          <path
            d="M100 14 C94 30, 94 44, 100 62 C106 44, 106 30, 100 14Z"
            fill="currentColor"
            fillOpacity="0.06"
          />
          <path
            d="M100 66 C97 74, 97 80, 100 88 C103 80, 103 74, 100 66Z"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <circle cx="100" cy="8" r="1.8" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Divider: scroll-ends + lotus centre                                 */
/* ------------------------------------------------------------------ */
export function OrnamentalDivider({
  className = "w-full max-w-xs h-6 text-antique-gold my-4",
}: {
  className?: string;
}) {
  const half = (
    <svg
      viewBox="0 0 120 16"
      className="w-20 sm:w-24 h-4 fill-none stroke-current"
      strokeWidth="1.1"
      strokeLinecap="round"
    >
      <path d="M0 8 H88" opacity=".9" />
      <path
        d="M88 8 C94 2, 100 2, 104 8 C100 14, 94 14, 88 8Z"
        fill="currentColor"
        fillOpacity=".15"
      />
      <circle cx="110" cy="8" r="2" fill="currentColor" stroke="none" />
      <circle cx="117" cy="8" r="1.2" fill="currentColor" stroke="none" opacity=".7" />
    </svg>
  );

  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      {half}
      <svg viewBox="0 0 32 24" className="w-7 h-6 fill-current" aria-hidden="true">
        <path d="M16 2 C12 7 12 13 16 18 C20 13 20 7 16 2Z" opacity=".95" />
        <path d="M16 18 C9 17 4 13 2 8 C8 8 13 12 16 18Z" opacity=".7" />
        <path d="M16 18 C23 17 28 13 30 8 C24 8 19 12 16 18Z" opacity=".7" />
        <circle cx="16" cy="21.5" r="1.6" />
      </svg>
      <span className="rotate-180 inline-flex">{half}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Corner ornament                                                     */
/* ------------------------------------------------------------------ */
export function CornerOrnament({
  position = "top-left",
  className = "w-12 h-12 text-antique-gold/60",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotationClass = {
    "top-left": "",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }[position];

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      className={`${rotationClass} ${className} pointer-events-none select-none`}
      aria-hidden="true"
    >
      <path d="M3 57 L3 3 L57 3" />
      <path d="M8 52 L8 8 L52 8" strokeDasharray="2 2" strokeWidth="0.9" />
      <path d="M8 8 C16 16, 24 20, 36 14 C20 24, 16 36, 8 52" />
      <path d="M14 14 C22 12, 30 8, 40 8" strokeWidth="0.8" opacity=".7" />
      <path d="M14 14 C12 22, 8 30, 8 40" strokeWidth="0.8" opacity=".7" />
      <circle cx="16" cy="16" r="2.6" fill="currentColor" />
      <circle cx="27" cy="9" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="9" cy="27" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Wax seal with scalloped edge and embossed ring                      */
/* ------------------------------------------------------------------ */
function waxPath(cx: number, cy: number, r: number, bumps: number, amp: number) {
  const steps = bumps * 8;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rr = r + amp * Math.sin(bumps * a) + 1.2 * Math.sin(3 * a + 1);
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

export function WaxSealOrnament({
  className = "w-20 h-20 text-maroon",
  monogram = "D & R",
}: {
  className?: string;
  monogram?: string;
}) {
  const id = safeId(useId());
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`wax-${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#A8485A" />
          <stop offset="55%" stopColor="#7A2438" />
          <stop offset="100%" stopColor="#4A1422" />
        </radialGradient>
        <linearGradient id={`gold-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0D58A" />
          <stop offset="50%" stopColor="#C9A24A" />
          <stop offset="100%" stopColor="#8F6805" />
        </linearGradient>
      </defs>
      <path
        d={waxPath(50, 50, 44, 14, 2.2)}
        fill={`url(#wax-${id})`}
        style={{ filter: "drop-shadow(0 6px 10px rgba(70,20,25,.45))" }}
      />
      {/* highlight */}
      <path
        d="M22 30 C30 16 46 10 60 12"
        stroke="#fff"
        strokeOpacity=".25"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx="50"
        cy="50"
        r="31"
        fill="none"
        stroke={`url(#gold-${id})`}
        strokeWidth="1.6"
        strokeDasharray="3 2"
        opacity=".9"
      />
      <circle
        cx="50"
        cy="50"
        r="27.5"
        fill="none"
        stroke="#C9A24A"
        strokeWidth=".8"
        opacity=".65"
      />
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontSize="16"
        fontWeight="600"
        fill={`url(#gold-${id})`}
        letterSpacing="1"
      >
        {monogram.replace("&", "&")}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Eight-petal floral accent                                           */
/* ------------------------------------------------------------------ */
export function FloralAccent({
  className = "w-16 h-16 text-antique-gold/70",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <path
          key={i}
          d="M40 40 C34 30 34 18 40 8 C46 18 46 30 40 40Z"
          fill="currentColor"
          fillOpacity="0.1"
          transform={`rotate(${i * 45} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="6" fill="currentColor" fillOpacity="0.25" />
      <circle cx="40" cy="40" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Extras: lotus + diya (new)                                          */
/* ------------------------------------------------------------------ */
export function LotusOrnament({
  className = "w-16 h-12 text-antique-gold",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 44" className={className} fill="currentColor" aria-hidden="true">
      <path d="M32 3 C24 12 24 26 32 36 C40 26 40 12 32 3Z" opacity=".95" />
      <path d="M32 36 C19 35 8 27 4 15 C17 15 28 24 32 36Z" opacity=".7" />
      <path d="M32 36 C45 35 56 27 60 15 C47 15 36 24 32 36Z" opacity=".7" />
      <path d="M32 38 C22 40 12 38 6 32 C16 30 26 32 32 38Z" opacity=".45" />
      <path d="M32 38 C42 40 52 38 58 32 C48 30 38 32 32 38Z" opacity=".45" />
    </svg>
  );
}

export function DiyaOrnament({ className = "w-8 h-8 text-antique-gold" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} fill="currentColor" aria-hidden="true">
      <path d="M14 1c2.5 3.5 3.5 6 0 9.5-3.5-3.5-2.5-6 0-9.5Z" />
      <path d="M2 14h24c0 6-5.5 10-12 10S2 20 2 14Z" opacity=".9" />
      <path
        d="M8 26h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

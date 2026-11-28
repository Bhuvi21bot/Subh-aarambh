import React from "react";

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
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Crown / Mukut */}
      <path d="M50 8 L58 22 L50 20 L42 22 Z" fill="currentColor" fillOpacity="0.15" />
      <path d="M50 14 L50 6" />
      <circle cx="50" cy="5" r="1.5" fill="currentColor" />
      {/* Head & Tilak */}
      <path d="M40 24 C40 20, 60 20, 60 24 C64 30, 64 36, 62 42" />
      <path d="M50 22 L50 32" strokeWidth="2" />
      <circle cx="50" cy="27" r="1.5" fill="currentColor" />
      {/* Ears */}
      <path d="M40 24 C32 24, 25 32, 30 44 C34 50, 39 48, 41 44" />
      <path d="M60 24 C68 24, 75 32, 70 44 C66 50, 61 48, 59 44" />
      {/* Trunk */}
      <path d="M44 42 C44 54, 46 62, 54 64 C60 66, 64 60, 62 55 C60 52, 56 52, 55 55" />
      {/* Tusk */}
      <path d="M42 45 L38 48" />
      {/* Auspicious Modak / Lotus base */}
      <path
        d="M38 78 C44 74, 56 74, 62 78 C56 84, 44 84, 38 78 Z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="M50 72 L50 76" />
    </svg>
  );
}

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
      <circle cx="100" cy="100" r="90" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="75" />
      <circle cx="100" cy="100" r="50" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="25" />
      <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.2" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 100 100)`}>
          <path
            d="M100 25 C95 45, 95 55, 100 75 C105 55, 105 45, 100 25 Z"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <circle cx="100" cy="18" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export function OrnamentalDivider({
  className = "w-full max-w-xs h-6 text-antique-gold my-4",
}: {
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 120 16"
        className="w-24 h-4 text-antique-gold fill-none stroke-current"
        strokeWidth="1.2"
      >
        <path d="M0 8 L95 8 M95 8 L105 3 L115 8 L105 13 Z" />
      </svg>
      <span className="text-antique-gold text-lg select-none">❦</span>
      <svg
        viewBox="0 0 120 16"
        className="w-24 h-4 text-antique-gold fill-none stroke-current rotate-180"
        strokeWidth="1.2"
      >
        <path d="M0 8 L95 8 M95 8 L105 3 L115 8 L105 13 Z" />
      </svg>
    </div>
  );
}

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
      strokeWidth="1.4"
      className={`${rotationClass} ${className} pointer-events-none select-none`}
      aria-hidden="true"
    >
      <path d="M3 57 L3 3 L57 3" />
      <path d="M8 52 L8 8 L52 8" strokeDasharray="2 2" strokeWidth="1" />
      <path d="M8 8 C16 16, 24 20, 36 14 C20 24, 16 36, 8 52" />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function WaxSealOrnament({ className = "w-20 h-20 text-maroon" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="waxGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#8B3A4B" />
          <stop offset="70%" stopColor="#6B1F33" />
          <stop offset="100%" stopColor="#4A1422" />
        </radialGradient>
        <linearGradient id="goldMonogram" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D9B96A" />
          <stop offset="50%" stopColor="#B8860B" />
          <stop offset="100%" stopColor="#8F6805" />
        </linearGradient>
      </defs>
      {/* Irregular organic wax shape */}
      <path
        d="M50 4 C65 3, 78 12, 88 22 C98 33, 97 48, 93 62 C89 76, 78 88, 64 94 C50 100, 34 97, 21 89 C8 81, 3 67, 4 52 C5 37, 13 23, 24 13 C35 3, 35 5, 50 4 Z"
        fill="url(#waxGrad)"
        filter="drop-shadow(0 6px 12px rgba(70,20,25,0.4))"
      />
      {/* Inner stamped ring */}
      <circle
        cx="50"
        cy="50"
        r="32"
        fill="none"
        stroke="#D9B96A"
        strokeWidth="1.5"
        strokeDasharray="3 2"
        opacity="0.8"
      />
      <circle cx="50" cy="50" r="29" fill="none" stroke="#B8860B" strokeWidth="0.8" opacity="0.6" />
      {/* Monogram K & S */}
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fontFamily="Playfair Display, serif"
        fontSize="17"
        fontWeight="600"
        fill="url(#goldMonogram)"
        letterSpacing="1"
      >
        K &amp; S
      </text>
    </svg>
  );
}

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
      strokeWidth="1.2"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 10 C42 25, 55 38, 70 40 C55 42, 42 55, 40 70 C38 55, 25 42, 10 40 C25 38, 38 25, 40 10 Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <circle cx="40" cy="40" r="5" fill="currentColor" fillOpacity="0.2" />
      <circle cx="40" cy="22" r="1.5" fill="currentColor" />
      <circle cx="58" cy="40" r="1.5" fill="currentColor" />
      <circle cx="40" cy="58" r="1.5" fill="currentColor" />
      <circle cx="22" cy="40" r="1.5" fill="currentColor" />
    </svg>
  );
}

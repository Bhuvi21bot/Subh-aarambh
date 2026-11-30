// src/components/ZigZagDivider.tsx
import React from "react";

/**
 * Simple zig‑zag SVG divider used between sections.
 * The fill colour follows the current theme (uses currentColor).
 */
export function ZigZagDivider() {
  return (
    <svg
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      className="w-full h-10 text-white"
      aria-hidden="true"
    >
      <path d="M0 20 L30 0 L60 40 L90 0 L120 40 L150 0 L180 40 L210 0 L240 40 L270 0 L300 40 L330 0 L360 40 L390 0 L420 40 L450 0 L480 40 L510 0 L540 40 L570 0 L600 40 L630 0 L660 40 L690 0 L720 40 L750 0 L780 40 L810 0 L840 40 L870 0 L900 40 L930 0 L960 40 L990 0 L1020 40 L1050 0 L1080 40 L1110 0 L1140 40 L1170 0 L1200 20 V40 H0 Z" fill="currentColor" />
    </svg>
  );
}

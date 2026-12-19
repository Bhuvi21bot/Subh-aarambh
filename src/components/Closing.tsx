// src/components/Closing.tsx
import React from "react";
import { weddingData } from "@/data/weddingData";
import { CornerOrnament, FloralAccent } from "./Ornaments";

export function Closing() {
  return (
    <footer className="relative max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center overflow-hidden">
      {/* Corner Ornaments */}
      <CornerOrnament position="top-left" className="absolute top-4 left-4 w-12 h-12" />
      <CornerOrnament position="top-right" className="absolute top-4 right-4 w-12 h-12" />

      <div className="flex justify-center mb-6">
        <FloralAccent className="w-16 h-16 text-antique-gold/60 animate-spin [animation-duration:30s]" />
      </div>

      <blockquote className="font-display italic text-lg sm:text-2xl text-maroon-deep max-w-lg mx-auto">
        “Two souls, one heart, one beautiful journey.”
      </blockquote>

      {/* Big Monogram */}
      <div className="my-6">
        <p className="font-ceremony text-4xl sm:text-6xl font-bold tracking-widest text-antique-gold">
          D &amp; R
        </p>
        <p className="font-display text-xl sm:text-2xl text-text font-medium mt-1">
          {weddingData.couple.bride.name}
          <br />
          &amp;
          <br />
          {weddingData.couple.groom.name}
        </p>
      </div>

      <div className="flex items-center justify-center gap-3 text-antique-gold text-sm my-4">
        <span>❦</span>
        <span>✿</span>
        <span>❦</span>
      </div>

      <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-text-muted mt-2">
        Thank You for Being Part of Our Celebration
      </p>
      <p className="font-body text-xs text-text-muted mt-1">
        Mon, 15 Feb 2027 · {weddingData.venue}
      </p>

      <div className="mt-12 pt-6 border-t border-border/40 text-[11px] text-text-muted font-body">
        <p>{weddingData.familyClosing}</p>
      </div>
    </footer>
  );
}

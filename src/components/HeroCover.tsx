// src/components/HeroCover.tsx
import React from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { OrnamentalDivider } from "./Ornaments";

interface HeroCoverProps {
  onTapMagic?: () => void;
}

export function HeroCover({ onTapMagic }: HeroCoverProps) {
  return (
    <header className="relative w-full h-[100svh] min-h-[580px] flex flex-col items-center justify-between text-center overflow-hidden px-4 py-8 select-none">
      {/* Background with ivory-to-maroon vignette & poster */}
      <div className="absolute inset-0 -z-10 bg-bg">
        <img
          src={weddingData.coverImage}
          alt=""
          className="w-full h-full object-cover object-center opacity-40 mix-blend-multiply scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/40 to-maroon-deep/30" />
      </div>

      {/* Top spacing */}
      <div className="pt-8">
        <p className="text-xs uppercase tracking-[0.25em] text-antique-gold font-medium">
          The Wedding Invitation Of
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <h1 className="font-ceremony text-4xl sm:text-6xl md:text-7xl font-bold leading-tight gold-foil-text py-2">
          {weddingData.couple.groom.name}
          <span className="block font-display text-2xl sm:text-3xl font-normal text-antique-gold my-1 italic">
            &amp;
          </span>
          {weddingData.couple.bride.name}
        </h1>

        <OrnamentalDivider className="my-3 text-antique-gold" />

        <p className="font-body text-sm sm:text-base text-text-muted tracking-wide mt-2">
          {weddingData.venue}
        </p>
      </div>

      {/* Interactive Bottom action */}
      <div className="pb-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onTapMagic}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-maroon text-bg font-body text-xs sm:text-sm tracking-wider uppercase shadow-2 hover:bg-maroon-deep hover:shadow-3 hover:-translate-y-0.5 active:translate-y-0 transition-all focus-visible:outline-2 focus-visible:outline-antique-gold animate-pulse"
        >
          <Sparkles className="w-4 h-4 text-antique-gold" aria-hidden="true" />
          <span>Tap to feel the magic</span>
        </button>

        <a
          href="#invitation"
          className="flex items-center gap-1.5 text-xs text-text-muted hover:text-maroon transition-colors tracking-widest uppercase mt-1"
          aria-label="Scroll to invitation letter"
        >
          <span>Scroll</span>
          <ChevronDown
            className="w-4 h-4 animate-bounce [animation-duration:1.5s]"
            aria-hidden="true"
          />
        </a>
      </div>
    </header>
  );
}

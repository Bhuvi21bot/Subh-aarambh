// src/components/Invitation.tsx
import React from "react";
import { weddingData } from "@/data/weddingData";
import { GaneshaOrnament, CornerOrnament, OrnamentalDivider } from "./Ornaments";

export function Invitation() {
  return (
    <section
      id="invitation"
      className="relative max-w-3xl mx-auto my-12 sm:my-20 p-6 sm:p-12 bg-surface border border-border shadow-2 rounded-2xl text-center paper-texture"
      aria-labelledby="invitation-heading"
    >
      {/* Auspicious corner ornaments */}
      <CornerOrnament
        position="top-left"
        className="absolute top-3 left-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="top-right"
        className="absolute top-3 right-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="bottom-left"
        className="absolute bottom-3 left-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="bottom-right"
        className="absolute bottom-3 right-3 w-10 h-10 sm:w-14 sm:h-14"
      />

      {/* Ganesha Emblem */}
      <div className="flex justify-center mb-4">
        <GaneshaOrnament className="w-16 h-16 sm:w-20 sm:h-20 text-antique-gold" />
      </div>

      {/* Sacred Devanagari Shloka */}
      <p
        className="font-devanagari text-base sm:text-lg text-maroon-deep font-semibold leading-relaxed whitespace-pre-line tracking-wide mb-6"
        lang="sa"
      >
        {weddingData.shloka}
      </p>

      <OrnamentalDivider className="mx-auto my-2" />

      {/* Host / Parents info */}
      <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-text-muted mt-4">
        With the blessings of our ancestors and family
      </p>
      <p className="font-display text-lg sm:text-xl text-text font-medium mt-1">
        {weddingData.couple.groom.parents}
      </p>

      <p className="font-body text-sm sm:text-base text-text-muted max-w-lg mx-auto my-4 leading-relaxed">
        Cordially request the honor of your presence at the wedding celebration of our beloved son
      </p>

      {/* Couple Names */}
      <div className="py-2">
        <h2
          id="invitation-heading"
          className="font-ceremony text-3xl sm:text-5xl font-bold gold-foil-text"
        >
          {weddingData.couple.groom.name}
        </h2>
        <span className="font-display italic text-2xl text-antique-gold my-1 block">&amp;</span>
        <h2 className="font-ceremony text-3xl sm:text-5xl font-bold gold-foil-text">
          {weddingData.couple.bride.name}
        </h2>
      </div>

      <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-text-muted mt-3">
        Daughter of
      </p>
      <p className="font-display text-lg sm:text-xl text-text font-medium mt-1">
        {weddingData.couple.bride.parents}
      </p>

      {/* Hashtag */}
      <div className="mt-8 pt-4 border-t border-border/60">
        <span className="font-body text-sm font-semibold tracking-widest text-maroon">
          {weddingData.hashtag}
        </span>
      </div>
    </section>
  );
}

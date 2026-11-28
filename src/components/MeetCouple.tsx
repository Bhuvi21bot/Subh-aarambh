// src/components/MeetCouple.tsx
import React from "react";
import { weddingData } from "@/data/weddingData";
import { OrnamentalDivider } from "./Ornaments";

export function MeetCouple() {
  const { groom, bride } = weddingData.couple;

  return (
    <section
      id="couple"
      className="max-w-4xl mx-auto px-4 py-12 sm:py-20 text-center"
      aria-labelledby="meet-heading"
    >
      <p className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
        Getting to Know Us
      </p>
      <h2
        id="meet-heading"
        className="font-display text-3xl sm:text-5xl text-maroon-deep font-semibold mt-1 mb-2"
      >
        Meet The Couple
      </h2>
      <p className="font-body text-sm sm:text-base text-text-muted max-w-md mx-auto mb-10">
        Two hearts, one beautiful journey together.
      </p>

      {/* Grid of Arch-shaped portraits */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 max-w-2xl mx-auto">
        {/* Groom Profile */}
        <article className="flex flex-col items-center bg-surface p-6 rounded-2xl border border-border shadow-1">
          <div className="relative w-48 h-64 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl border-2 border-antique-gold p-1 shadow-2 overflow-hidden mb-4 bg-champagne/30">
            <img
              src={groom.photo}
              alt={`${groom.name}, ${groom.role}`}
              className="w-full h-full object-cover rounded-t-full rounded-b-xl hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
          <span className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium mt-2">
            {groom.role}
          </span>
          <h3 className="font-display text-2xl font-semibold text-text mt-1">{groom.name}</h3>
          <p className="font-body text-xs sm:text-sm text-text-muted mt-1">{groom.parents}</p>
        </article>

        {/* Bride Profile */}
        <article className="flex flex-col items-center bg-surface p-6 rounded-2xl border border-border shadow-1">
          <div className="relative w-48 h-64 sm:w-56 sm:h-72 rounded-t-full rounded-b-2xl border-2 border-antique-gold p-1 shadow-2 overflow-hidden mb-4 bg-champagne/30">
            <img
              src={bride.photo}
              alt={`${bride.name}, ${bride.role}`}
              className="w-full h-full object-cover rounded-t-full rounded-b-xl hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
          <span className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium mt-2">
            {bride.role}
          </span>
          <h3 className="font-display text-2xl font-semibold text-text mt-1">{bride.name}</h3>
          <p className="font-body text-xs sm:text-sm text-text-muted mt-1">{bride.parents}</p>
        </article>
      </div>

      <OrnamentalDivider className="mx-auto my-8" />

      <blockquote className="font-display italic text-lg sm:text-xl text-text-muted max-w-xl mx-auto">
        “Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”
      </blockquote>
    </section>
  );
}

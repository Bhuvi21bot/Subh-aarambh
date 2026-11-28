// src/components/PhotoGallery.tsx
import React, { useState } from "react";
import { weddingData } from "@/data/weddingData";
import { Lightbox } from "./Lightbox";
import { OrnamentalDivider } from "./Ornaments";

export function PhotoGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  return (
    <section
      id="memories"
      className="max-w-5xl mx-auto px-4 py-12 sm:py-20 text-center"
      aria-labelledby="gallery-heading"
    >
      <p className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
        Captured Moments
      </p>
      <h2
        id="gallery-heading"
        className="font-display text-3xl sm:text-5xl text-maroon-deep font-semibold mt-1 mb-2"
      >
        Photo Memories
      </h2>
      <p className="font-body text-sm sm:text-base text-text-muted max-w-md mx-auto mb-10">
        Every smile, every laugh, every stolen glance — captured forever.
      </p>

      {/* Editorial Grid (6 images) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {weddingData.gallery.map((photo, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActivePhotoIndex(index)}
            className="group relative flex flex-col text-left bg-surface p-3 rounded-2xl border border-border shadow-1 hover:shadow-2 transition-all focus-visible:outline-2 focus-visible:outline-antique-gold cursor-pointer"
          >
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border border-antique-gold/30 bg-champagne/20">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-surface/90 text-[10px] font-body tracking-wider text-maroon font-medium backdrop-blur-xs">
                {String(index + 1).padStart(2, "0")} / 06
              </div>
            </div>
            <p className="font-body text-xs text-text-muted mt-2.5 px-1 truncate">
              {photo.caption}
            </p>
          </button>
        ))}
      </div>

      <OrnamentalDivider className="mx-auto my-8" />

      {activePhotoIndex !== null && (
        <Lightbox
          images={weddingData.gallery}
          initialIndex={activePhotoIndex}
          onClose={() => setActivePhotoIndex(null)}
        />
      )}
    </section>
  );
}

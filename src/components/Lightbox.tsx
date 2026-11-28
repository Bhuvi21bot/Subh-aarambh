// src/components/Lightbox.tsx
import React, { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryItem } from "@/data/weddingData";

interface LightboxProps {
  images: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images.length, onClose]);

  const current = images[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-maroon-deep/80 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-[90vh] flex flex-col items-center bg-surface border border-antique-gold/50 rounded-2xl p-4 shadow-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Controls */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-surface border border-antique-gold text-maroon flex items-center justify-center shadow-2 hover:bg-champagne transition-colors focus-visible:outline-2 focus-visible:outline-antique-gold"
        >
          <X className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface/80 border border-antique-gold text-maroon flex items-center justify-center shadow-1 hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-antique-gold"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-surface/80 border border-antique-gold text-maroon flex items-center justify-center shadow-1 hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-antique-gold"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Current Image */}
        <div className="max-h-[70vh] overflow-hidden rounded-xl">
          <img
            src={current.src}
            alt={current.alt}
            className="w-full h-full object-contain max-h-[70vh] rounded-xl"
          />
        </div>

        {/* Caption & Counter */}
        <div className="flex items-center justify-between w-full mt-3 px-2 text-xs font-body text-text-muted">
          <span>{current.caption}</span>
          <span className="font-semibold text-maroon">
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}

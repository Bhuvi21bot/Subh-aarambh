// src/components/Lightbox.tsx  (single file: component + styles)
import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryItem } from "@/data/weddingData";
import { CornerOrnament, OrnamentalDivider } from "./Ornaments";

const LB_CSS = `
.lb-root {
  --lb-ivory: #fffdf8; --lb-maroon: #6b1f33; --lb-maroon-mid: #8b3a4b;
  --lb-gold: #c9a24a; --lb-gold-deep: #8a6508; --lb-rose: #a63f5a; --lb-muted: #7a625a;
  position: fixed; inset: 0; z-index: 70;
  display: flex; align-items: center; justify-content: center; padding: 14px;
  background:
    radial-gradient(ellipse at 50% 40%, rgba(139,58,75,.55), rgba(60,10,25,.92) 75%);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  animation: lb-fade 300ms ease both;
}
@keyframes lb-fade { from { opacity: 0; } to { opacity: 1; } }

.lb-frame {
  position: relative; width: min(100%, 880px); max-height: 94vh;
  display: flex; flex-direction: column; align-items: center;
  padding: 18px 18px 14px;
  background: linear-gradient(180deg, #fffdf8, #fbf1dc);
  border: 1.5px solid var(--lb-gold); border-radius: 22px;
  box-shadow: 0 0 0 6px rgba(255,253,248,.18), 0 0 0 7.5px rgba(201,162,74,.6), 0 30px 60px -20px rgba(0,0,0,.65);
  animation: lb-pop 450ms cubic-bezier(.22,1,.36,1) both;
}
@keyframes lb-pop { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }

.lb-stage {
  position: relative; width: 100%; display: flex; justify-content: center; align-items: center;
  border-radius: 14px; overflow: hidden; background: #f3e2c3;
  border: 1px solid rgba(201,162,74,.6);
}
.lb-img { display: block; max-width: 100%; max-height: 62vh; object-fit: contain; }
.lb-img--next { animation: lb-in-next 450ms cubic-bezier(.22,1,.36,1) both; }
.lb-img--prev { animation: lb-in-prev 450ms cubic-bezier(.22,1,.36,1) both; }
@keyframes lb-in-next { from { opacity: 0; transform: translateX(28px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes lb-in-prev { from { opacity: 0; transform: translateX(-28px) scale(.98); } to { opacity: 1; transform: none; } }

.lb-btn {
  display: grid; place-items: center; width: 42px; height: 42px; border-radius: 999px; cursor: pointer;
  color: var(--lb-maroon); background: rgba(255,253,248,.92); border: 1.5px solid var(--lb-gold);
  box-shadow: 0 8px 18px -10px rgba(70,20,25,.55);
  transition: transform 250ms ease, background 250ms ease, color 250ms ease;
}
.lb-btn:hover { transform: scale(1.08); background: var(--lb-maroon); color: var(--lb-ivory); }
.lb-btn:focus-visible { outline: 2px solid var(--lb-gold); outline-offset: 3px; }
.lb-nav { position: absolute; top: 50%; margin-top: -21px; z-index: 5; }
.lb-nav--prev { left: 10px; } .lb-nav--next { right: 10px; }
.lb-close { position: absolute; top: -14px; right: -14px; z-index: 6; }

.lb-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; }
.lb-disp   { font-family: "Cormorant Garamond", serif; }
.lb-body   { font-family: "Poppins", sans-serif; }

.lb-counter {
  display: inline-flex; align-items: center; justify-content: center; min-width: 74px; padding: 4px 12px;
  border-radius: 999px; color: var(--lb-ivory); font-size: 12px; letter-spacing: .15em;
  background: linear-gradient(135deg, var(--lb-maroon-mid), var(--lb-maroon)); border: 1px solid var(--lb-gold);
}

.lb-thumbs { display: flex; gap: 8px; margin-top: 10px; padding: 4px; max-width: 100%; overflow-x: auto; }
.lb-thumb {
  flex: 0 0 auto; width: 54px; height: 54px; padding: 0; cursor: pointer; border-radius: 10px; overflow: hidden;
  border: 2px solid transparent; opacity: .6; background: none; transition: opacity 250ms ease, transform 250ms ease, border-color 250ms ease;
}
.lb-thumb:hover { opacity: 1; transform: translateY(-2px); }
.lb-thumb[aria-current="true"] { opacity: 1; border-color: var(--lb-gold); transform: translateY(-2px); }
.lb-thumb:focus-visible { outline: 2px solid var(--lb-gold); outline-offset: 2px; }
.lb-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }

@media (prefers-reduced-motion: reduce) {
  .lb-root, .lb-frame, .lb-img--next, .lb-img--prev { animation: none; }
}
`;

interface LightboxProps {
  images: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(() => {
    setDir("prev");
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setDir("next");
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  /* Lock page scroll + restore focus on close */
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  /* Preload neighbours */
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const item = images[(i + images.length) % images.length];
      if (item) {
        const img = new Image();
        img.src = item.src;
      }
    });
  }, [index, images]);

  /* Focus trap + keyboard */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      );

    getFocusable()[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Tab") {
        const items = getFocusable();
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (diff > 45) prev();
    else if (diff < -45) next();
  };

  const current = images[index];
  if (!current) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
      className="lb-root"
      onClick={onClose}
    >
      <style>{LB_CSS}</style>

      <div
        className="lb-frame"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <CornerOrnament
          position="top-left"
          className="absolute top-2 left-2 w-9 h-9 text-[color:var(--lb-gold)] pointer-events-none"
        />
        <CornerOrnament
          position="top-right"
          className="absolute top-2 right-2 w-9 h-9 text-[color:var(--lb-gold)] pointer-events-none"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="lb-btn lb-close"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="lb-stage">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="lb-btn lb-nav lb-nav--prev"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          <img
            key={index}
            src={current.src}
            alt={current.alt}
            className={`lb-img ${dir === "next" ? "lb-img--next" : "lb-img--prev"}`}
          />

          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="lb-btn lb-nav lb-nav--next"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Caption + counter */}
        <div className="flex items-center justify-between w-full mt-3 px-1 gap-3">
          <p
            className="lb-script text-2xl sm:text-3xl text-[color:var(--lb-rose)] leading-none truncate"
            aria-live="polite"
          >
            {current.caption}
          </p>
          <span
            className="lb-counter lb-body shrink-0"
            aria-label={`Photo ${index + 1} of ${images.length}`}
          >
            {String(index + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="lb-thumbs" role="group" aria-label="Choose photo">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                className="lb-thumb"
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => {
                  setDir(i > index ? "next" : "prev");
                  setIndex(i);
                }}
              >
                <img src={img.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}

        <OrnamentalDivider className="mt-1 mb-0 h-4 text-[color:var(--lb-gold)] scale-75" />
      </div>
    </div>
  );
}

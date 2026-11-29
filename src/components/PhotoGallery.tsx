// src/components/PhotoGallery.tsx  (single file: component + styles)
import React, { useEffect, useRef, useState } from "react";
import { Camera, Expand } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { Lightbox } from "./Lightbox";
import { OrnamentalDivider } from "./Ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const PG_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.pg-root { --pg-ivory: #fffdf8; --pg-maroon: #6b1f33; --pg-maroon-mid: #8b3a4b; --pg-rose: #a63f5a;
  --pg-gold: #c9a24a; --pg-gold-deep: #8a6508; --pg-text: #3a2623; --pg-muted: #7a625a; }
.pg-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.pg-disp   { font-family: "Cormorant Garamond", serif; }
.pg-body   { font-family: "Poppins", sans-serif; }
.pg-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent; animation: pg-shine 7s ease-in-out infinite;
}
@keyframes pg-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* String lights */
.pg-lights { position: relative; height: 64px; margin: 0 -8px 8px; }
.pg-lights svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.pg-bulb {
  position: absolute; width: 12px; height: 16px; border-radius: 50% 50% 55% 55%; transform: translateX(-50%);
  background: radial-gradient(circle at 40% 30%, #fff6c9, #f0d58a 55%, #c9a24a);
  box-shadow: 0 0 10px 4px rgba(240,213,138,.75), 0 0 22px 8px rgba(240,213,138,.35);
  animation: pg-twinkle 2.4s ease-in-out infinite;
}
@keyframes pg-twinkle { 0%,100% { opacity: 1; } 50% { opacity: .45; } }

/* Polaroids */
.pg-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px 16px; }
@media (min-width: 768px) { .pg-grid { grid-template-columns: repeat(3, 1fr); gap: 34px 26px; } }
.pg-item { transition: transform 450ms cubic-bezier(.22,1,.36,1); }
@media (min-width: 768px) { .pg-item:nth-child(3n+2) { margin-top: 36px; } .pg-item:nth-child(3n) { margin-top: 12px; } }

.pg-polaroid {
  position: relative; display: block; width: 100%; text-align: left; padding: 10px 10px 0; cursor: pointer;
  background: #fffdf8; border: 0; border-radius: 6px; transform: rotate(var(--r, 0deg)); transform-origin: 50% 0;
  box-shadow: 0 16px 30px -16px rgba(50,20,15,.6), 0 2px 6px rgba(50,20,15,.15);
  transition: transform 450ms cubic-bezier(.22,1,.36,1), box-shadow 450ms ease;
}
.pg-polaroid:hover, .pg-polaroid:focus-visible { transform: rotate(0deg) translateY(-6px) scale(1.03); box-shadow: 0 26px 40px -18px rgba(50,20,15,.65), 0 3px 8px rgba(50,20,15,.2); }
.pg-polaroid:focus-visible { outline: 2px solid var(--pg-gold); outline-offset: 4px; }
.pg-tape {
  position: absolute; top: -12px; left: 50%; width: 70px; height: 24px; transform: translateX(-50%) rotate(-3deg); z-index: 2;
  background: linear-gradient(180deg, rgba(240,213,138,.85), rgba(201,162,74,.75)); box-shadow: 0 2px 4px rgba(0,0,0,.18);
  clip-path: polygon(0 0, 100% 0, 97% 25%, 100% 50%, 97% 75%, 100% 100%, 0 100%, 3% 75%, 0 50%, 3% 25%);
}
.pg-photo { position: relative; aspect-ratio: 3 / 4; overflow: hidden; background: #f3e2c3; border-radius: 2px; }
.pg-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 700ms ease; }
.pg-polaroid:hover .pg-photo img { transform: scale(1.07); }
.pg-num {
  position: absolute; top: 8px; right: 8px; padding: 2px 9px; border-radius: 999px; font-size: 10px; letter-spacing: .15em;
  color: var(--pg-ivory); background: rgba(107,31,51,.85); border: 1px solid var(--pg-gold);
}
.pg-expand { position: absolute; bottom: 8px; right: 8px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 999px;
  color: var(--pg-maroon); background: rgba(255,253,248,.92); opacity: 0; transform: scale(.8); transition: all 300ms ease; }
.pg-polaroid:hover .pg-expand, .pg-polaroid:focus-visible .pg-expand { opacity: 1; transform: scale(1); }
.pg-caption { padding: 10px 6px 14px; min-height: 52px; display: flex; align-items: center; }

.pg-stat { padding: 8px 18px; border-radius: 14px; background: rgba(255,253,248,.85); border: 1px solid var(--pg-gold); box-shadow: 0 8px 18px -10px rgba(70,20,25,.55); }
@media (prefers-reduced-motion: reduce) { .pg-foil, .pg-bulb { animation: none !important; } .pg-polaroid:hover { transform: none; } }
`;

const BULBS = 9;
const SAGS = BULBS;
const W = 1000;
const lightsPath = (() => {
  let d = "M0 10";
  for (let s = 0; s < SAGS; s++) {
    const x0 = (s * W) / SAGS;
    const x1 = ((s + 1) * W) / SAGS;
    d += ` Q ${(x0 + x1) / 2} 54 ${x1} 10`;
  }
  return d;
})();

const ROTATIONS = [-3, 2.5, -1.5, 3, -2.5, 1.5];

export function PhotoGallery() {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const gallery = weddingData.gallery;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.set(".pg-item", { y: 50, opacity: 0, scale: 0.94 });
      ScrollTrigger.batch(".pg-item", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={rootRef}
      id="memories"
      className="pg-root max-w-5xl mx-auto px-4 py-16 sm:py-24 text-center"
      aria-labelledby="gallery-heading"
    >
      <style>{PG_CSS}</style>

      <p className="pg-script text-3xl sm:text-4xl text-[color:var(--pg-rose)] leading-none">
        Captured Moments
      </p>
      <h2 id="gallery-heading" className="pg-foil text-4xl sm:text-6xl mt-2 mb-3">
        Photo Memories
      </h2>
      <p className="pg-disp italic text-lg sm:text-xl text-[color:var(--pg-muted)] max-w-md mx-auto mb-3">
        Every smile, every laugh, every stolen glance, captured forever.
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <span className="pg-stat pg-body text-xs text-[color:var(--pg-maroon)] inline-flex items-center gap-2">
          <Camera className="w-4 h-4 text-[color:var(--pg-gold-deep)]" aria-hidden="true" />
          {gallery.length} favourite moments
        </span>
        <span className="pg-stat pg-body text-xs text-[color:var(--pg-maroon)]">
          Tap any photo to view it larger
        </span>
      </div>

      {/* Fairy lights */}
      <div className="pg-lights" aria-hidden="true">
        <svg viewBox={`0 0 ${W} 64`} preserveAspectRatio="none">
          <path
            d={lightsPath}
            fill="none"
            stroke="#8a6508"
            strokeOpacity=".7"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {Array.from({ length: BULBS }).map((_, i) => (
          <span
            key={i}
            className="pg-bulb"
            style={{
              left: `${((i + 0.5) / BULBS) * 100}%`,
              top: 34,
              animationDelay: `${(i % 4) * 0.35}s`,
            }}
          />
        ))}
      </div>

      {/* Polaroid grid */}
      <ul className="pg-grid list-none p-0 m-0">
        {gallery.map((photo, index) => (
          <li key={index} className="pg-item">
            <button
              type="button"
              onClick={() => setActivePhotoIndex(index)}
              className="pg-polaroid"
              style={{ "--r": `${ROTATIONS[index % ROTATIONS.length]}deg` } as React.CSSProperties}
              aria-label={`Open photo ${index + 1}: ${photo.caption}`}
            >
              <span className="pg-tape" aria-hidden="true" />
              <span className="pg-photo">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="pg-num pg-body">
                  {pad(index + 1)} / {pad(gallery.length)}
                </span>
                <span className="pg-expand" aria-hidden="true">
                  <Expand className="w-4 h-4" />
                </span>
              </span>
              <span className="pg-caption">
                <span className="pg-script text-2xl sm:text-3xl text-[color:var(--pg-rose)] leading-none">
                  {photo.caption}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <OrnamentalDivider className="mx-auto my-10 text-[color:var(--pg-gold)]" />

      {activePhotoIndex !== null && (
        <Lightbox
          images={gallery}
          initialIndex={activePhotoIndex}
          onClose={() => setActivePhotoIndex(null)}
        />
      )}
    </section>
  );
}

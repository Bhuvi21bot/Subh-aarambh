// src/components/OurStory.tsx  (NEW section: love-story timeline, single file with styles)
// The chapters below are PLACEHOLDER text. Replace them with your real story,
// or add `story: [{ label, title, text }]` to weddingData and it will be used instead.
import React, { useEffect, useRef } from "react";
import { Sparkles, Coffee, Gem, Users, Heart } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { OrnamentalDivider } from "./Ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Chapter = { label: string; title: string; text: string };

const DEFAULT_STORY: Chapter[] = [
  {
    label: "Chapter 01",
    title: "The First Hello",
    text: "A chance meeting that felt like destiny, the quiet beginning of a story neither of us expected.",
  },
  {
    label: "Chapter 02",
    title: "Friendship Blooms",
    text: "Long conversations, shared chai and a thousand little moments slowly turned into something beautiful.",
  },
  {
    label: "Chapter 03",
    title: "The Proposal",
    text: "One question, one ring and the easiest yes in the world.",
  },
  {
    label: "Chapter 04",
    title: "Two Families, One Celebration",
    text: "Both our families came together with blessings, laughter and plenty of sweets.",
  },
  {
    label: "Chapter 05",
    title: "Forever Begins",
    text: "And now we invite you to witness the first step of our forever.",
  },
];
const ICONS = [Sparkles, Coffee, Gem, Users, Heart];

const OS_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.os-root { --os-ivory: #fffdf8; --os-maroon: #6b1f33; --os-maroon-mid: #8b3a4b; --os-rose: #a63f5a;
  --os-gold: #c9a24a; --os-gold-deep: #8a6508; --os-text: #3a2623; --os-muted: #7a625a; }
.os-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.os-disp   { font-family: "Cormorant Garamond", serif; }
.os-body   { font-family: "Poppins", sans-serif; }
.os-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent; animation: os-shine 7s ease-in-out infinite;
}
@keyframes os-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

.os-timeline { position: relative; max-width: 860px; margin: 0 auto; padding: 8px 0; }
.os-track { position: absolute; left: 22px; top: 0; bottom: 0; width: 2px; background: rgba(201,162,74,.28); }
.os-line  { position: absolute; left: 22px; top: 0; bottom: 0; width: 2px; transform-origin: top; background: linear-gradient(180deg, #c9a24a, #8b3a4b); }
@media (min-width: 768px) { .os-track, .os-line { left: 50%; margin-left: -1px; } }

.os-item { position: relative; display: flex; padding: 0 0 34px 60px; }
.os-item:last-child { padding-bottom: 0; }
@media (min-width: 768px) {
  .os-item { padding: 0 0 44px; width: 50%; }
  .os-item--left  { padding-right: 52px; justify-content: flex-end; }
  .os-item--right { margin-left: 50%; padding-left: 52px; }
}
.os-dot {
  position: absolute; left: 0; top: 4px; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 999px; z-index: 2;
  color: var(--os-ivory); background: linear-gradient(135deg, var(--os-maroon-mid), var(--os-maroon)); border: 2px solid var(--os-gold);
  box-shadow: 0 0 0 5px rgba(255,253,248,.9), 0 10px 22px -10px rgba(114,16,34,.7);
}
@media (min-width: 768px) {
  .os-item--left  .os-dot { left: auto; right: -23px; }
  .os-item--right .os-dot { left: -23px; }
}
.os-card {
  position: relative; text-align: left; padding: 18px 20px; border-radius: 18px; max-width: 360px;
  background: linear-gradient(180deg, rgba(255,253,248,.96), rgba(251,241,220,.92));
  border: 1.5px solid var(--os-gold); box-shadow: 0 0 0 4px rgba(255,253,248,.6), 0 18px 34px -20px rgba(50,20,15,.55);
}
.os-label { font-size: 10px; letter-spacing: .3em; text-transform: uppercase; color: var(--os-gold-deep); }
@media (prefers-reduced-motion: reduce) { .os-foil { animation: none; } }
`;

export function OurStory() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const chapters = ((weddingData as { story?: Chapter[] }).story ?? DEFAULT_STORY) as Chapter[];

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".os-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".os-timeline",
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );
      gsap.set(".os-card", { y: 36, opacity: 0 });
      gsap.set(".os-dot", { scale: 0.6, opacity: 0 });
      ScrollTrigger.batch(".os-item", {
        start: "top 85%",
        once: true,
        onEnter: (batch) => {
          const cards = batch.map((b) => (b as HTMLElement).querySelector(".os-card"));
          const dots = batch.map((b) => (b as HTMLElement).querySelector(".os-dot"));
          gsap.to(dots, {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.6)",
            stagger: 0.12,
          });
          gsap.to(cards, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12 });
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="story"
      className="os-root max-w-5xl mx-auto px-4 py-16 sm:py-24 text-center"
      aria-labelledby="story-heading"
    >
      <style>{OS_CSS}</style>

      <p className="os-script text-3xl sm:text-4xl text-[color:var(--os-rose)] leading-none">
        Once Upon a Time
      </p>
      <h2 id="story-heading" className="os-foil text-4xl sm:text-6xl mt-2 mb-3">
        Our Love Story
      </h2>
      <p className="os-disp italic text-lg sm:text-xl text-[color:var(--os-muted)] max-w-md mx-auto mb-12">
        Every love story is beautiful, but ours is our favourite.
      </p>

      <div className="os-timeline">
        <span className="os-track" aria-hidden="true" />
        <span className="os-line" aria-hidden="true" />
        <ol className="list-none m-0 p-0">
          {chapters.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <li
                key={c.title}
                className={`os-item ${i % 2 === 0 ? "os-item--left" : "os-item--right"}`}
              >
                <span className="os-dot" aria-hidden="true">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="os-card">
                  <p className="os-label os-body">{c.label}</p>
                  <h3 className="os-disp text-2xl font-semibold text-[color:var(--os-maroon)] mt-1 leading-tight">
                    {c.title}
                  </h3>
                  <p className="os-body text-sm text-[color:var(--os-muted)] mt-2 leading-relaxed">
                    {c.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <OrnamentalDivider className="mx-auto mt-14 text-[color:var(--os-gold)]" />
    </section>
  );
}

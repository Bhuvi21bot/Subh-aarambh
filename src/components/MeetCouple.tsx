// src/components/MeetCouple.tsx  (single file: component + styles)  — needs ./Florals.tsx
import React, { useEffect, useRef } from "react";
import { Heart } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { OrnamentalDivider } from "./Ornaments";
import { FlowerBouquet, WreathRing } from "./Florals";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/* Optional extra fields. Add `role`, `bio`, `traits` to weddingData.couple.* to override the defaults. */
type Person = {
  name: string;
  photo: string;
  parents: string;
  role?: string;
  bio?: string;
  traits?: string[];
};

const DEFAULTS = {
  groom: {
    role: "The Groom",
    relation: "Son of",
    bio: "A warm-hearted soul with a gentle smile, big dreams and an even bigger love for family.",
    traits: ["Kind-hearted", "Family first", "Dreamer"],
  },
  bride: {
    role: "The Bride",
    relation: "Daughter of",
    bio: "Graceful, kind and full of laughter, she brings colour and joy to every room she enters.",
    traits: ["Graceful", "Joyful", "Creative"],
  },
};

const MC_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.mc-root {
  --mc-ivory: #fffdf8; --mc-champagne: #f3e2c3; --mc-maroon: #6b1f33; --mc-maroon-mid: #8b3a4b;
  --mc-rose: #a63f5a; --mc-gold: #c9902a; --mc-gold-deep: #8a5a0c; --mc-text: #3a2623; --mc-muted: #7a625a;
  position: relative;
}
.mc-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.mc-disp   { font-family: "Cormorant Garamond", serif; }
.mc-body   { font-family: "Poppins", sans-serif; }
.mc-balance { text-wrap: balance; }
.mc-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent; animation: mc-shine 7s ease-in-out infinite;
}
@keyframes mc-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

.mc-card {
  position: relative; display: flex; flex-direction: column; align-items: center; padding: 22px 18px 28px;
  container-type: inline-size;
  background: linear-gradient(180deg, rgba(255,253,248,.96), rgba(251,241,220,.92));
  border: 1.5px solid var(--mc-gold); border-radius: 26px;
  box-shadow: 0 0 0 5px rgba(255,253,248,.6), 0 0 0 6.5px rgba(201,144,42,.55), 0 26px 50px -24px rgba(50,20,15,.55);
  transition: transform 400ms ease;
}
.mc-card:hover { transform: translateY(-4px); }

/* Round portrait inside a floral wreath */
.mc-frame { position: relative; width: min(100%, 290px); aspect-ratio: 1; }
.mc-ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: mc-turn 120s linear infinite; }
@keyframes mc-turn { to { transform: rotate(360deg); } }
.mc-portrait {
  position: absolute; inset: 14.5%; border-radius: 50%; overflow: hidden; background: var(--mc-champagne);
  border: 3px solid var(--mc-gold); box-shadow: 0 0 0 3px rgba(255,253,248,.9), 0 16px 30px -14px rgba(50,20,15,.65);
  will-change: clip-path;
}
.mc-portrait img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 600ms ease; will-change: transform; }
.mc-card:hover .mc-portrait img { transform: scale(1.06); }

.mc-role {
  display: inline-block; margin-top: 6px; padding: 4px 16px; border-radius: 999px; color: var(--mc-ivory);
  background: linear-gradient(135deg, var(--mc-maroon-mid), var(--mc-maroon)); border: 1px solid var(--mc-gold);
  font-size: 11px; letter-spacing: .28em; text-transform: uppercase;
}
.mc-name { font-size: clamp(1.7rem, 11cqw, 2.5rem); line-height: 1.15; margin: 10px 0 0; white-space: nowrap; }
.mc-relation { font-family: "Poppins", sans-serif; font-size: 10.5px; letter-spacing: .28em; text-transform: uppercase; color: var(--mc-gold-deep); margin-top: 6px; }
.mc-parents {
  display: flex; flex-direction: column; align-items: center; margin: 4px 0 0;
  font-family: "Cormorant Garamond", serif; font-weight: 700; color: var(--mc-maroon);
  font-size: clamp(1.1rem, 6cqw, 1.4rem); line-height: 1.12;
}
.mc-amp { font-family: "Great Vibes", cursive; font-style: normal; font-weight: 400; color: var(--mc-gold-deep); font-size: 1.45em; line-height: 1; margin: 5px 0 -5px; }
.mc-bio { max-width: 22rem; text-wrap: balance; }
.mc-traits { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 14px; padding: 0; list-style: none; }
.mc-trait { padding: 3px 12px; border-radius: 999px; font-size: 12px; color: var(--mc-maroon); background: rgba(243,226,195,.65); border: 1px solid rgba(201,144,42,.6); }

.mc-link { display: none; }
@media (min-width: 768px) {
  .mc-link { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
  .mc-link-line { width: 1px; height: 90px; background: linear-gradient(180deg, transparent, var(--mc-gold), transparent); }
  .mc-link-heart { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 999px; color: var(--mc-ivory);
    background: linear-gradient(135deg, var(--mc-maroon-mid), var(--mc-maroon)); border: 1.5px solid var(--mc-gold);
    box-shadow: 0 10px 24px -12px rgba(114,16,34,.6); animation: mc-beat 2.2s ease-in-out infinite; }
}
@keyframes mc-beat { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }

.mc-vow { padding: 8px 18px; border-radius: 14px; background: rgba(255,253,248,.85); border: 1px solid var(--mc-gold); box-shadow: 0 8px 18px -10px rgba(70,20,25,.55); }
.mc-bouquet { position: absolute; pointer-events: none; filter: drop-shadow(0 6px 6px rgba(120,30,60,.18)); }
@media (prefers-reduced-motion: reduce) { .mc-foil, .mc-link-heart, .mc-ring { animation: none !important; } }
`;

/* "Mr. A & Mrs. B" -> two tidy lines with a script ampersand */
function Parents({ text }: { text: string }) {
  const parts = text.split(/\s*&\s*/);
  return (
    <p className="mc-parents">
      {parts.length === 2 ? (
        <>
          <span>{parts[0]}</span>
          <i className="mc-amp">&amp;</i>
          <span>{parts[1]}</span>
        </>
      ) : (
        <span className="mc-balance">{text}</span>
      )}
    </p>
  );
}

function PersonCard({ person, defaults }: { person: Person; defaults: (typeof DEFAULTS)["groom"] }) {
  const role = person.role ?? defaults.role;
  const bio = person.bio ?? defaults.bio;
  const traits = person.traits ?? defaults.traits;
  return (
    <article className="mc-card mc-rise">
      <div className="mc-frame">
        <WreathRing className="mc-ring" />
        <div className="mc-portrait">
          <img className="mc-img" src={person.photo} alt={`${person.name}, ${role}`} loading="lazy" />
        </div>
      </div>

      <span className="mc-role mc-body">{role}</span>
      <h3 className="mc-foil mc-name">{person.name}</h3>
      <p className="mc-relation">{defaults.relation}</p>
      <Parents text={person.parents} />
      <p className="mc-bio mc-disp italic text-lg text-[color:var(--mc-text)] mt-3 leading-snug">{bio}</p>
      <ul className="mc-traits">
        {traits.map((t) => (
          <li key={t} className="mc-trait mc-body">{t}</li>
        ))}
      </ul>
    </article>
  );
}

export function MeetCouple() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const groom = weddingData.couple.groom as Person;
  const bride = weddingData.couple.bride as Person;

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = { trigger: rootRef.current, start: "top 72%", once: true } as const;

      gsap.fromTo(".mc-portrait", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.out", stagger: 0.25, scrollTrigger: trigger });
      gsap.fromTo(".mc-img", { scale: 1.3 }, { scale: 1, duration: 1.5, ease: "power3.out", stagger: 0.25, scrollTrigger: trigger });
      gsap.fromTo(".mc-ring", { scale: 0.82, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.3, ease: "power3.out", stagger: 0.25, scrollTrigger: trigger });
      gsap.fromTo(".mc-rise", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2, scrollTrigger: trigger });

      const scrub = { trigger: rootRef.current, start: "top bottom", end: "bottom top", scrub: true } as const;
      gsap.to(".mc-float-a", { yPercent: -25, ease: "none", scrollTrigger: scrub });
      gsap.to(".mc-float-b", { yPercent: 25, ease: "none", scrollTrigger: scrub });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="couple"
      className="mc-root relative max-w-5xl mx-auto px-4 py-16 sm:py-24 text-center overflow-hidden"
      aria-labelledby="meet-heading"
    >
      <style>{MC_CSS}</style>

      <FlowerBouquet className="mc-bouquet mc-float-a hidden lg:block -left-8 top-16 w-44 opacity-90" />
      <FlowerBouquet className="mc-bouquet mc-float-b hidden lg:block -right-8 bottom-20 w-44 opacity-90 -scale-x-100" />

      <p className="mc-script text-3xl sm:text-4xl text-[color:var(--mc-rose)] leading-none">Getting to Know Us</p>
      <h2 id="meet-heading" className="mc-foil text-4xl sm:text-6xl mt-2 mb-3">Meet The Couple</h2>
      <p className="mc-disp italic text-lg sm:text-xl text-[color:var(--mc-muted)] max-w-md mx-auto mb-3">
        Two hearts, one beautiful journey together.
      </p>
      <p className="mc-script text-3xl text-[color:var(--mc-gold-deep)] mb-10">{weddingData.hashtag}</p>

      <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 max-w-4xl mx-auto items-center">
        <PersonCard person={groom} defaults={DEFAULTS.groom} />

        <div className="mc-link" aria-hidden="true">
          <span className="mc-link-line" />
          <span className="mc-link-heart"><Heart className="w-5 h-5" fill="currentColor" /></span>
          <span className="mc-link-line" />
        </div>

        <PersonCard person={bride} defaults={DEFAULTS.bride} />
      </div>

      <OrnamentalDivider className="mx-auto my-10 text-[color:var(--mc-gold)]" />

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {["To laugh together", "To grow together", "To love always"].map((v) => (
          <span key={v} className="mc-vow mc-disp text-lg font-bold text-[color:var(--mc-maroon)]">{v}</span>
        ))}
      </div>

      <blockquote className="mc-disp italic text-xl sm:text-2xl text-[color:var(--mc-text)] max-w-xl mx-auto leading-snug mc-balance">
        “Two hearts, one beautiful journey — tied with a sacred thread and a garland of jasmine.”
      </blockquote>
    </section>
  );
}
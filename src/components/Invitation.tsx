// src/components/Invitation.tsx  (single file: component + styles)
// A realistic royal scroll that UNROLLS as you scroll: parchment rollers with gold finials,
// patterned gold border strips, SVG florals and a lotus flourish. Needs ./Florals.tsx.
// Compact layout: tighter padding and spacing so the scroll isn't overly long.
import React, { forwardRef, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { GaneshaOrnament, OrnamentalDivider, MandalaOrnament } from "./Ornaments";
import { FloralCorner, LotusFlourish, ScrollFinial, RollBlossom } from "./Florals";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const OVERLAP = 10; // px the paper tucks under each roller (must match .inv-paperwrap margin)

/* ---------- Procedural parchment textures (inline SVG noise, no image files needed) ---------- */
const svgUri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/* fine paper grain */
const TEX_GRAIN = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' seed='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .42  0 0 0 0 .28  0 0 0 0 .1  1.5 0 0 0 -.62'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
);
/* horizontal paper fibres */
const TEX_FIBRE = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.012 .55' numOctaves='3' seed='8' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .34  0 0 0 0 .14  1.7 0 0 0 -.78'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
);
/* large soft aged blotches / stains */
const TEX_STAIN = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='700' height='700'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.008' numOctaves='4' seed='21' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .62  0 0 0 0 .42  0 0 0 0 .16  2 0 0 0 -.82'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
);
/* tiny speckles / foxing */
const TEX_SPECK = svgUri(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.5' numOctaves='2' seed='41' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .4  0 0 0 0 .24  0 0 0 0 .08  0 0 0 9 -6.1'/></filter><rect width='100%' height='100%' filter='url(#f)'/></svg>`,
);

const INV_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@500;600&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.inv-root {
  --inv-ivory: #fffdf8; --inv-maroon: #6b1f33; --inv-maroon-mid: #8b3a4b; --inv-rose: #a63f5a;
  --inv-gold: #c9902a; --inv-gold-light: #f1c552; --inv-gold-deep: #8a5a0c; --inv-terra: #b4622a;
  --inv-text: #3a2623; --inv-muted: #7a625a; --fin: 30px;
  position: relative; padding-inline: calc(var(--fin) + 6px);
}
@media (min-width: 640px) { .inv-root { --fin: 58px; } }
.inv-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.inv-deva   { font-family: "Noto Serif Devanagari", serif; font-weight: 600; }
.inv-disp   { font-family: "Cormorant Garamond", serif; }
.inv-body   { font-family: "Poppins", sans-serif; }

/* Single soft shadow for the whole scroll (sits outside the clipped paper) */
.inv-wrap { position: relative; filter: drop-shadow(0 30px 28px rgba(50,20,15,.3)); }

/* ---------------- Rollers (rolled parchment) ---------------- */
.inv-roll {
  --h: 44px; position: relative; z-index: 4; height: var(--h); border-radius: 11px / 22px;
  background:
    ${TEX_FIBRE} 0 0 / 320px 240px,
    ${TEX_GRAIN} 0 0 / 180px 180px,
    repeating-linear-gradient(90deg, rgba(150,110,50,.07) 0 2px, transparent 2px 6px),
    linear-gradient(180deg, #8c6a33 0%, #d9bc84 7%, #f4e5c0 20%, #fffaea 38%, #f4e2b4 58%, #dcbd83 78%, #a98446 92%, #7a5a26 100%);
  box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4);
}
@media (min-width: 640px) { .inv-roll { --h: 52px; border-radius: 13px / 26px; } }
.inv-roll--top    { box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4), 0 16px 18px -10px rgba(60,30,5,.55); }
.inv-roll--bottom { box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4), 0 -16px 18px -10px rgba(60,30,5,.5); }
.inv-roll-sheen { position: absolute; inset: 7% 4% auto; height: 22%; border-radius: 999px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent); filter: blur(1px); pointer-events: none; }
.inv-roll-cap {
  position: absolute; top: 1px; bottom: 1px; width: 24px; border-radius: 50%; z-index: 2;
  background: repeating-radial-gradient(ellipse at 52% 50%, #c79a54 0 1.4px, #f6e6bd 1.4px 3.4px);
  box-shadow: inset 0 0 6px rgba(80,50,10,.5), 0 0 0 1px rgba(120,84,30,.6);
}
.inv-roll-cap--l { left: -9px; } .inv-roll-cap--r { right: -9px; }
.inv-blossom { position: absolute; top: 50%; width: 28px; height: 28px; transform: translateY(-50%); opacity: .9; z-index: 1; }
.inv-blossom--l { left: 26px; } .inv-blossom--r { right: 26px; }
@media (max-width: 639px) { .inv-blossom { display: none; } }
.inv-roll-band {
  position: absolute; left: 62px; right: 62px; top: 50%; height: 3px; transform: translateY(-50%); pointer-events: none;
  background: repeating-linear-gradient(90deg, rgba(201,144,42,.7) 0 6px, transparent 6px 12px);
}
@media (max-width: 639px) { .inv-roll-band { display: none; } }
.inv-finial { position: absolute; top: 50%; width: var(--fin); aspect-ratio: 76 / 110; height: auto; z-index: 3; filter: drop-shadow(0 6px 5px rgba(40,20,0,.5)); }
.inv-finial--r { left: 100%; margin-left: -12px; transform: translateY(-50%); }
.inv-finial--l { right: 100%; margin-right: -12px; transform: translateY(-50%) scaleX(-1); }

/* ---------------- Paper ---------------- */
.inv-paperwrap { position: relative; margin: -${OVERLAP}px 14px; z-index: 1; }
.inv-paper {
  position: relative; will-change: clip-path; overflow: hidden;
  padding: 40px 36px 92px;
  background:
    /* speckles + grain + fibres + stains: the parchment texture */
    ${TEX_SPECK} 0 0 / 300px 300px,
    ${TEX_GRAIN} 0 0 / 220px 220px,
    ${TEX_FIBRE} 0 0 / 400px 300px,
    ${TEX_STAIN} 0 0 / 700px 700px,
    /* warm light pools */
    radial-gradient(ellipse 60% 30% at 20% 18%, rgba(214,170,90,.28), transparent 70%),
    radial-gradient(ellipse 50% 28% at 82% 70%, rgba(214,170,90,.26), transparent 70%),
    radial-gradient(ellipse 40% 22% at 60% 40%, rgba(255,246,218,.55), transparent 70%),
    /* base parchment, darker toward the edges */
    radial-gradient(ellipse at 50% 42%, #fff6dc 0%, #f9e6bb 52%, #ecc98a 100%);
  box-shadow:
    inset 0 30px 25px -20px rgba(110,64,8,.65),
    inset 0 -30px 25px -20px rgba(110,64,8,.65),
    inset 0 0 70px rgba(150,98,28,.38),
    inset 0 0 8px rgba(110,64,8,.45);
}
@media (min-width: 640px) { .inv-paper { padding: 40px 90px 96px; } }
@media (min-width: 1024px) { .inv-paper { padding: 42px 150px 100px; } }
.inv-paper::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .35; mix-blend-mode: multiply;
  background-image: radial-gradient(rgba(138,101,8,.16) 1px, transparent 1px); background-size: 15px 15px;
}
.inv-paper::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 26px; right: 26px; pointer-events: none;
  border-left: 1px solid rgba(201,144,42,.55); border-right: 1px solid rgba(201,144,42,.55);
}
@media (min-width: 640px) { .inv-paper::after { left: 30px; right: 30px; } }

/* Gold patterned border strips */
.inv-edge {
  position: absolute; top: 0; bottom: 0; width: 20px; z-index: 2; pointer-events: none;
  background:
    radial-gradient(circle at 50% 50%, #fff7d2 0 1.7px, transparent 2.2px) 0 0 / 100% 11px,
    repeating-linear-gradient(45deg, rgba(138,90,12,.35) 0 2px, transparent 2px 9px),
    linear-gradient(90deg, #a56a0e 0 12%, #efc04c 12% 30%, #fbe28f 30% 50%, #efc04c 50% 70%, #a56a0e 70% 88%, #c58a1c 88%);
  box-shadow: 0 0 0 1px rgba(110,70,8,.5);
}
.inv-edge--l { left: 0; } .inv-edge--r { right: 0; }

.inv-floral { position: absolute; width: 96px; height: 96px; pointer-events: none; z-index: 1; opacity: .96; }
@media (min-width: 640px) { .inv-floral { width: 150px; height: 150px; } }
@media (min-width: 1024px) { .inv-floral { width: 180px; height: 180px; } }
.inv-floral--tl { top: 4px; left: 14px; }
.inv-floral--tr { top: 4px; right: 14px; transform: scaleX(-1); }
.inv-floral--bl { bottom: 2px; left: 14px; transform: scaleY(-1); }
.inv-floral--br { bottom: 2px; right: 14px; transform: scale(-1, -1); }
.inv-lotus { position: absolute; left: 50%; bottom: 6px; width: min(44%, 290px); transform: translateX(-50%); pointer-events: none; z-index: 1; }

.inv-halo { position: absolute; left: 50%; top: 28%; transform: translate(-50%, -50%); width: min(100%, 460px); color: var(--inv-gold); opacity: .14; pointer-events: none; }
/* Content stays a readable column while the scroll itself is wider */
.inv-content { position: relative; z-index: 2; container-type: inline-size; max-width: 880px; margin-inline: auto; }

/* ---------------- Typography ---------------- */
.inv-balance { text-wrap: balance; }
.inv-bless { font-size: clamp(1.6rem, 8cqw, 2.3rem); white-space: nowrap; }
.inv-shloka {
  font-family: "Noto Serif Devanagari", serif; font-weight: 600; color: var(--inv-terra);
  font-size: clamp(.95rem, 4vw, 1.2rem); line-height: 1.5; white-space: pre-line; text-wrap: balance;
}
.inv-parents {
  display: flex; flex-direction: column; align-items: center; gap: 0; margin: 0;
  font-family: "Cormorant Garamond", serif; font-weight: 700; color: var(--inv-maroon);
  font-size: clamp(1.15rem, 5.8cqw, 1.6rem); line-height: 1.1; letter-spacing: .01em;
}
.inv-amp { font-family: "Great Vibes", cursive; font-style: normal; font-weight: 400; color: var(--inv-gold-deep); font-size: 1.4em; line-height: 1; margin: 3px 0 -3px; }
.inv-foil {
  display: block; font-family: "Playfair Display", serif; font-weight: 700; text-wrap: balance; overflow-wrap: anywhere;
  font-size: clamp(1.6rem, 10cqw, 2.9rem); line-height: 1.1; padding: 1px 0; white-space: nowrap;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: inv-shine 7s ease-in-out infinite; filter: drop-shadow(0 2px 0 rgba(255,253,248,.6));
}
@keyframes inv-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
.inv-names { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px 0; margin: 0; }
.inv-names .inv-foil { display: inline-block; }
.inv-weds { display: block; line-height: 1; }
@container (min-width: 740px) {
  .inv-names { flex-direction: row; flex-wrap: wrap; column-gap: 22px; }
  .inv-names .inv-foil { font-size: 2.35rem; }
  .inv-weds { font-size: 2.6rem; }
  .inv-two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 40px; align-items: start; }
}
.inv-label { font-family: "Poppins", sans-serif; font-size: 10.5px; letter-spacing: .3em; text-transform: uppercase; color: var(--inv-gold-deep); font-weight: 500; }

@media (prefers-reduced-motion: reduce) { .inv-foil { animation: none; } }
`;

/* One roller: parchment cylinder + spiral end-caps + turned gold finials */
const Roll = forwardRef<HTMLDivElement, { position: "top" | "bottom" }>(function Roll({ position }, ref) {
  return (
    <div ref={ref} className={`inv-roll inv-roll--${position}`} aria-hidden="true">
      <span className="inv-roll-sheen" />
      <span className="inv-roll-band" />
      <RollBlossom className="inv-blossom inv-blossom--l" />
      <RollBlossom className="inv-blossom inv-blossom--r" />
      <span className="inv-roll-cap inv-roll-cap--l" />
      <span className="inv-roll-cap inv-roll-cap--r" />
      <ScrollFinial className="inv-finial inv-finial--l" />
      <ScrollFinial className="inv-finial inv-finial--r" />
    </div>
  );
});

/* "Mr. A & Mrs. B" -> two tidy lines with a script ampersand (no ugly wrapping) */
function Parents({ text }: { text: string }) {
  const parts = text.split(/\s*&\s*/);
  return (
    <p className="inv-parents">
      {parts.length === 2 ? (
        <>
          <span>{parts[0]}</span>
          <i className="inv-amp">&amp;</i>
          <span>{parts[1]}</span>
        </>
      ) : (
        <span className="inv-balance">{text}</span>
      )}
    </p>
  );
}

export function Invitation() {
  const rootRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const paperRef = useRef<HTMLDivElement>(null);
  const bottomRollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !rootRef.current || !paperRef.current || !bottomRollRef.current) return;
    const paper = paperRef.current;
    const roll = bottomRollRef.current;

    const ctx = gsap.context(() => {
      /* 1) Unroll: paper reveals downward while the bottom roller travels with the edge */
      gsap.set(paper, { clipPath: "inset(0% 0% 100% 0%)" });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 80%",
            end: "top 8%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(paper, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0)
        .fromTo(roll, { y: () => -(paper.offsetHeight - 2 * OVERLAP) }, { y: 0, ease: "none" }, 0);

      /* 2) Emblem entrance */
      gsap.fromTo(
        ".inv-emblem",
        { scale: 0.75, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: wrapRef.current, start: "top 60%", once: true } },
      );

      /* 3) Line-by-line reveal */
      gsap.set(".inv-reveal", { y: 20, opacity: 0 });
      ScrollTrigger.batch(".inv-reveal", {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="invitation"
      className="inv-root max-w-6xl mx-auto mt-0 mb-10 sm:mb-14"
      aria-labelledby="invitation-heading"
    >
      <style>{INV_CSS}</style>

      <div ref={wrapRef} className="inv-wrap">
        <Roll position="top" />

        <div className="inv-paperwrap">
          <div ref={paperRef} className="inv-paper text-center">
            <span className="inv-edge inv-edge--l" aria-hidden="true" />
            <span className="inv-edge inv-edge--r" aria-hidden="true" />

            <FloralCorner className="inv-floral inv-floral--tl" />
            <FloralCorner className="inv-floral inv-floral--tr" />
            <FloralCorner className="inv-floral inv-floral--bl" />
            <FloralCorner className="inv-floral inv-floral--br" />
            <LotusFlourish className="inv-lotus" />
            <MandalaOrnament className="inv-halo" />

            <div className="inv-content">
              <div className="inv-emblem flex justify-center will-change-transform">
                <GaneshaOrnament className="w-16 h-16 sm:w-24 sm:h-24 text-[color:var(--inv-maroon)]" />
              </div>

              <p className="inv-reveal inv-shloka mt-2" lang="sa">
                {weddingData.shloka}
              </p>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-1.5 text-[color:var(--inv-gold)]" />
              </div>

              <p className="inv-reveal inv-script inv-bless text-[color:var(--inv-rose)] leading-none">
                With Divine Blessings
              </p>
              <p className="inv-reveal inv-label mt-1.5 inv-balance">With the blessings of our ancestors and family</p>

              <div className="inv-reveal mt-3">
                <Parents text={weddingData.couple.bride.parents} />
              </div>

              
              <h2 id="invitation-heading" className="inv-names">
                <span className="inv-reveal inv-foil">{weddingData.couple.bride.name}</span>
                <span className="inv-reveal inv-script inv-weds text-3xl sm:text-4xl text-[color:var(--inv-rose)]">weds</span>
                <span className="inv-reveal inv-foil">{weddingData.couple.groom.name}</span>
              </h2>

              <p className="inv-reveal inv-label">{weddingData.couple.groom.relation}</p>
              <div className="inv-reveal mt-1.5">
                <Parents text={weddingData.couple.groom.parents} />
              </div>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-2 text-[color:var(--inv-gold)]" />
              </div>

              

              <div className="inv-reveal mt-3">
                <span className="inv-script text-2xl sm:text-3xl text-[color:var(--inv-gold-deep)]">{weddingData.hashtag}</span>
              </div>
            </div>
          </div>
        </div>

        <Roll ref={bottomRollRef} position="bottom" />
      </div>
    </section>
  );
}   
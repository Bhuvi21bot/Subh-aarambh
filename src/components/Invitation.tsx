// src/components/Invitation.tsx  (single file: component + styles)
// A realistic royal scroll that UNROLLS as you scroll: parchment rollers with gold finials,
// patterned gold border strips, SVG florals and a lotus flourish. Needs ./Florals.tsx.
import React, { forwardRef, useEffect, useMemo, useRef } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { GaneshaOrnament, OrnamentalDivider, MandalaOrnament } from "./Ornaments";
import { FloralCorner, LotusFlourish, ScrollFinial, RollBlossom } from "./Florals";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const OVERLAP = 10; // px the paper tucks under each roller (must match .inv-paperwrap margin)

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
  --h: 58px; position: relative; z-index: 4; height: var(--h); border-radius: 12px / 29px;
  background:
    repeating-linear-gradient(90deg, rgba(150,110,50,.07) 0 2px, transparent 2px 6px),
    linear-gradient(180deg, #8c6a33 0%, #d9bc84 7%, #f4e5c0 20%, #fffaea 38%, #f4e2b4 58%, #dcbd83 78%, #a98446 92%, #7a5a26 100%);
  box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4);
}
@media (min-width: 640px) { .inv-roll { --h: 70px; border-radius: 14px / 35px; } }
.inv-roll--top    { box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4), 0 16px 18px -10px rgba(60,30,5,.55); }
.inv-roll--bottom { box-shadow: inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 6px rgba(80,50,10,.4), 0 -16px 18px -10px rgba(60,30,5,.5); }
.inv-roll-sheen { position: absolute; inset: 7% 4% auto; height: 22%; border-radius: 999px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.7), transparent); filter: blur(1px); pointer-events: none; }
.inv-roll-cap {
  position: absolute; top: 1px; bottom: 1px; width: 26px; border-radius: 50%; z-index: 2;
  background: repeating-radial-gradient(ellipse at 52% 50%, #c79a54 0 1.4px, #f6e6bd 1.4px 3.4px);
  box-shadow: inset 0 0 6px rgba(80,50,10,.5), 0 0 0 1px rgba(120,84,30,.6);
}
.inv-roll-cap--l { left: -9px; } .inv-roll-cap--r { right: -9px; }
.inv-blossom { position: absolute; top: 50%; width: 30px; height: 30px; transform: translateY(-50%); opacity: .9; z-index: 1; }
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
  padding: 84px 44px 180px;
  background:
    radial-gradient(ellipse 60% 30% at 20% 18%, rgba(214,170,90,.22), transparent 70%),
    radial-gradient(ellipse 50% 28% at 82% 70%, rgba(214,170,90,.20), transparent 70%),
    radial-gradient(ellipse at 50% 38%, #fff8e4 0%, #fbecc9 58%, #f2d8a0 100%),
    repeating-linear-gradient(45deg, rgba(255,255,255,.1) 0, rgba(255,255,255,.1) 1px, transparent 1px, transparent 3px);
  box-shadow: inset 0 30px 25px -20px rgba(110,64,8,.65), inset 0 -30px 25px -20px rgba(110,64,8,.65);
}
@media (min-width: 640px) { .inv-paper { padding: 78px 62px 170px; } }
.inv-paper::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .4; mix-blend-mode: multiply;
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

.inv-floral { position: absolute; width: 112px; height: 112px; pointer-events: none; z-index: 1; opacity: .96; }
@media (min-width: 640px) { .inv-floral { width: 168px; height: 168px; } }
.inv-floral--tl { top: 6px; left: 14px; }
.inv-floral--tr { top: 6px; right: 14px; transform: scaleX(-1); }
.inv-floral--bl { bottom: 4px; left: 14px; transform: scaleY(-1); }
.inv-floral--br { bottom: 4px; right: 14px; transform: scale(-1, -1); }
.inv-lotus { position: absolute; left: 50%; bottom: 10px; width: min(76%, 400px); transform: translateX(-50%); pointer-events: none; z-index: 1; }

.inv-halo { position: absolute; left: 50%; top: 30%; transform: translate(-50%, -50%); width: min(110%, 520px); color: var(--inv-gold); opacity: .14; pointer-events: none; }
.inv-content { position: relative; z-index: 2; container-type: inline-size; }

/* ---------------- Typography ---------------- */
.inv-balance { text-wrap: balance; }
.inv-bless { font-size: clamp(1.7rem, 8.6cqw, 2.5rem); white-space: nowrap; }
.inv-shloka {
  font-family: "Noto Serif Devanagari", serif; font-weight: 600; color: var(--inv-terra);
  font-size: clamp(1rem, 4.2vw, 1.3rem); line-height: 1.7; white-space: pre-line; text-wrap: balance;
}
.inv-parents {
  display: flex; flex-direction: column; align-items: center; gap: 0; margin: 0;
  font-family: "Cormorant Garamond", serif; font-weight: 700; color: var(--inv-maroon);
  font-size: clamp(1.2rem, 6.2cqw, 1.7rem); line-height: 1.12; letter-spacing: .01em;
}
.inv-amp { font-family: "Great Vibes", cursive; font-style: normal; font-weight: 400; color: var(--inv-gold-deep); font-size: 1.5em; line-height: 1; margin: 5px 0 -5px; }
.inv-foil {
  display: block; font-family: "Playfair Display", serif; font-weight: 700; text-wrap: balance; overflow-wrap: anywhere;
  font-size: clamp(1.65rem, 10.6cqw, 3.1rem); line-height: 1.14; padding: 2px 0; white-space: nowrap;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: inv-shine 7s ease-in-out infinite; filter: drop-shadow(0 2px 0 rgba(255,253,248,.6));
}
@keyframes inv-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
.inv-label { font-family: "Poppins", sans-serif; font-size: 10.5px; letter-spacing: .3em; text-transform: uppercase; color: var(--inv-gold-deep); font-weight: 500; }

.inv-info { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; text-align: left; }
.inv-info li {
  display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-radius: 14px;
  background: rgba(255,253,248,.72); border: 1px solid rgba(201,144,42,.8); box-shadow: 0 8px 18px -12px rgba(70,20,25,.55);
}
.inv-info-ico { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 999px; color: var(--inv-ivory); background: linear-gradient(135deg, var(--inv-maroon-mid), var(--inv-maroon)); border: 1.5px solid var(--inv-gold); }
.inv-info-val { display: block; font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: 1.3rem; line-height: 1.15; color: var(--inv-maroon); }

.inv-events { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 0; padding: 0; list-style: none; }
.inv-event-chip { display: inline-flex; flex-direction: column; align-items: center; padding: 7px 14px; border-radius: 12px; background: rgba(255,253,248,.75); border: 1px solid rgba(201,144,42,.75); }

.inv-chip {
  display: inline-flex; align-items: center; gap: 8px; padding: 11px 26px; border-radius: 999px;
  color: var(--inv-ivory); background: linear-gradient(135deg, var(--inv-maroon-mid), var(--inv-maroon));
  border: 1.5px solid var(--inv-gold); box-shadow: 0 10px 24px -12px rgba(114,16,34,.6);
  transition: transform 250ms ease, filter 250ms ease;
}
.inv-chip:hover { transform: translateY(-2px); filter: brightness(1.08); }
.inv-chip:focus-visible { outline: 2px solid var(--inv-gold); outline-offset: 4px; }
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

  const target =
    (weddingData as { weddingDate?: string }).weddingDate ?? "2027-02-15T19:00:00+05:30";

  const when = useMemo(() => {
    const d = new Date(target);
    const tz = { timeZone: "Asia/Kolkata" } as const;
    return {
      date: d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", ...tz }),
      time: d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, ...tz }).toUpperCase(),
    };
  }, [target]);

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
      gsap.set(".inv-reveal", { y: 24, opacity: 0 });
      ScrollTrigger.batch(".inv-reveal", {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const events = weddingData.events ?? [];

  return (
    <section
      ref={rootRef}
      id="invitation"
      className="inv-root max-w-2xl mx-auto mt-0 mb-16 sm:mb-24"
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
                <GaneshaOrnament className="w-32 h-32 sm:w-40 sm:h-40 text-[color:var(--inv-maroon)]" />
              </div>

              <p className="inv-reveal inv-shloka mt-3" lang="sa">
                {weddingData.shloka}
              </p>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-4 text-[color:var(--inv-gold)]" />
              </div>

              <p className="inv-reveal inv-script inv-bless text-[color:var(--inv-rose)] leading-none">
                With Divine Blessings
              </p>
              <p className="inv-reveal inv-label mt-3 inv-balance">With the blessings of our ancestors and family</p>

              <div className="inv-reveal mt-4">
                <Parents text={weddingData.couple.groom.parents} />
              </div>

              <p className="inv-reveal inv-disp italic mt-4 max-w-md mx-auto text-lg sm:text-xl text-[color:var(--inv-muted)] leading-snug inv-balance">
                cordially request the honour of your presence at the wedding celebration of our beloved son
              </p>

              <h2 id="invitation-heading" className="py-4 sm:py-5 m-0">
                <span className="inv-reveal inv-foil">{weddingData.couple.groom.name}</span>
                <span className="inv-reveal inv-script block my-0.5 text-4xl sm:text-5xl text-[color:var(--inv-rose)]">weds</span>
                <span className="inv-reveal inv-foil">{weddingData.couple.bride.name}</span>
              </h2>

              <p className="inv-reveal inv-label">Daughter of</p>
              <div className="inv-reveal mt-2">
                <Parents text={weddingData.couple.bride.parents} />
              </div>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-6 text-[color:var(--inv-gold)]" />
              </div>

              <p className="inv-reveal inv-script text-3xl sm:text-4xl text-[color:var(--inv-rose)] leading-none">Join us on</p>
              <ul className="inv-reveal inv-info mt-5">
                <li>
                  <span className="inv-info-ico"><Calendar className="w-5 h-5" aria-hidden="true" /></span>
                  <span><span className="inv-label">Date</span><span className="inv-info-val">{when.date}</span></span>
                </li>
                <li>
                  <span className="inv-info-ico"><Clock className="w-5 h-5" aria-hidden="true" /></span>
                  <span><span className="inv-label">Time</span><span className="inv-info-val">{when.time} onwards</span></span>
                </li>
                <li>
                  <span className="inv-info-ico"><MapPin className="w-5 h-5" aria-hidden="true" /></span>
                  <span><span className="inv-label">Venue</span><span className="inv-info-val">{weddingData.venue}</span></span>
                </li>
              </ul>



              <p className="inv-reveal inv-disp italic mt-7 max-w-sm mx-auto text-lg sm:text-xl text-[color:var(--inv-muted)] leading-snug inv-balance">
                Your presence and blessings will make our celebration complete.
              </p>


              <div className="inv-reveal mt-7">
                <span className="inv-script text-3xl text-[color:var(--inv-gold-deep)]">{weddingData.hashtag}</span>
              </div>
            </div>
          </div>
        </div>

        <Roll ref={bottomRollRef} position="bottom" />
      </div>
    </section>
  );
}

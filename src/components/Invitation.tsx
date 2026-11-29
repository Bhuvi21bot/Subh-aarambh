// src/components/Invitation.tsx  (single file: component + styles)
// A royal scroll that UNROLLS as you scroll: the paper reveals top-to-bottom while the
// bottom roller travels down, then the content fades in line by line.
import React, { useEffect, useMemo, useRef } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { GaneshaOrnament, CornerOrnament, OrnamentalDivider, MandalaOrnament } from "./Ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const INV_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@500;600&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.inv-root {
  --inv-ivory: #fffdf8; --inv-parch: #fbf1dc; --inv-champagne: #f3e2c3;
  --inv-maroon: #6b1f33; --inv-maroon-mid: #8b3a4b; --inv-rose: #a63f5a;
  --inv-gold: #c9a24a; --inv-gold-deep: #8a6508; --inv-text: #3a2623; --inv-muted: #7a625a;
  position: relative;
}
.inv-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.inv-deva   { font-family: "Noto Serif Devanagari", serif; font-weight: 600; }
.inv-disp   { font-family: "Cormorant Garamond", serif; }
.inv-body   { font-family: "Poppins", sans-serif; }

/* Whole scroll casts one soft shadow (outside the clipped paper) */
.inv-wrap { position: relative; filter: drop-shadow(0 26px 26px rgba(50,20,15,.28)); }

/* Rollers — realistic 3D antique-gold & turned-wood cylindrical scroll rods */
.inv-roll {
  position: relative; z-index: 4; height: 38px; border-radius: 19px;
  background:
    linear-gradient(180deg, rgba(255,255,255,.72) 0%, rgba(255,255,255,0) 32%),
    linear-gradient(180deg, #fff7df 0%, #ebd197 26%, #c9a24a 58%, #825b0a 86%, #543703 100%);
  box-shadow:
    inset 0 2px 3px rgba(255,255,255,.65),
    inset 0 -4px 8px rgba(60,32,4,.55),
    0 12px 22px -10px rgba(55,15,20,.6);
}
.inv-roll::before, .inv-roll::after {
  content: ""; position: absolute; top: -7px; width: 30px; height: 52px; border-radius: 14px;
  background:
    radial-gradient(circle at 32% 28%, #fff3cf 0%, #d4af53 38%, #825b0a 75%, #4a2f02 100%);
  border: 1px solid rgba(255,240,195,.5);
  box-shadow: inset 0 -3px 6px rgba(40,20,0,.5), 0 6px 12px -4px rgba(0,0,0,.55);
}
.inv-roll::before { left: -16px; }
.inv-roll::after  { right: -16px; }
.inv-roll-band {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: .55;
  background: repeating-linear-gradient(90deg, transparent 0 20px, rgba(110,75,5,.28) 20px 21px, rgba(255,248,220,.35) 21px 22px);
}

/* Paper */
.inv-paperwrap { position: relative; margin: -6px 18px; z-index: 1; }
.inv-paper {
  position: relative; will-change: clip-path;
  padding: 44px 22px 48px;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(255,253,248,.95), rgba(255,253,248,0) 60%),
    linear-gradient(180deg, #fffaf0 0%, var(--inv-parch) 100%);
  border-left: 1.5px solid var(--inv-gold); border-right: 1.5px solid var(--inv-gold);
  box-shadow: inset 0 18px 16px -16px rgba(120,70,10,.5), inset 0 -18px 16px -16px rgba(120,70,10,.5);
  outline: 1px solid rgba(201,162,74,.6); outline-offset: -10px;
}
@media (min-width: 640px) { .inv-paper { padding: 56px 56px 60px; } }
.inv-paper::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .35; mix-blend-mode: multiply;
  background-image: radial-gradient(rgba(138,101,8,.16) 1px, transparent 1px); background-size: 16px 16px;
}
.inv-halo { position: absolute; left: 50%; top: 2%; transform: translateX(-50%); width: min(120%, 620px); color: var(--inv-gold); opacity: .2; pointer-events: none; }

.inv-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: inv-shine 7s ease-in-out infinite; filter: drop-shadow(0 2px 0 rgba(255,253,248,.6));
}
@keyframes inv-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

.inv-info { display: grid; grid-template-columns: 1fr; gap: 10px; }
@media (min-width: 640px) { .inv-info { grid-template-columns: repeat(3, 1fr); } }
.inv-info-card {
  display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 10px;
  background: rgba(255,253,248,.85); border: 1px solid var(--inv-gold); border-radius: 14px;
  box-shadow: 0 8px 18px -10px rgba(70,20,25,.55);
}
.inv-events { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.inv-event-chip {
  display: inline-flex; flex-direction: column; align-items: center; padding: 8px 14px; border-radius: 12px;
  background: rgba(255,253,248,.8); border: 1px solid rgba(201,162,74,.7);
}
.inv-chip {
  display: inline-flex; align-items: center; gap: 8px; padding: 10px 24px; border-radius: 999px;
  color: var(--inv-ivory); background: linear-gradient(135deg, var(--inv-maroon-mid), var(--inv-maroon));
  border: 1.5px solid var(--inv-gold); box-shadow: 0 10px 24px -12px rgba(114,16,34,.6);
  transition: transform 250ms ease, filter 250ms ease;
}
.inv-chip:hover { transform: translateY(-2px); filter: brightness(1.08); }
.inv-chip:focus-visible { outline: 2px solid var(--inv-gold); outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .inv-foil { animation: none; } }
`;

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
      date: d.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        ...tz,
      }),
      time: d
        .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, ...tz })
        .toUpperCase(),
    };
  }, [target]);

  useEffect(() => {
    if (reducedMotion || !rootRef.current || !paperRef.current || !bottomRollRef.current) return;
    const paper = paperRef.current;
    const roll = bottomRollRef.current;

    const ctx = gsap.context(() => {
      /* 1) Unroll: paper reveals downward, bottom roller travels with the edge */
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
        .fromTo(
          paper,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
          0,
        )
        .fromTo(roll, { y: () => -(paper.offsetHeight - 12) }, { y: 0, ease: "none" }, 0);

      /* 2) Emblem entrance */
      gsap.fromTo(
        ".inv-emblem",
        { scale: 0.75, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: wrapRef.current, start: "top 60%", once: true },
        },
      );

      /* 3) Line-by-line reveal */
      gsap.set(".inv-reveal", { y: 24, opacity: 0 });
      ScrollTrigger.batch(".inv-reveal", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            overwrite: true,
          }),
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const events = weddingData.events ?? [];

  return (
    <section
      ref={rootRef}
      id="invitation"
      className="inv-root max-w-3xl mx-auto my-16 sm:my-24 px-5"
      aria-labelledby="invitation-heading"
    >
      <style>{INV_CSS}</style>

      <div ref={wrapRef} className="inv-wrap">
        {/* Top roller */}
        <div className="inv-roll" aria-hidden="true">
          <span className="inv-roll-band" />
        </div>

        <div className="inv-paperwrap">
          <div ref={paperRef} className="inv-paper text-center">
            {/* Watercolor floral corners — oriented to hug each corner */}
            <img
              src="/images/floral-corner.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-0 left-0 w-24 sm:w-36 opacity-85 -scale-y-100"
            />
            <img
              src="/images/floral-corner.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-0 right-0 w-24 sm:w-36 opacity-85 -scale-x-100 -scale-y-100"
            />
            <img
              src="/images/floral-corner.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-0 left-0 w-24 sm:w-36 opacity-85"
            />
            <img
              src="/images/floral-corner.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-0 right-0 w-24 sm:w-36 opacity-85 -scale-x-100"
            />
            <MandalaOrnament className="inv-halo" />

            <div className="relative">
              {/* Top floral garland swag */}
              <img
                src="/images/floral-garland.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none mx-auto -mt-4 mb-2 w-56 sm:w-80 opacity-95 drop-shadow-sm"
              />
              <div className="inv-emblem flex justify-center will-change-transform">
                <GaneshaOrnament className="w-20 h-20 sm:w-24 sm:h-24 text-[color:var(--inv-gold-deep)]" />
              </div>

              <p className="inv-reveal inv-deva mt-2 text-xl sm:text-2xl text-[color:var(--inv-maroon)]">
                ॥ श्री गणेशाय नमः ॥
              </p>
              <p
                className="inv-reveal inv-deva mt-3 text-base sm:text-lg text-[color:var(--inv-maroon)] leading-relaxed whitespace-pre-line tracking-wide"
                lang="sa"
              >
                {weddingData.shloka}
              </p>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-4 text-[color:var(--inv-gold)]" />
              </div>

              <p className="inv-reveal inv-script text-3xl sm:text-4xl text-[color:var(--inv-rose)] leading-none">
                With Divine Blessings
              </p>
              <p className="inv-reveal inv-body mt-3 text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[color:var(--inv-gold-deep)] font-medium">
                With the blessings of our ancestors and family
              </p>
              <p className="inv-reveal inv-disp mt-3 text-xl sm:text-2xl font-semibold text-[color:var(--inv-text)]">
                {weddingData.couple.groom.parents}
              </p>
              <p className="inv-reveal inv-disp italic mt-3 max-w-lg mx-auto text-lg sm:text-xl text-[color:var(--inv-muted)] leading-relaxed">
                cordially request the honour of your presence at the wedding celebration of our
                beloved son
              </p>

              <div className="py-4 sm:py-6">
                <h2
                  id="invitation-heading"
                  className="inv-reveal inv-foil text-4xl sm:text-6xl py-1"
                >
                  {weddingData.couple.groom.name}
                </h2>
                <span className="inv-reveal inv-script block my-1 text-4xl sm:text-5xl text-[color:var(--inv-rose)]">
                  weds
                </span>
                <h2 className="inv-reveal inv-foil text-4xl sm:text-6xl py-1">
                  {weddingData.couple.bride.name}
                </h2>
              </div>

              <p className="inv-reveal inv-body text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[color:var(--inv-gold-deep)] font-medium">
                Daughter of
              </p>
              <p className="inv-reveal inv-disp mt-2 text-xl sm:text-2xl font-semibold text-[color:var(--inv-text)]">
                {weddingData.couple.bride.parents}
              </p>

              <div className="inv-reveal">
                <OrnamentalDivider className="mx-auto my-6 text-[color:var(--inv-gold)]" />
              </div>

              <p className="inv-reveal inv-script text-3xl sm:text-4xl text-[color:var(--inv-rose)] leading-none">
                Join us on
              </p>
              <div className="inv-reveal inv-info mt-5 text-[color:var(--inv-maroon)]">
                <div className="inv-info-card">
                  <Calendar
                    className="w-5 h-5 text-[color:var(--inv-gold-deep)]"
                    aria-hidden="true"
                  />
                  <span className="inv-body text-[10px] uppercase tracking-[0.25em] text-[color:var(--inv-gold-deep)]">
                    Date
                  </span>
                  <span className="inv-disp text-lg font-semibold leading-snug">{when.date}</span>
                </div>
                <div className="inv-info-card">
                  <Clock className="w-5 h-5 text-[color:var(--inv-gold-deep)]" aria-hidden="true" />
                  <span className="inv-body text-[10px] uppercase tracking-[0.25em] text-[color:var(--inv-gold-deep)]">
                    Time
                  </span>
                  <span className="inv-disp text-lg font-semibold leading-snug">
                    {when.time} onwards
                  </span>
                </div>
                <div className="inv-info-card">
                  <MapPin
                    className="w-5 h-5 text-[color:var(--inv-gold-deep)]"
                    aria-hidden="true"
                  />
                  <span className="inv-body text-[10px] uppercase tracking-[0.25em] text-[color:var(--inv-gold-deep)]">
                    Venue
                  </span>
                  <span className="inv-disp text-lg font-semibold leading-snug">
                    {weddingData.venue}
                  </span>
                </div>
              </div>

              {events.length > 0 && (
                <>
                  <p className="inv-reveal inv-body mt-8 text-[11px] uppercase tracking-[0.3em] text-[color:var(--inv-gold-deep)] font-medium">
                    Celebrations at a glance
                  </p>
                  <ul className="inv-reveal inv-events mt-3 list-none p-0">
                    {events.map((e) => (
                      <li key={e.name} className="inv-event-chip">
                        <span className="inv-disp text-lg font-semibold text-[color:var(--inv-maroon)] leading-tight">
                          {e.name}
                        </span>
                        <span className="inv-body text-[10px] tracking-[0.15em] text-[color:var(--inv-muted)]">
                          {e.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <p className="inv-reveal inv-disp italic mt-7 max-w-md mx-auto text-lg sm:text-xl text-[color:var(--inv-muted)] leading-relaxed">
                Your presence and blessings will make our celebration complete.
              </p>
              <div className="inv-reveal mt-6">
                <a
                  href="#rsvp"
                  className="inv-chip inv-body text-xs sm:text-sm uppercase tracking-[0.2em]"
                >
                  Kindly RSVP
                </a>
              </div>

              <div className="inv-reveal mt-8 pt-5 border-t border-[color:var(--inv-gold)]/40">
                <span className="inv-script text-3xl text-[color:var(--inv-gold-deep)]">
                  {weddingData.hashtag}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom roller: rides the unrolling edge */}
        <div ref={bottomRollRef} className="inv-roll" aria-hidden="true">
          <span className="inv-roll-band" />
        </div>
      </div>
    </section>
  );
}

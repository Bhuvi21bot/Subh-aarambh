// src/components/HeroCover.tsx  (single file: component + styles)
import React, { useEffect, useMemo, useRef } from "react";
import { Calendar, ChevronDown, MapPin, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useCountdown } from "@/hooks/useCountdown";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/* Styles (embedded so no separate CSS file / alias is needed)         */
/* ------------------------------------------------------------------ */
const HERO_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@500;600&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.hero-root {
  --hero-ivory: #fffdf8;
  --hero-maroon: #6b1f33;
  --hero-maroon-mid: #8b3a4b;
  --hero-rose: #a63f5a;
  --hero-gold: #c9a24a;
  --hero-gold-deep: #8a6508;
  --hero-text: #3a2623;
}

.hero-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.hero-deva   { font-family: "Noto Serif Devanagari", serif; font-weight: 600; }
.hero-root .font-ceremony { font-family: "Playfair Display", "Cormorant Garamond", serif; }
.hero-root .font-display  { font-family: "Cormorant Garamond", serif; }
.hero-root .font-body     { font-family: "Poppins", sans-serif; }

.hero-bg { background: var(--hero-ivory); }
.hero-wash {
  background:
    radial-gradient(ellipse 70% 45% at 50% 38%, rgba(255,253,248,.92) 0%, rgba(255,253,248,0) 70%),
    linear-gradient(180deg,
      rgba(255,244,228,.92) 0%,
      rgba(248,227,224,.78) 38%,
      rgba(243,226,195,.65) 68%,
      rgba(107,31,51,.55) 100%);
}
.hero-grain {
  opacity: .35;
  background-image: radial-gradient(rgba(138,101,8,.18) 1px, transparent 1px);
  background-size: 18px 18px;
  mix-blend-mode: multiply;
}

.hero-mandala { animation: hero-spin 140s linear infinite; }
@keyframes hero-spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to   { transform: translate(-50%, -50%) rotate(360deg); }
}

.hero-arch {
  border-radius: 999px 999px 28px 28px / 220px 220px 28px 28px;
  background: linear-gradient(180deg, rgba(255,253,248,.88), rgba(255,247,238,.78));
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  border: 1.5px solid var(--hero-gold);
  box-shadow:
    0 0 0 6px rgba(255,253,248,.55),
    0 0 0 7.5px rgba(201,162,74,.7),
    0 26px 50px -24px rgba(50,20,15,.55),
    0 3px 8px rgba(50,20,15,.12);
}
@media (max-width: 640px) {
  .hero-arch { border-radius: 160px 160px 24px 24px / 130px 130px 24px 24px; }
}

.hero-foil {
  background-image: linear-gradient(100deg,
    #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%;
  -webkit-background-clip: text;
          background-clip: text;
  -webkit-text-fill-color: transparent;
          color: transparent;
  animation: hero-shine 7s ease-in-out infinite;
  letter-spacing: .01em;
  filter: drop-shadow(0 2px 0 rgba(255,253,248,.6));
}
@keyframes hero-shine {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

.hero-date-badge {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  width: 78px; height: 92px;
  border-radius: 40px 40px 12px 12px;
  color: var(--hero-ivory);
  background: linear-gradient(160deg, var(--hero-maroon-mid), var(--hero-maroon));
  border: 1.5px solid var(--hero-gold);
  box-shadow: 0 10px 24px -12px rgba(114,16,34,.6);
}
@media (min-width: 640px) { .hero-date-badge { width: 92px; height: 108px; } }

.hero-count-box {
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  min-width: 58px; padding: 10px 6px;
  border-radius: 12px;
  color: var(--hero-maroon);
  background: rgba(255,253,248,.85);
  border: 1px solid var(--hero-gold);
  box-shadow: 0 8px 18px -10px rgba(70,20,25,.55);
}
@media (min-width: 640px) { .hero-count-box { min-width: 72px; padding: 12px 8px; } }

.hero-cta {
  color: var(--hero-ivory);
  background: linear-gradient(135deg, var(--hero-maroon-mid), var(--hero-maroon));
  border: 1.5px solid var(--hero-gold);
  box-shadow: 0 10px 24px -12px rgba(114,16,34,.6);
  transition: transform 250ms ease, box-shadow 250ms ease, filter 250ms ease;
  animation: hero-glow 2.8s ease-in-out infinite;
}
.hero-cta:hover  { transform: translateY(-2px); filter: brightness(1.08); }
.hero-cta:active { transform: translateY(0); }
@keyframes hero-glow {
  0%, 100% { box-shadow: 0 10px 24px -12px rgba(114,16,34,.6), 0 0 0 0 rgba(201,162,74,.45); }
  50%      { box-shadow: 0 10px 24px -12px rgba(114,16,34,.6), 0 0 0 10px rgba(201,162,74,0); }
}

.hero-bob { animation: hero-bob 1.6s ease-in-out infinite; }
@keyframes hero-bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(5px); }
}

.hero-petal {
  position: absolute; top: -40px;
  border-radius: 150% 0 150% 0;
  opacity: 0;
  animation-name: hero-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
.hero-petal--rose     { background: linear-gradient(135deg, #f4b6c0, #c94f6d); }
.hero-petal--marigold { background: linear-gradient(135deg, #ffd27a, #e8920c); }
@keyframes hero-fall {
  0%   { transform: translate3d(0,-10vh,0) rotate(0deg); opacity: 0; }
  10%  { opacity: .9; }
  50%  { transform: translate3d(40px,55vh,0) rotate(260deg); }
  100% { transform: translate3d(-20px,110vh,0) rotate(540deg); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-mandala, .hero-foil, .hero-cta, .hero-bob { animation: none !important; }
  .hero-mandala { transform: translate(-50%, -50%); }
  .hero-petal { display: none; }
}
`;

/* ------------------------------------------------------------------ */
/* Inline SVG ornaments                                                */
/* ------------------------------------------------------------------ */

function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="200" cy="200" r="190" strokeWidth="0.8" strokeDasharray="2 6" />
      <circle cx="200" cy="200" r="160" strokeWidth="0.8" />
      <circle cx="200" cy="200" r="110" strokeWidth="0.8" strokeDasharray="1 5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
          <ellipse cx="200" cy="62" rx="13" ry="40" strokeWidth="1" />
          <ellipse cx="200" cy="108" rx="6" ry="18" strokeWidth="0.8" />
          <circle cx="200" cy="18" r="3" fill="currentColor" stroke="none" />
        </g>
      ))}
    </svg>
  );
}

function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M4 116 V40 Q4 4 40 4 H116" />
      <path d="M14 116 V46 Q14 14 46 14 H116" strokeOpacity="0.5" />
      <circle cx="40" cy="40" r="5" fill="currentColor" stroke="none" />
      <path d="M40 40 Q60 24 78 40 Q60 56 40 40Z" strokeWidth="1" />
      <path d="M40 40 Q24 60 40 78 Q56 60 40 40Z" strokeWidth="1" />
    </svg>
  );
}

function DiyaDivider() {
  return (
    <div
      className="flex items-center justify-center gap-3 text-[color:var(--hero-gold)]"
      aria-hidden="true"
    >
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-current" />
      <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
        <path d="M14 2c2 3 3 5 0 8-3-3-2-5 0-8Z" />
        <path d="M3 15h22c0 5-5 9-11 9S3 20 3 15Z" opacity=".9" />
      </svg>
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-current" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

interface HeroCoverProps {
  onTapMagic?: () => void;
}

export function HeroCover({ onTapMagic }: HeroCoverProps) {
  const rootRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const target =
    (weddingData as { weddingDate?: string }).weddingDate ?? "2027-02-15T19:00:00+05:30";
  const countdown = useCountdown(target);

  const dateParts = useMemo(() => {
    const d = new Date(target);
    const tz = { timeZone: "Asia/Kolkata" } as const;
    return {
      weekday: d.toLocaleDateString("en-IN", { weekday: "long", ...tz }),
      day: d.toLocaleDateString("en-IN", { day: "2-digit", ...tz }),
      month: d.toLocaleDateString("en-IN", { month: "short", ...tz }).toUpperCase(),
      year: d.toLocaleDateString("en-IN", { year: "numeric", ...tz }),
      time: d
        .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, ...tz })
        .toUpperCase(),
    };
  }, [target]);

  const petalCount = typeof window !== "undefined" && window.innerWidth < 768 ? 8 : 16;
  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }).map(() => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 14,
        duration: 9 + Math.random() * 9,
        delay: -Math.random() * 14,
        hue: Math.random() > 0.5 ? "rose" : "marigold",
      })),
    [petalCount],
  );

  /* Pause video when off-screen */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !reducedMotion) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.1 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reducedMotion]);

  /* Entrance + scroll animation */
  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" }, delay: 0.1 })
        .from(".hero-arch", { opacity: 0, scale: 0.94, duration: 1.2 }, 0)
        .from(".hero-corner", { opacity: 0, scale: 0.8, duration: 1, stagger: 0.1 }, 0.2)
        .from(".hero-rise", { opacity: 0, y: 28, duration: 1, stagger: 0.12 }, 0.4)
        .from(".hero-name", { opacity: 0, y: 40, duration: 1.2, stagger: 0.2 }, 0.6);

      gsap.to(cardRef.current, {
        scale: 0.96,
        opacity: 0.1,
        y: 80,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const pad = (n: number) => String(n).padStart(2, "0");
  const units = [
    { label: "Days", value: countdown.days },
    { label: "Hours", value: countdown.hours },
    { label: "Mins", value: countdown.minutes },
    { label: "Secs", value: countdown.seconds },
  ];

  return (
    <header
      ref={rootRef}
      className="hero-root relative w-full min-h-[100svh] flex flex-col items-center justify-between text-center overflow-hidden px-4 py-6 sm:py-8 select-none"
    >
      <style>{HERO_CSS}</style>

      {/* ===== Background ===== */}
      <div ref={bgRef} className="hero-bg absolute inset-0 -z-10 will-change-transform">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={weddingData.coverImage}
          className="w-full h-full object-cover object-center opacity-50 scale-105"
        >
          <source src="/video/cover.mp4" type="video/mp4" />
        </video>
        <div className="hero-wash absolute inset-0" />
        <div className="hero-grain absolute inset-0" />
      </div>

      <Mandala className="hero-mandala pointer-events-none absolute left-1/2 top-1/2 -z-[5] w-[min(135vw,980px)] -translate-x-1/2 -translate-y-1/2 text-[color:var(--hero-gold)] opacity-[0.22]" />

      {!reducedMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {petals.map((p, i) => (
            <span
              key={i}
              className={`hero-petal hero-petal--${p.hue}`}
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size * 1.3,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      <CornerFlourish className="hero-corner absolute left-3 top-3 w-16 sm:w-28 text-[color:var(--hero-gold)]" />
      <CornerFlourish className="hero-corner absolute right-3 top-3 w-16 sm:w-28 -scale-x-100 text-[color:var(--hero-gold)]" />
      <CornerFlourish className="hero-corner absolute left-3 bottom-3 w-16 sm:w-28 -scale-y-100 text-[color:var(--hero-gold)]" />
      <CornerFlourish className="hero-corner absolute right-3 bottom-3 w-16 sm:w-28 scale-[-1] text-[color:var(--hero-gold)]" />

      {/* ===== Top: blessing ===== */}
      <div className="hero-rise relative z-10 pt-6 sm:pt-8 flex flex-col items-center gap-1">
        <p className="hero-deva text-lg sm:text-2xl text-[color:var(--hero-maroon)]">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <p className="font-body text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[color:var(--hero-gold-deep)] font-medium">
          With the blessings of the Almighty
        </p>
      </div>

      {/* ===== Centre: arch card ===== */}
      <div ref={cardRef} className="relative z-10 w-full max-w-2xl will-change-transform">
        <div className="hero-arch relative mx-auto px-5 sm:px-12 pt-12 sm:pt-16 pb-8 sm:pb-10">
          <p className="hero-rise hero-script text-3xl sm:text-5xl text-[color:var(--hero-rose)] leading-none">
            The Wedding Invitation Of
          </p>

          <h1 className="mt-4 sm:mt-6 flex flex-col items-center leading-[1.05]">
            <span className="hero-name hero-foil font-ceremony text-5xl sm:text-7xl md:text-8xl font-bold py-1">
              {weddingData.couple.groom.name}
            </span>
            <span className="hero-name hero-script text-4xl sm:text-6xl text-[color:var(--hero-rose)] my-1 sm:my-2">
              &amp;
            </span>
            <span className="hero-name hero-foil font-ceremony text-5xl sm:text-7xl md:text-8xl font-bold py-1">
              {weddingData.couple.bride.name}
            </span>
          </h1>

          <div className="hero-rise mt-5 sm:mt-6">
            <DiyaDivider />
          </div>

          <p className="hero-rise font-display mt-4 italic text-lg sm:text-2xl text-[color:var(--hero-maroon)]">
            Together with their families, joyfully invite you to celebrate their union
          </p>

          {/* Date block */}
          <div className="hero-rise mt-6 flex items-center justify-center gap-4 sm:gap-6">
            <div className="text-right">
              <p className="font-body text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[color:var(--hero-gold-deep)]">
                {dateParts.weekday}
              </p>
              <p className="font-body text-[11px] sm:text-xs tracking-[0.2em] text-[color:var(--hero-maroon)]">
                {dateParts.time}
              </p>
            </div>
            <div className="hero-date-badge">
              <span className="font-display text-4xl sm:text-5xl font-semibold leading-none">
                {dateParts.day}
              </span>
              <span className="font-body text-[10px] sm:text-xs tracking-[0.3em] mt-1">
                {dateParts.month}
              </span>
            </div>
            <div className="text-left">
              <p className="font-display text-3xl sm:text-4xl text-[color:var(--hero-maroon)] leading-none">
                {dateParts.year}
              </p>
              <p className="font-body mt-1 inline-flex items-center gap-1 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[color:var(--hero-gold-deep)]">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Save the date
              </p>
            </div>
          </div>

          {/* Venue */}
          <p className="hero-rise font-body mt-5 inline-flex items-center justify-center gap-1.5 text-sm sm:text-base text-[color:var(--hero-text)]">
            <MapPin className="w-4 h-4 text-[color:var(--hero-rose)]" aria-hidden="true" />
            {weddingData.venue}
          </p>

          {/* Countdown */}
          <div className="hero-rise mt-6">
            {countdown.done ? (
              <p className="hero-script text-4xl text-[color:var(--hero-rose)]">
                Today is the day!
              </p>
            ) : (
              <>
                <p className="sr-only">
                  {countdown.days} days, {countdown.hours} hours and {countdown.minutes} minutes
                  until the wedding.
                </p>
                <div
                  className="flex items-stretch justify-center gap-2 sm:gap-3"
                  aria-hidden="true"
                >
                  {units.map((u) => (
                    <div key={u.label} className="hero-count-box">
                      <span className="font-display text-2xl sm:text-3xl font-semibold leading-none">
                        {pad(u.value)}
                      </span>
                      <span className="font-body mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.25em] opacity-80">
                        {u.label}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <p className="hero-rise hero-script mt-5 text-2xl sm:text-3xl text-[color:var(--hero-gold-deep)]">
            #ForeverTogether
          </p>
        </div>
      </div>

      {/* ===== Bottom: CTA + scroll ===== */}
      <div className="hero-rise relative z-10 pb-4 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onTapMagic}
          className="hero-cta font-body inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm tracking-[0.2em] uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--hero-gold)]"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>Tap to feel the magic</span>
        </button>

        <a
          href="#invitation"
          className="flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.35em] text-[color:var(--hero-maroon)] hover:text-[color:var(--hero-gold-deep)] transition-colors"
          aria-label="Scroll to invitation letter"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 hero-bob" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

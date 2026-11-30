// src/components/SaveTheDate.tsx  (single file: component + styles)
// Rewritten clean: your pasted file had duplicated lines and unclosed tags.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { useCountdown } from "@/hooks/useCountdown";
import { IrregularDivider } from "./IrregularDivider";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ConfettiPoppers } from "./ConfettiPoppers";
import { WaxSealOrnament } from "./Ornaments";
type CornerOrnamentProps = {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
};

function CornerOrnament({ position, className = "" }: CornerOrnamentProps) {
  const rotations = {
    "top-left": 0,
    "top-right": 90,
    "bottom-right": 180,
    "bottom-left": 270,
  };

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotations[position]}deg)` }}
      aria-hidden="true"
    >
      <path
        d="M5 95 C5 45 15 15 95 5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M5 70 C25 70 30 50 30 30 C50 30 70 25 70 5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5 50 C25 45 45 25 50 5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="30" cy="30" r="3" fill="currentColor" />
      <circle cx="50" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

const THRESHOLD = 120; // px of pull needed to reveal
const RESIST = 0.6; // rubber-band feel

/* Deterministic torn-paper edge for the maroon band */
function tornPolygon(points = 46) {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= points; i++) {
    const x = ((i / points) * 100).toFixed(2);
    const t = 4 + Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1) * 12;
    const b = 4 + Math.abs((Math.sin(i * 78.233 + 3) * 43758.5453) % 1) * 12;
    top.push(`${x}% ${t.toFixed(1)}px`);
    bottom.push(`${(100 - Number(x)).toFixed(2)}% calc(100% - ${b.toFixed(1)}px)`);
  }
  return `polygon(${top.join(",")},${bottom.join(",")})`;
}
const TORN = tornPolygon();

const STD_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

  .std-root { --std-ivory: #fffdf8; --std-parch: #fbf1dc; --std-maroon: #6b1f33; --std-maroon-mid: #8b3a4b;
    --std-gold: #c9a24a; --std-gold-light: #f0d58a; --std-gold-deep: #8a6508; --std-rose: #a63f5a; --std-text: #3a2623; --std-muted: #7a625a; }
  .std-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
  .std-disp   { font-family: "Cormorant Garamond", serif; }
  .std-body   { font-family: "Poppins", sans-serif; }

  .std-band {
    position: relative; padding: 88px 16px 100px; color: var(--std-ivory);
    background-color: #6b1f33;
    background-image:
      linear-gradient(180deg, rgba(74, 20, 34, 0.35) 0%, rgba(107, 31, 51, 0.25) 50%, rgba(74, 20, 34, 0.45) 100%),
      url('/images/velvet-maroon-texture.jpg');
    background-size: auto;
    background-repeat: repeat;
    background-position: top left;
    filter: drop-shadow(0 6px 12px rgba(50, 15, 20, 0.28));
  }
  .std-gold-text {
    font-family: "Playfair Display", serif; font-weight: 700;
    background-image: linear-gradient(100deg, #f6e6b8 0%, #e0b84f 30%, #fff3d0 50%, #e0b84f 70%, #f6e6b8 100%);
    background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent; color: transparent; animation: std-shine 6s ease-in-out infinite;
  }
  @keyframes std-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

  .std-card {
    position: relative; overflow: hidden; min-height: 360px; max-width: 640px; margin: 0 auto; padding: 28px 18px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--std-text);
    background: radial-gradient(ellipse at 50% 0%, #fffdf8, #fbf1dc);
    border: 1.5px solid var(--std-gold-light); border-radius: 22px;
    box-shadow: 0 0 0 6px rgba(255,253,248,.15), 0 0 0 7.5px rgba(240,213,138,.55), 0 30px 50px -20px rgba(0,0,0,.6);
  }
  .std-card::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .3; mix-blend-mode: multiply;
    background-image: radial-gradient(rgba(138,101,8,.16) 1px, transparent 1px); background-size: 16px 16px;
  }

  /* Ribbon + seal */
  .std-pull { position: relative; display: flex; flex-direction: column; align-items: center; will-change: transform; }
  .std-ribbon {
    position: relative; width: 8px; height: 70px; border-radius: 4px;
    background: linear-gradient(180deg, #f0d58a, #c9a24a 55%, #8b3a4b);
    box-shadow: 0 2px 4px rgba(0,0,0,.25);
  }
  .std-ribbon::before { content: ""; position: absolute; left: 0; right: 0; bottom: 100%; height: 400px; background: linear-gradient(180deg, #c9a24a, #f0d58a); }
  .std-seal {
    margin-top: -6px; padding: 4px; border-radius: 999px; background: none; border: 0; cursor: grab; touch-action: none;
    transition: transform 300ms ease; animation: std-sway 3.6s ease-in-out infinite; transform-origin: top center;
  }
  .std-seal:active { cursor: grabbing; animation: none; }
  .std-seal:hover { transform: scale(1.04); }
  .std-seal:focus-visible { outline: 2px solid var(--std-maroon-mid); outline-offset: 4px; }
  @keyframes std-sway { 0%,100% { transform: rotate(-1.6deg); } 50% { transform: rotate(1.6deg); } }
  .std-hint { margin-top: 14px; animation: std-nudge 1.8s ease-in-out infinite; }
  @keyframes std-nudge { 0%,100% { transform: translateY(0); opacity: .75; } 50% { transform: translateY(6px); opacity: 1; } }

  /* Reveal */
  .std-unfold { animation: std-unfold 900ms cubic-bezier(.22,1,.36,1) both; transform-origin: top center; }
  @keyframes std-unfold { from { opacity: 0; clip-path: inset(0 0 100% 0); transform: translateY(-14px); } to { opacity: 1; clip-path: inset(0 0 0 0); transform: none; } }
  .std-burst { position: absolute; top: 28px; left: 50%; width: 0; height: 0; pointer-events: none; }
  .std-burst i { position: absolute; width: 7px; height: 7px; border-radius: 999px; background: #e0b84f; animation: std-spark 1.1s ease-out both; }
  @keyframes std-spark { from { transform: translate(0,0) scale(1); opacity: 1; } to { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0; } }

  .std-count { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; max-width: 440px; }
  @media (min-width: 640px) { .std-count { gap: 14px; } }
  .std-box {
    display: flex; flex-direction: column; align-items: center; padding: 12px 4px; border-radius: 14px; overflow: hidden;
    color: var(--std-ivory); background: linear-gradient(160deg, var(--std-maroon-mid), var(--std-maroon));
    border: 1.5px solid var(--std-gold); box-shadow: 0 10px 22px -12px rgba(114,16,34,.7);
  }
  .std-num { display: block; font-variant-numeric: tabular-nums; animation: std-tick 400ms ease both; }
  @keyframes std-tick { from { transform: translateY(-40%); opacity: 0; } to { transform: none; opacity: 1; } }

  .std-btn {
    display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; border-radius: 999px; font-size: 12px; letter-spacing: .08em;
    transition: transform 250ms ease, filter 250ms ease;
  }
  .std-btn:hover { transform: translateY(-2px); filter: brightness(1.06); }
  .std-btn:focus-visible { outline: 2px solid var(--std-gold); outline-offset: 3px; }
  .std-btn--solid { color: var(--std-ivory); background: linear-gradient(135deg, var(--std-maroon-mid), var(--std-maroon)); border: 1.5px solid var(--std-gold); }
  .std-btn--ghost { color: var(--std-maroon); background: rgba(255,253,248,.8); border: 1.5px solid var(--std-gold); }

  @media (prefers-reduced-motion: reduce) {
    .std-seal, .std-hint, .std-gold-text, .std-unfold, .std-num, .std-burst i { animation: none !important; }
  }
  `;

const BURST = Array.from({ length: 12 }).map((_, i) => {
  const a = (i / 12) * Math.PI * 2;
  return {
    dx: `${Math.cos(a) * 90}px`,
    dy: `${Math.sin(a) * 70 + 30}px`,
    delay: `${(i % 4) * 40}ms`,
  };
});

export function SaveTheDate() {
  const [revealed, setRevealed] = useState(false);
  const target = weddingData.weddingDate;
  const countdown = useCountdown(target);
  const pullRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  /* Reduced motion: show the date immediately */
  useEffect(() => {
    if (reducedMotion) setRevealed(true);
  }, [reducedMotion]);

  const when = useMemo(() => {
    const d = new Date(target);
    const tz = { timeZone: "Asia/Kolkata" } as const;
    const end = new Date(d.getTime() + 4 * 3_600_000);
    const fmt = (x: Date) => x.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    return {
      heading: d.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        ...tz,
      }),
      weekday: d.toLocaleDateString("en-IN", { weekday: "long", ...tz }),
      time: d
        .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, ...tz })
        .toUpperCase(),
      calendar:
        "https://calendar.google.com/calendar/render?action=TEMPLATE" +
        `&text=${encodeURIComponent(`${weddingData.couple.groom.name} & ${weddingData.couple.bride.name} Wedding`)}` +
        `&details=${encodeURIComponent("Join us to celebrate our wedding. #ForeverTogether")}` +
        `&location=${encodeURIComponent(weddingData.venue)}` +
        `&dates=${fmt(d)}/${fmt(end)}`,
      maps: `https://maps.google.com/?q=${encodeURIComponent(weddingData.venue)}`,
    };
  }, [target]);

  const setPull = (px: number, animate = false) => {
    const el = pullRef.current;
    if (!el) return;
    el.style.transition = animate ? "transform 500ms cubic-bezier(.25,1,.5,1)" : "none";
    el.style.transform = `translate3d(0, ${px}px, 0)`;
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startY.current === null) return;
    const dy = Math.max(0, e.clientY - startY.current);
    setPull(Math.min(dy * RESIST, 150));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startY.current === null) return;
    const dy = e.clientY - startY.current;
    startY.current = null;
    if (dy > THRESHOLD) setRevealed(true);
    else setPull(0, true); // spring back
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (["Enter", " ", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      setRevealed(true);
    }
  };
  /* Screen-reader / assistive activation (click with no pointer detail) */
  const onClick = (e: React.MouseEvent) => {
    if (e.detail === 0) setRevealed(true);
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const units = [
    { label: "Days", val: countdown.days },
    { label: "Hours", val: countdown.hours },
    { label: "Minutes", val: countdown.minutes },
    { label: "Seconds", val: countdown.seconds },
  ];

  return (
    <section id="save-the-date" className="std-root my-10" aria-labelledby="std-heading">
      <style>{STD_CSS}</style>

      <div className="std-band text-center" style={{ clipPath: TORN, WebkitClipPath: TORN }}>
        <p className="std-script text-3xl sm:text-4xl text-[color:var(--std-gold-light)] leading-none">
          A Little Surprise
        </p>
        <h2 id="std-heading" className="std-gold-text text-4xl sm:text-6xl mt-2 mb-3">
          Save The Date
        </h2>
        <p className="std-disp italic text-lg sm:text-xl text-[color:#f6e6b8] max-w-md mx-auto mb-8">
          Behind this seal lies a date that will begin our forever. Pull down to discover our
          special day.
        </p>

        <div className="std-card">
          <CornerOrnament
            position="top-left"
            className="absolute top-3 left-3 w-10 h-10 text-[color:var(--std-gold)]"
          />
          <CornerOrnament
            position="top-right"
            className="absolute top-3 right-3 w-10 h-10 text-[color:var(--std-gold)]"
          />
          <CornerOrnament
            position="bottom-left"
            className="absolute bottom-3 left-3 w-10 h-10 text-[color:var(--std-gold)]"
          />
          <CornerOrnament
            position="bottom-right"
            className="absolute bottom-3 right-3 w-10 h-10 text-[color:var(--std-gold)]"
          />

          {!revealed ? (
            <div className="relative flex flex-col items-center">
              <div ref={pullRef} className="std-pull">
                <div className="std-ribbon" aria-hidden="true" />
                <button
                  type="button"
                  className="std-seal"
                  aria-label="Reveal the wedding date. Pull down, or press Enter."
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  onKeyDown={onKeyDown}
                  onClick={onClick}
                >
                  <WaxSealOrnament className="w-28 h-28 sm:w-32 sm:h-32" monogram="PULL" />
                </button>
              </div>
              <p className="std-hint std-body text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[color:var(--std-gold-deep)] mt-24">
                Pull down to reveal ↓
              </p>
            </div>
          ) : (
            <div className="std-unfold relative flex flex-col items-center w-full">
              <span className="std-burst" aria-hidden="true">
                {BURST.map((b, i) => (
                  <i
                    key={i}
                    style={
                      { "--dx": b.dx, "--dy": b.dy, animationDelay: b.delay } as React.CSSProperties
                    }
                  />
                ))}
              </span>

              <p className="std-script text-3xl text-[color:var(--std-rose)] leading-none">
                We&apos;re Getting Married
              </p>
              <h3 className="std-disp text-4xl sm:text-5xl font-semibold text-[color:var(--std-maroon)] mt-2">
                {when.heading}
              </h3>

              <div className="std-body flex flex-wrap items-center justify-center gap-x-5 gap-y-1 mt-2 text-sm text-[color:var(--std-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[color:var(--std-gold-deep)]" aria-hidden="true" />
                  {when.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="w-4 h-4 text-[color:var(--std-gold-deep)]"
                    aria-hidden="true"
                  />
                  {weddingData.venue}
                </span>
              </div>

              {/* Confetti burst on reveal */}
              <ConfettiPoppers active={revealed} />

              {countdown.done ? (
                <p className="std-script text-4xl text-[color:var(--std-rose)]">
                  Today is the day!
                </p>
              ) : (
                <>
                  <div className="std-count" aria-live="off" aria-hidden="true">
                    {units.map((u) => (
                      <div key={u.label} className="std-box">
                        <span
                          key={u.val}
                          className="std-num std-disp text-3xl sm:text-4xl font-semibold leading-none"
                        >
                          {pad(u.val)}
                        </span>
                        <span className="std-body text-[9px] sm:text-[10px] uppercase tracking-[0.2em] mt-1.5 opacity-85">
                          {u.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <span className="sr-only" role="status">
                    {`${countdown.days} days, ${countdown.hours} hours and ${countdown.minutes} minutes remaining until the wedding.`}
                  </span>
                </>
              )}

              <p className="std-disp italic text-lg text-[color:var(--std-muted)] mt-5">
                Mark your calendar, {when.weekday} will be unforgettable.
              </p>

              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <a
                  href={when.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="std-btn std-btn--solid std-body"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Add to Calendar
                </a>
                <a
                  href={when.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="std-btn std-btn--ghost std-body"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Get Directions
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
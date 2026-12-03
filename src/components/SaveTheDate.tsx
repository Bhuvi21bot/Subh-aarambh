// src/components/SaveTheDate.tsx  (single file: component + styles)
// Needs ./TornEdge.tsx (shared torn-paper edge), ./Ornaments, ./ConfettiPoppers, ./IrregularDivider.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";
import { weddingData } from "@/data/weddingData";
import { useCountdown } from "@/hooks/useCountdown";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ConfettiPoppers } from "./ConfettiPoppers";
import { WaxSealOrnament } from "./Ornaments";
import { TornEdge } from "./TornEdge";

type CornerOrnamentProps = {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
};

function CornerOrnament({ position, className = "" }: CornerOrnamentProps) {
  const rotations = { "top-left": 0, "top-right": 90, "bottom-right": 180, "bottom-left": 270 };
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `rotate(${rotations[position]}deg)` }}
      aria-hidden="true"
    >
      <path d="M5 95 C5 45 15 15 95 5" stroke="currentColor" strokeWidth="2" />
      <path d="M5 70 C25 70 30 50 30 30 C50 30 70 25 70 5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 50 C25 45 45 25 50 5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="30" cy="30" r="3" fill="currentColor" />
      <circle cx="50" cy="15" r="2" fill="currentColor" />
    </svg>
  );
}

const THRESHOLD = 120; // px of pull needed to reveal
const RESIST = 0.6; // rubber-band feel

const STD_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500&display=swap');

  .std-root { --std-ivory: #fffdf8; --std-parch: #fbf1dc; --std-maroon: #6b1f33; --std-maroon-mid: #8b3a4b;
    --std-gold: #c9a24a; --std-gold-light: #f0d58a; --std-gold-deep: #8a6508; --std-rose: #a63f5a; --std-text: #3a2623; --std-muted: #7a625a; }
  .std-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
  .std-disp   { font-family: "Cormorant Garamond", serif; }
  .std-body   { font-family: "Poppins", sans-serif; }

  /* ---------- Maroon velvet band (torn edges are separate SVGs) ---------- */
  .std-band {
    position: relative; overflow: hidden; padding: 84px 16px 92px; color: var(--std-ivory);
    background-color: #5a1628;
    background-image:
      radial-gradient(ellipse 60% 45% at 50% 52%, rgba(240,213,138,.20), transparent 70%),
      radial-gradient(ellipse 80% 60% at 50% 0%, rgba(160,60,80,.35), transparent 70%),
      linear-gradient(180deg, rgba(74, 20, 34, 0.35) 0%, rgba(107, 31, 51, 0.2) 50%, rgba(60, 14, 26, 0.5) 100%),
      url('/images/velvet-maroon-texture.jpg');
    background-repeat: no-repeat, no-repeat, no-repeat, repeat;
  }
  /* twinkling gold dust */
  .std-dust { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
  .std-dust i { position: absolute; width: 4px; height: 4px; border-radius: 999px; background: #f6e6b8; box-shadow: 0 0 8px 2px rgba(240,213,138,.7); animation: std-twinkle 3.6s ease-in-out infinite; opacity: 0; }
  @keyframes std-twinkle { 0%,100% { opacity: 0; transform: scale(.4); } 50% { opacity: .9; transform: scale(1); } }
  .std-inner { position: relative; z-index: 2; }

  .std-gold-text {
    font-family: "Playfair Display", serif; font-weight: 700;
    background-image: linear-gradient(100deg, #f6e6b8 0%, #e0b84f 30%, #fff3d0 50%, #e0b84f 70%, #f6e6b8 100%);
    background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent; color: transparent; animation: std-shine 6s ease-in-out infinite;
    filter: drop-shadow(0 2px 0 rgba(30,5,12,.5));
  }
  @keyframes std-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

  /* heading flourish: line - diamond - line */
  .std-flourish { display: flex; align-items: center; justify-content: center; gap: 10px; margin: 10px auto 12px; max-width: 280px; color: var(--std-gold-light); }
  .std-flourish::before, .std-flourish::after { content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, currentColor); }
  .std-flourish::after { transform: scaleX(-1); }
  .std-flourish b { width: 8px; height: 8px; transform: rotate(45deg); background: currentColor; box-shadow: 0 0 10px rgba(240,213,138,.8); }

  /* ---------- Card (narrower) ---------- */
  .std-card {
    position: relative; overflow: hidden; min-height: 330px; width: 100%; max-width: 420px; margin: 0 auto; padding: 30px 18px 26px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--std-text);
    background:
      radial-gradient(ellipse at 50% 0%, #fffdf8 0%, #fbf1dc 70%, #f3dfb4 100%);
    border: 1.5px solid var(--std-gold); border-radius: 22px;
    box-shadow: 0 0 0 5px rgba(255,253,248,.12), 0 0 0 6.5px rgba(240,213,138,.6), 0 0 40px 4px rgba(240,213,138,.25), 0 30px 50px -20px rgba(0,0,0,.65);
  }
  .std-card::before {
    content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .3; mix-blend-mode: multiply;
    background-image: radial-gradient(rgba(138,101,8,.16) 1px, transparent 1px); background-size: 16px 16px;
  }
  /* inner gold frame */
  .std-card::after {
    content: ""; position: absolute; inset: 9px; border-radius: 15px; pointer-events: none;
    border: 1px solid rgba(201,162,74,.55);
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
    filter: drop-shadow(0 8px 10px rgba(80,15,30,.4));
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

  /* ---------- Date block: MONTH | DAY | YEAR ---------- */
  .std-weekday { font-family: "Poppins", sans-serif; font-size: 11px; letter-spacing: .5em; text-transform: uppercase; color: var(--std-gold-deep); font-weight: 500; padding-left: .5em; }
  .std-dateblock { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 6px; }
  .std-dateside { display: flex; flex-direction: column; align-items: center; font-family: "Cormorant Garamond", serif; font-weight: 700; color: var(--std-maroon); font-size: 1.15rem; letter-spacing: .22em; text-transform: uppercase; line-height: 1.2; }
  .std-dateside small { font-family: "Poppins", sans-serif; font-weight: 400; font-size: 9px; letter-spacing: .3em; color: var(--std-gold-deep); margin-top: 2px; }
  .std-dateday {
    font-family: "Playfair Display", serif; font-weight: 800; font-size: clamp(4.2rem, 20vw, 5.6rem); line-height: .95; padding: 0 16px;
    border-inline: 1.5px solid rgba(201,162,74,.8);
    background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 28%, #b8860b 46%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
    background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
    animation: std-shine 7s ease-in-out infinite; filter: drop-shadow(0 2px 0 rgba(255,253,248,.7));
  }
  .std-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 16px; margin-top: 12px; font-size: 13px; color: var(--std-muted); }

  /* ---------- Countdown ---------- */
  .std-count { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; width: 100%; max-width: 360px; margin-top: 14px; }
  .std-box {
    position: relative; display: flex; flex-direction: column; align-items: center; padding: 10px 2px 9px; border-radius: 14px; overflow: hidden;
    color: var(--std-ivory); background: linear-gradient(160deg, var(--std-maroon-mid), var(--std-maroon) 70%, #4a1424);
    border: 1.5px solid var(--std-gold); box-shadow: 0 10px 22px -12px rgba(114,16,34,.7), inset 0 1px 0 rgba(255,255,255,.18);
  }
  .std-box::after { content: ""; position: absolute; left: 10%; right: 10%; top: 50%; height: 1px; background: rgba(0,0,0,.28); box-shadow: 0 1px 0 rgba(255,255,255,.08); }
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
    .std-seal, .std-hint, .std-gold-text, .std-unfold, .std-num, .std-burst i, .std-dust i, .std-dateday { animation: none !important; }
    .std-dust i { opacity: .6; }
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

/* fixed positions so server and client render the same sparkles */
const DUST = [
  { l: "7%", t: "18%", d: "0s" }, { l: "16%", t: "62%", d: "1.2s" }, { l: "24%", t: "34%", d: "2.1s" },
  { l: "82%", t: "22%", d: ".6s" }, { l: "91%", t: "58%", d: "1.8s" }, { l: "74%", t: "74%", d: "2.7s" },
  { l: "50%", t: "10%", d: "1.5s" }, { l: "36%", t: "80%", d: ".3s" }, { l: "62%", t: "40%", d: "2.4s" },
];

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
      day: d.toLocaleDateString("en-IN", { day: "2-digit", ...tz }),
      month: d.toLocaleDateString("en-IN", { month: "short", ...tz }),
      year: d.toLocaleDateString("en-IN", { year: "numeric", ...tz }),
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
    <section id="save-the-date" className="std-root my-6" aria-labelledby="std-heading">
      <style>{STD_CSS}</style>

      <div className="std-band text-center">
        {/* soft torn-paper edges (same style as the hero) */}
        <TornEdge id="std-top" seed={23} position="top" shadow={0.35} />
        <TornEdge id="std-bottom" seed={37} position="bottom" shadow={0.35} />

        {/* twinkling gold dust */}
        <div className="std-dust" aria-hidden="true">
          {DUST.map((p, i) => (
            <i key={i} style={{ left: p.l, top: p.t, animationDelay: p.d }} />
          ))}
        </div>

        <div className="std-inner">
          <p className="std-script text-3xl sm:text-4xl text-[color:var(--std-gold-light)] leading-none">
            A Little Surprise
          </p>
          <h2 id="std-heading" className="std-gold-text text-4xl sm:text-6xl mt-2">
            Save The Date
          </h2>
          <div className="std-flourish" aria-hidden="true"><b /></div>
          <p className="std-disp italic text-lg sm:text-xl text-[color:#f6e6b8] max-w-md mx-auto mb-7">
            Behind this seal lies a date that will begin our forever. Pull down to discover our
            special day.
          </p>

          <div className="std-card">
            <CornerOrnament position="top-left" className="absolute top-3 left-3 w-9 h-9 text-[color:var(--std-gold)] z-[1]" />
            <CornerOrnament position="top-right" className="absolute top-3 right-3 w-9 h-9 text-[color:var(--std-gold)] z-[1]" />
            <CornerOrnament position="bottom-left" className="absolute bottom-3 left-3 w-9 h-9 text-[color:var(--std-gold)] z-[1]" />
            <CornerOrnament position="bottom-right" className="absolute bottom-3 right-3 w-9 h-9 text-[color:var(--std-gold)] z-[1]" />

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
                      style={{ "--dx": b.dx, "--dy": b.dy, animationDelay: b.delay } as React.CSSProperties}
                    />
                  ))}
                </span>

                <p className="std-script text-3xl text-[color:var(--std-rose)] leading-none">
                  We&apos;re Getting Married
                </p>

                <p className="std-weekday mt-4">{when.weekday}</p>
                <h3 className="std-dateblock m-0" aria-label={`${when.day} ${when.month} ${when.year}`}>
                  <span className="std-dateside">{when.month}</span>
                  <span className="std-dateday">{when.day}</span>
                  <span className="std-dateside">{when.year}</span>
                </h3>

                <div className="std-body std-meta">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[color:var(--std-gold-deep)]" aria-hidden="true" />
                    {when.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[color:var(--std-gold-deep)]" aria-hidden="true" />
                    {weddingData.venue}
                  </span>
                </div>

                {/* Confetti burst on reveal */}
                <ConfettiPoppers active={revealed} />

                {countdown.done ? (
                  <p className="std-script text-4xl text-[color:var(--std-rose)] mt-4">Today is the day!</p>
                ) : (
                  <>
                    <div className="std-count" aria-live="off" aria-hidden="true">
                      {units.map((u) => (
                        <div key={u.label} className="std-box">
                          <span key={u.val} className="std-num std-disp text-3xl font-semibold leading-none">
                            {pad(u.val)}
                          </span>
                          <span className="std-body text-[9px] uppercase tracking-[0.2em] mt-1.5 opacity-85">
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

                <p className="std-disp italic text-lg text-[color:var(--std-muted)] mt-4">
                  Mark your calendar, {when.weekday} will be unforgettable.
                </p>

                <div className="flex flex-wrap justify-center gap-2 mt-3">
                  <a href={when.calendar} target="_blank" rel="noopener noreferrer" className="std-btn std-btn--solid std-body">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> Add to Calendar
                  </a>
                  <a href={when.maps} target="_blank" rel="noopener noreferrer" className="std-btn std-btn--ghost std-body">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Get Directions
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
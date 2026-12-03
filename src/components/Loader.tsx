// src/components/Loader.tsx  (single file: component + styles)
import React, { useEffect, useRef, useState } from "react";
import { GaneshaOrnament } from "./Ornaments";
import { weddingData } from "@/data/weddingData";

const LOADER_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@500;600&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.ld-root {
  --ld-ivory: #fffdf8; --ld-blush: #f8e3e0; --ld-champagne: #f3e2c3;
  --ld-maroon: #6b1f33; --ld-maroon-mid: #8b3a4b; --ld-rose: #a63f5a;
  --ld-gold: #c9a24a; --ld-gold-deep: #8a6508;
  position: fixed; inset: 0; z-index: 100;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 24px; text-align: center; overflow: hidden;
  color: var(--ld-maroon);
  background:
    radial-gradient(ellipse 60% 45% at 50% 42%, rgba(255,253,248,1) 0%, rgba(255,253,248,0) 70%),
    linear-gradient(180deg, #fff4e4 0%, #f8e3e0 55%, #f3e2c3 100%);
  transition: opacity 800ms ease, transform 800ms ease;
}
.ld-root[data-leaving="true"] { opacity: 0; transform: scale(1.04); pointer-events: none; }

.ld-grain {
  position: absolute; inset: 0; opacity: .3; mix-blend-mode: multiply; pointer-events: none;
  background-image: radial-gradient(rgba(138,101,8,.18) 1px, transparent 1px);
  background-size: 18px 18px;
}
.ld-mandala {
  position: absolute; left: 50%; top: 46%; width: min(150vw, 1000px); color: var(--ld-gold); opacity: .18;
  animation: ld-spin 120s linear infinite; pointer-events: none;
}
@keyframes ld-spin {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to   { transform: translate(-50%, -50%) rotate(360deg); }
}

.ld-deva   { font-family: "Noto Serif Devanagari", serif; font-weight: 600; }
.ld-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; }
.ld-disp   { font-family: "Cormorant Garamond", serif; }
.ld-body   { font-family: "Poppins", sans-serif; }

.ld-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: ld-shine 5s ease-in-out infinite;
}
@keyframes ld-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

.ld-ring-wrap { position: relative; width: 150px; height: 150px; display: grid; place-items: center; }
.ld-ring-wrap svg.ld-ring { position: absolute; inset: 0; transform: rotate(-90deg); }
.ld-ring-bg   { stroke: rgba(201,162,74,.28); }
.ld-ring-fg   { stroke: url(#ld-grad); transition: stroke-dashoffset 120ms linear; stroke-linecap: round; }
.ld-emblem    { animation: ld-float 3.2s ease-in-out infinite; }
@keyframes ld-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

.ld-flower { position: absolute; right: 6px; bottom: 6px; color: var(--ld-gold); animation: ld-rot 6s linear infinite; }
@keyframes ld-rot { to { transform: rotate(360deg); } }

.ld-msg { animation: ld-msg 500ms ease both; }
@keyframes ld-msg { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

.ld-spark {
  position: absolute; width: 6px; height: 6px; border-radius: 999px; background: var(--ld-gold);
  animation: ld-twinkle 2.6s ease-in-out infinite; opacity: 0;
}
@keyframes ld-twinkle { 0%,100% { opacity: 0; transform: scale(.4); } 50% { opacity: .9; transform: scale(1); } }

@media (prefers-reduced-motion: reduce) {
  .ld-mandala, .ld-foil, .ld-emblem, .ld-flower, .ld-spark { animation: none !important; }
  .ld-mandala { transform: translate(-50%, -50%); }
  .ld-root { transition: opacity 300ms ease; }
}
`;

const MESSAGES = [
  "Lighting the diyas…",
  "Stringing the marigolds…",
  "Setting up the mandap…",
  "Applying the mehndi…",
  "Welcome to our celebration",
];

const SPARKS = [
  { l: "12%", t: "20%", d: "0s" },
  { l: "86%", t: "26%", d: ".6s" },
  { l: "20%", t: "72%", d: "1.2s" },
  { l: "80%", t: "68%", d: "1.8s" },
  { l: "50%", t: "10%", d: ".9s" },
  { l: "92%", t: "52%", d: "2.1s" },
  { l: "6%", t: "48%", d: "1.5s" },
];

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const groomFirst = weddingData.couple.groom.name.split(" ")[0];
  const brideFirst = weddingData.couple.bride.name.split(" ")[0];

  /* Count up + lock scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const id = window.setInterval(() => {
      setPercent((p) => Math.min(100, p + 2 + Math.floor(Math.random() * 5)));
    }, 55);
    return () => {
      window.clearInterval(id);
      document.body.style.overflow = "";
    };
  }, []);

  /* Finish: hold, fade, then notify parent */
  useEffect(() => {
    if (percent < 100) return;
    const t1 = window.setTimeout(() => setLeaving(true), 450);
    const t2 = window.setTimeout(() => {
      document.body.style.overflow = "";
      onCompleteRef.current();
    }, 450 + 800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [percent]);

  const C = 2 * Math.PI * 70;
  const msg =
    MESSAGES[Math.min(MESSAGES.length - 1, Math.floor((percent / 100) * MESSAGES.length))];

  return (
    <div
      className="ld-root"
      data-leaving={leaving}
      role="progressbar"
      aria-label="Loading wedding invitation"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <style>{LOADER_CSS}</style>
      <div className="ld-grain" />

      <svg
        className="ld-mandala"
        viewBox="0 0 400 400"
        fill="none"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="190" strokeWidth=".8" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="160" strokeWidth=".8" />
        <circle cx="200" cy="200" r="110" strokeWidth=".8" strokeDasharray="1 5" />
        {Array.from({ length: 16 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 22.5} 200 200)`}>
            <ellipse cx="200" cy="62" rx="13" ry="40" strokeWidth="1" />
            <ellipse cx="200" cy="108" rx="6" ry="18" strokeWidth=".8" />
            <circle cx="200" cy="18" r="3" fill="currentColor" stroke="none" />
          </g>
        ))}
      </svg>

      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="ld-spark"
          style={{ left: s.l, top: s.t, animationDelay: s.d }}
          aria-hidden="true"
        />
      ))}

      <p className="ld-deva relative text-xl sm:text-2xl" style={{ color: "var(--ld-maroon)" }}>
        ॥ श्री गणेशाय नमः ॥
      </p>

      {/* Emblem with progress ring */}
      <div className="ld-ring-wrap relative my-5" aria-hidden="true">
        <svg className="ld-ring" viewBox="0 0 150 150">
          <defs>
            <linearGradient id="ld-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b3a4b" />
              <stop offset="50%" stopColor="#c9a24a" />
              <stop offset="100%" stopColor="#8a6508" />
            </linearGradient>
          </defs>
          <circle className="ld-ring-bg" cx="75" cy="75" r="70" fill="none" strokeWidth="3" />
          <circle
            className="ld-ring-fg"
            cx="75"
            cy="75"
            r="70"
            fill="none"
            strokeWidth="4"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - percent / 100)}
          />
        </svg>
        <div className="ld-emblem">
          <GaneshaOrnament className="w-24 h-24" />
        </div>
        <span className="ld-flower text-xl select-none">✿</span>
      </div>

      <h1 className="ld-foil relative text-4xl sm:text-5xl leading-tight">Shubh Aarambh</h1>
      <p
        className="ld-script relative text-3xl sm:text-4xl mt-1"
        style={{ color: "var(--ld-rose)" }}
      >
        {groomFirst} <span style={{ color: "var(--ld-gold-deep)" }}>&amp;</span> {brideFirst}
      </p>

      <p
        className="ld-disp relative mt-5 text-5xl font-semibold tracking-wider"
        style={{ color: "var(--ld-maroon)" }}
      >
        {percent}%
      </p>

      <p
        key={msg}
        className="ld-msg ld-body relative mt-2 text-[11px] sm:text-xs uppercase tracking-[0.3em]"
        style={{ color: "var(--ld-gold-deep)" }}
        aria-live="polite"
      >
        {msg}
      </p>
    </div>
  );
}

// src/components/HeroCover.tsx
import React from "react";
import { ChevronDown } from "lucide-react";
import { weddingData } from "@/data/weddingData";

const HERO_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&display=swap');

.hero-royal-script {font-family: "Great Vibes", "Cormorant Garamond", cursive;font-weight: 400;}
.hero-royal-subtitle {font-family: "Cormorant Garamond", serif;}
.hero-royal-name {
  background: linear-gradient(110deg, #fffdf8 0%, #f5e1a4 35%, #fffdf8 50%, #e5c158 75%, #fffdf8 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  filter: drop-shadow(0 4px 16px rgba(40, 10, 18, 0.75));
  animation: hero-fade-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards,
             hero-shimmer 8s ease-in-out infinite;
}
@keyframes hero-fade-in {0% {opacity:0;transform:translateY(24px) scale(0.96);}100% {opacity:1;transform:translateY(0) scale(1);}}
@keyframes hero-shimmer {0%,100% {background-position:0% 50%;}50% {background-position:100% 50%;}}
@media (prefers-reduced-motion: reduce) {.hero-royal-name {animation:none;-webkit-text-fill-color:#fffdf8;color:#fffdf8;}}

/* Single soft, organic torn edge between hero and invitation */
.hero-tear {
  position: absolute; left: 0; right: 0; bottom: -1px; z-index: 10; width: 100%;
  height: clamp(44px, 6.5vw, 92px); pointer-events: none; display: block;
  filter: drop-shadow(0 -2px 5px rgba(90, 45, 25, .22)) drop-shadow(0 -6px 14px rgba(90, 45, 25, .12));
}
`;

/* ---- Deterministic organic torn edge: same on server and client ----
   Slow waves + rounded bumps + fine micro-wobble, smoothed with curves. The SVG filter below then
   roughens it like real paper fibres, and a pale fibre rim sits on the tear. */
function makeSoftTear(seed: number, base = 62, W = 1440, H = 100): { fill: string; edge: string } {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
  const bumps = Array.from({ length: 14 }, () => ({
    c: rnd() * W,
    w: 18 + rnd() * 80,
    h: (rnd() - 0.5) * 2 * (8 + rnd() * 18),
  }));

  const pts: Array<[number, number]> = [];
  for (let x = 0; x <= W; x += 5 + rnd() * 8) {
    let y =
      base +
      9 * Math.sin(x * 0.011 + ph[0]) +
      6 * Math.sin(x * 0.027 + ph[1]) +
      3.5 * Math.sin(x * 0.063 + ph[2]) +
      2 * Math.sin(x * 0.19 + ph[3]) +
      (rnd() - 0.5) * 7;
    for (const b of bumps) y += b.h * Math.exp(-(((x - b.c) / b.w) ** 2));
    pts.push([x, Math.max(6, Math.min(H - 4, y))]);
  }

  const f = (n: number) => n.toFixed(1);
  let edge = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    edge += ` Q${f(pts[i][0])},${f(pts[i][1])} ${f(mx)},${f(my)}`;
  }
  const last = pts[pts.length - 1];
  edge += ` L${f(last[0])},${f(last[1])}`;
  const fill = `M0,${H} L${edge.slice(1)} L${W},${H} Z`;
  return { fill, edge };
}

const TEAR = makeSoftTear(11);

function TornEdge() {
  // Fill colour = the page background below the hero, so the edge looks like paper torn open.
  const paper = "var(--color-bg, #fbf3e4)";
  return (
    <svg className="hero-tear" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {/* roughens the outline like torn paper fibres */}
        <filter id="hero-tear-rough" x="-2%" y="-30%" width="104%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045 0.11" numOctaves="3" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter="url(#hero-tear-rough)">
        {/* pale exposed-fibre rim along the tear */}
        <path d={TEAR.edge} fill="none" stroke="#fffdf6" strokeOpacity="0.85" strokeWidth="5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <path d={TEAR.edge} fill="none" stroke="#fffdf6" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="16 6 4 11" transform="translate(0 -3)" vectorEffect="non-scaling-stroke" />
        <path d={TEAR.fill} fill={paper} />
      </g>
    </svg>
  );
}

/**
 * Full-screen HeroCover: video fills the screen (object-cover), couple names float
 * over the sky area, a soft torn-paper edge sits at the bottom, and a button scrolls down.
 */
export function HeroCover() {
  const scrollToInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative isolate h-[100dvh] min-h-[480px] w-full overflow-hidden bg-black select-none">
      <style>{HERO_CSS}</style>

      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-[50%_70%] sm:object-center"
      >
        {/* Optional portrait version for phones: remove this line if you don't have the file */}
        <source src="/videos/hero-mobile.mp4" media="(max-width: 639px)" type="video/mp4" />
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/20"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-center justify-start pt-[8vh] sm:pt-[6vh] px-4 text-center">
        <p className="hero-royal-subtitle text-[10px] sm:text-sm uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[#f5e1a4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] mb-2 sm:mb-3">
          The Wedding Invitation Of
        </p>
        <h1 className="hero-royal-name hero-royal-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.15] px-2 max-w-full">
          {weddingData.couple.groom.name}
          <span className="block text-3xl sm:text-4xl md:text-5xl my-1 sm:my-2">&amp;</span>
          {weddingData.couple.bride.name}
        </h1>
      </div>

      {/* Soft torn paper border (single layer) */}
      <TornEdge />

      {/* Scroll button sits just above the torn edge */}
      <div className="absolute inset-x-0 bottom-12 sm:bottom-20 z-20 flex justify-center">
        <button
          type="button"
          onClick={scrollToInvitation}
          className="inline-flex flex-col items-center gap-1.5 px-6 py-2.5 rounded-full bg-black/25 border border-white/30 text-white/95 hover:bg-black/40"
          aria-label="Scroll to invitation"
        >
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export default HeroCover;
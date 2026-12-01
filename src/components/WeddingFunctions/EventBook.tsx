// src/components/WeddingFunctions/EventBook.tsx  (single file: component + styles)
// A real page-flipping book (react-pageflip). Install once:  npm i react-pageflip
// Closed: royal burgundy leather cover with gold cursive lettering.
// Open:   LEFT page = event photo, RIGHT page = event details.
// Phone + desktop both show the full two-page open book.
import React, { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { Calendar, ChevronLeft, ChevronRight, Clock, MapPin, Palette, Shirt } from "lucide-react";
import { weddingData, WeddingEvent } from "@/data/weddingData";
import { GaneshaOrnament, OrnamentalDivider } from "../Ornaments";
import { FloralCorner, LotusFlourish } from "../Florals";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// react-pageflip's typings require every setting; we pass what we need.
const FlipBook = HTMLFlipBook as unknown as React.ComponentType<any>;

/* Page-turn speed in ms. Raise for slower, lower for faster. */
const FLIP_MS = 1700;
/* Closed-book slide-to-centre speed in ms (keep close to FLIP_MS). */
const SHIFT_MS = 1500;

/* Editable extras per event (theme colour, palette name, dress code).
   Matched by event id or name keyword. Change freely. */
const EVENT_EXTRAS: Record<string, { accent: string; theme: string; dress: string }> = {
  haldi: { accent: "#E0A21B", theme: "Yellow & marigold", dress: "Pastel yellows and whites" },
  mehndi: { accent: "#5E7F3B", theme: "Green & florals", dress: "Light greens and yellows" },
  sangeet: { accent: "#B5345A", theme: "Jewel tones & sparkle", dress: "Festive, ready to dance" },
  wedding: { accent: "#8B3A4B", theme: "Red, maroon & gold", dress: "Traditional red, maroon or gold" },
  reception: { accent: "#B8860B", theme: "Champagne & gold", dress: "Formal or Indo-western" },
  default: { accent: "#A63F5A", theme: "Rose & gold", dress: "Festive wear" },
};
const extrasFor = (e: WeddingEvent) => {
  const key = `${(e as { id?: string }).id ?? ""} ${e.name}`.toLowerCase();
  const match = Object.keys(EVENT_EXTRAS).find((k) => k !== "default" && key.includes(k));
  return EVENT_EXTRAS[match ?? "default"];
};

const pad = (n: number) => String(n).padStart(2, "0");

const EB_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@500;600&family=Playfair+Display:wght@600;700&family=Poppins:wght@300;400;500&display=swap');

.eb2-root {
  --f: 1; /* minimum-font-size multiplier (lowered on phones so the 2-page spread fits) */
  --eb-ivory: #fffdf8; --eb-parch: #fbf1dc; --eb-maroon: #6b1f33; --eb-maroon-mid: #8b3a4b; --eb-burgundy: #5c1226;
  --eb-rose: #a63f5a; --eb-gold: #c9902a; --eb-gold-light: #f0d58a; --eb-gold-deep: #8a5a0c; --eb-text: #3a2623; --eb-muted: #7a625a;
}
@media (max-width: 640px) { .eb2-root { --f: .5; } }

.eb2-script { font-family: "Great Vibes", "Cormorant Garamond", cursive; font-weight: 400; }
.eb2-disp   { font-family: "Cormorant Garamond", serif; }
.eb2-body   { font-family: "Poppins", sans-serif; }
.eb2-foil {
  font-family: "Playfair Display", serif; font-weight: 700;
  background-image: linear-gradient(100deg, #6b1f33 0%, #8b3a4b 25%, #b8860b 45%, #e0b84f 52%, #b8860b 60%, #8b3a4b 80%, #6b1f33 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent; animation: eb2-shine 7s ease-in-out infinite;
}
@keyframes eb2-shine { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* The book sits on a soft glow; centring while closed is handled in JS */
.eb2-stage { position: relative; width: 100%; max-width: 1040px; margin: 0 auto; }
.eb2-stage::before {
  content: ""; position: absolute; left: 6%; right: 6%; bottom: -2%; height: 12%; border-radius: 50%; z-index: 0; pointer-events: none;
  background: radial-gradient(ellipse at center, rgba(60,15,25,.38), transparent 70%); filter: blur(10px);
}
.eb2-shift { position: relative; z-index: 1; transition: transform ${SHIFT_MS}ms cubic-bezier(.45,.05,.25,1); }

/* ---------------- Pages ---------------- */
.eb2-page { overflow: hidden; background: #fbf1dc; }
.eb2-pc { container-type: inline-size; position: relative; width: 100%; height: 100%; }
.eb2-inner { position: relative; z-index: 2; width: 100%; height: 100%; padding: 7.5cqw 8cqw; display: flex; flex-direction: column; align-items: center; text-align: center; }

.eb2-paper {
  background:
    radial-gradient(ellipse 60% 30% at 20% 18%, rgba(214,170,90,.16), transparent 70%),
    radial-gradient(ellipse at 50% 38%, #fff8e4 0%, #fbecc9 60%, #f2d8a0 100%);
}
.eb2-paper::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .4; mix-blend-mode: multiply; z-index: 1;
  background-image: radial-gradient(rgba(138,101,8,.16) 1px, transparent 1px); background-size: 15px 15px;
}
/* gold inner frame + gutter shading toward the spine */
.eb2-frame { position: absolute; inset: 3.2cqw; border: 1px solid rgba(201,144,42,.7); border-radius: 3px; pointer-events: none; z-index: 1; }
.eb2-frame::after { content: ""; position: absolute; inset: 3px; border: 1px solid rgba(201,144,42,.35); border-radius: 2px; }
.eb2-gutter { position: absolute; top: 0; bottom: 0; width: 16cqw; pointer-events: none; z-index: 1; }
.eb2-gutter--r { right: 0; background: linear-gradient(90deg, transparent, rgba(110,64,8,.32)); }
.eb2-gutter--l { left: 0; background: linear-gradient(270deg, transparent, rgba(110,64,8,.32)); }
.eb2-fl { position: absolute; width: 24cqw; height: 24cqw; pointer-events: none; z-index: 1; opacity: .95; }
.eb2-fl--tl { top: 3.5cqw; left: 3.5cqw; } .eb2-fl--tr { top: 3.5cqw; right: 3.5cqw; transform: scaleX(-1); }
.eb2-fl--bl { bottom: 3.5cqw; left: 3.5cqw; transform: scaleY(-1); } .eb2-fl--br { bottom: 3.5cqw; right: 3.5cqw; transform: scale(-1,-1); }
.eb2-lotus { position: absolute; left: 50%; bottom: 9.5cqw; width: 70cqw; transform: translateX(-50%); pointer-events: none; z-index: 1; }
.eb2-pn { margin-top: auto; padding-top: 2cqw; font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: max(calc(11px * var(--f)), 3.6cqw); letter-spacing: .3em; color: var(--eb-gold-deep); }

/* ---------------- Left page: photo ---------------- */
.eb2-badge {
  display: inline-flex; align-items: center; padding: .9cqw 4cqw; border-radius: 999px; color: var(--eb-ivory);
  background: var(--accent, var(--eb-maroon)); border: 1px solid var(--eb-gold);
  font-family: "Poppins", sans-serif; font-size: max(calc(9px * var(--f)), 2.5cqw); letter-spacing: .26em; text-transform: uppercase;
}
.eb2-photo-wrap { position: relative; width: 72cqw; margin-top: 3.4cqw; }
.eb2-photo {
  position: relative; width: 100%; aspect-ratio: 1 / 1.08; overflow: hidden; border-radius: 999px 999px 4cqw 4cqw;
  border: 2px solid var(--accent, var(--eb-maroon)); padding: 1.2cqw; background: var(--eb-ivory);
  box-shadow: 0 0 0 1.1cqw rgba(201,144,42,.6), 0 3cqw 5cqw -2.4cqw rgba(50,20,15,.6);
}
.eb2-photo-in { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: inherit; background: linear-gradient(160deg, #f6dcc4, #e7b79a 55%, #c98a78); }
.eb2-photo-in img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.eb2-seal {
  position: absolute; left: 50%; bottom: -5cqw; transform: translateX(-50%); display: grid; place-items: center; width: 13cqw; height: 13cqw; border-radius: 999px;
  color: var(--eb-gold-light); font-family: "Playfair Display", serif; font-weight: 700; font-size: max(calc(13px * var(--f)), 5cqw);
  background: radial-gradient(circle at 35% 30%, #a8485a, #6b1f33 60%, #3f0f1e); border: .5cqw solid var(--eb-gold);
  box-shadow: 0 1.4cqw 2.4cqw -1cqw rgba(0,0,0,.55);
}
.eb2-quote { margin-top: 8cqw; max-width: 74cqw; font-family: "Cormorant Garamond", serif; font-style: italic; font-weight: 500; color: var(--eb-muted);
  font-size: max(calc(12px * var(--f)), 4.4cqw); line-height: 1.25; text-wrap: balance; }

/* ---------------- Right page: details ---------------- */
.eb2-yi { font-family: "Great Vibes", cursive; font-size: max(calc(18px * var(--f)), 8cqw); line-height: 1; color: var(--eb-rose); margin-top: 3cqw; }
.eb2-evname { font-size: max(calc(26px * var(--f)), 12.5cqw); line-height: 1.12; margin: 1.6cqw 0 0; white-space: nowrap; }
.eb2-date { font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: max(calc(16px * var(--f)), 6.6cqw); line-height: 1.1; color: var(--eb-maroon); margin-top: 1.4cqw; }
.eb2-rows { list-style: none; margin: 1cqw 0 0; padding: 0; width: 100%; display: grid; gap: 2.2cqw; text-align: left; }
.eb2-row { display: flex; align-items: center; gap: 3.4cqw; }
.eb2-ico { flex: none; display: grid; place-items: center; width: 8.6cqw; height: 8.6cqw; border-radius: 999px; color: var(--eb-ivory);
  background: linear-gradient(135deg, var(--accent, var(--eb-maroon-mid)), var(--eb-maroon)); border: 1px solid var(--eb-gold); }
.eb2-ico svg { width: 52%; height: 52%; }
.eb2-lab { display: block; font-family: "Poppins", sans-serif; font-size: max(calc(8.5px * var(--f)), 2.3cqw); letter-spacing: .26em; text-transform: uppercase; color: var(--eb-gold-deep); }
.eb2-val { display: block; font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: max(calc(13px * var(--f)), 4.8cqw); line-height: 1.12; color: var(--eb-text); }
.eb2-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 2cqw; margin-top: 4.2cqw; }
.eb2-btn {
  display: inline-flex; align-items: center; gap: 1.2cqw; padding: 2cqw 3.8cqw; border-radius: 999px; cursor: pointer; text-decoration: none;
  font-family: "Poppins", sans-serif; font-size: max(calc(10px * var(--f)), 3cqw); letter-spacing: .06em;
}
.eb2-btn svg { width: 3.4cqw; height: 3.4cqw; min-width: calc(11px * var(--f)); min-height: calc(11px * var(--f)); }
.eb2-btn--solid { color: var(--eb-ivory); background: linear-gradient(135deg, var(--eb-maroon-mid), var(--eb-maroon)); border: 1.5px solid var(--eb-gold); }
.eb2-btn--ghost { color: var(--eb-maroon); background: rgba(255,253,248,.85); border: 1.5px solid var(--eb-gold); }

/* ---------------- Intro + contents ---------------- */
.eb2-deva { font-family: "Noto Serif Devanagari", serif; font-weight: 600; color: #b4622a; font-size: max(calc(14px * var(--f)), 5cqw); }
.eb2-h-script { font-family: "Great Vibes", cursive; color: var(--eb-rose); font-size: max(calc(24px * var(--f)), 10.5cqw); line-height: 1; }
.eb2-intro-text { font-family: "Cormorant Garamond", serif; font-style: italic; font-weight: 500; color: var(--eb-muted); font-size: max(calc(13px * var(--f)), 4.6cqw); line-height: 1.3; text-wrap: balance; max-width: 76cqw; }
.eb2-toc { list-style: none; margin: 3cqw 0 0; padding: 0; width: 100%; display: grid; gap: 1.2cqw; }
.eb2-toc-row {
  width: 100%; display: flex; align-items: baseline; gap: 2.4cqw; padding: 1.8cqw 2.4cqw; border: 0; border-radius: 2cqw; cursor: pointer; text-align: left;
  background: transparent; transition: background 250ms ease;
}
.eb2-toc-row:hover, .eb2-toc-row:focus-visible { background: rgba(240,213,138,.4); outline: none; }
.eb2-toc-n { font-family: "Playfair Display", serif; font-weight: 700; color: var(--eb-gold-deep); font-size: max(calc(11px * var(--f)), 3.6cqw); }
.eb2-toc-name { font-family: "Cormorant Garamond", serif; font-weight: 700; color: var(--eb-maroon); font-size: max(calc(15px * var(--f)), 5.6cqw); }
.eb2-toc-dots { flex: 1; align-self: center; border-bottom: 1.5px dotted rgba(201,144,42,.8); transform: translateY(1px); }
.eb2-toc-date { font-family: "Poppins", sans-serif; color: var(--eb-muted); font-size: max(calc(9.5px * var(--f)), 2.9cqw); white-space: nowrap; }

/* ---------------- Covers (hard, burgundy leather) ---------------- */
.eb2-cover {
  position: relative; color: var(--eb-gold-light);
  background:
    radial-gradient(rgba(0,0,0,.2) 1px, transparent 1.3px) 0 0 / 6px 6px,
    radial-gradient(rgba(255,255,255,.06) 1px, transparent 1.4px) 3px 3px / 9px 9px,
    radial-gradient(ellipse at 30% 18%, #a23a50 0%, #7a2438 38%, #5c1226 70%, #3a0b18 100%);
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.4), inset 0 0 60px rgba(0,0,0,.35);
}
.eb2-cover--front { border-radius: 4px 16px 16px 4px; }
.eb2-cover--back  { border-radius: 16px 4px 4px 16px; }
.eb2-cover::before { content: ""; position: absolute; inset: 3.6cqw; border: 2px solid var(--eb-gold-light); border-radius: 2px; opacity: .92; pointer-events: none; }
.eb2-cover::after  { content: ""; position: absolute; inset: 5.6cqw; border: 1px solid rgba(240,213,138,.55); pointer-events: none; }
.eb2-spine { position: absolute; top: 0; bottom: 0; width: 9cqw; pointer-events: none; z-index: 3; }
.eb2-spine--l { left: 0; background: linear-gradient(90deg, rgba(0,0,0,.5), rgba(255,255,255,.07) 60%, transparent); }
.eb2-spine--r { right: 0; background: linear-gradient(270deg, rgba(0,0,0,.5), rgba(255,255,255,.07) 60%, transparent); }
.eb2-stitch { position: absolute; top: 6cqw; bottom: 6cqw; border-left: 1.5px dashed rgba(240,213,138,.55); z-index: 3; pointer-events: none; }
.eb2-stitch--l { left: 8.5cqw; } .eb2-stitch--r { right: 8.5cqw; }
.eb2-cc { position: absolute; width: 17cqw; height: 17cqw; color: var(--eb-gold-light); z-index: 3; pointer-events: none; filter: drop-shadow(0 1px 0 rgba(0,0,0,.45)); }
.eb2-cc--tl { top: 6cqw; left: 11cqw; } .eb2-cc--tr { top: 6cqw; right: 11cqw; transform: scaleX(-1); }
.eb2-cc--bl { bottom: 6cqw; left: 11cqw; transform: scaleY(-1); } .eb2-cc--br { bottom: 6cqw; right: 11cqw; transform: scale(-1,-1); }
.eb2-gold {
  background-image: linear-gradient(100deg, #f6e6b8 0%, #e0b84f 28%, #fff3d0 50%, #e0b84f 72%, #f6e6b8 100%);
  background-size: 220% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent;
  animation: eb2-shine 6s ease-in-out infinite; filter: drop-shadow(0 1.5px 0 rgba(30,5,12,.55));
}
.eb2-cover-in { position: relative; z-index: 4; width: 100%; height: 100%; padding: 12cqw 14cqw; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.eb2-medal { display: grid; place-items: center; width: 27cqw; height: 27cqw; border-radius: 999px; border: 1.5px solid var(--eb-gold-light);
  background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.14), rgba(0,0,0,.18)); box-shadow: inset 0 0 0 4px rgba(0,0,0,.18), 0 0 0 4px rgba(240,213,138,.25); }
.eb2-cover-title { font-family: "Great Vibes", cursive; font-size: max(calc(40px * var(--f)), 19cqw); line-height: .92; margin: 5cqw 0 0; }
.eb2-cover-sub { font-family: "Poppins", sans-serif; font-size: max(calc(9px * var(--f)), 2.7cqw); letter-spacing: .38em; text-transform: uppercase; color: var(--eb-gold-light); margin-top: 4cqw; opacity: .95; }
.eb2-cover-names { font-family: "Great Vibes", cursive; font-size: max(calc(22px * var(--f)), 9cqw); color: #fbeab8; margin-top: 3.4cqw; }
.eb2-cover-hint { margin-top: 5cqw; font-family: "Poppins", sans-serif; font-size: max(calc(9px * var(--f)), 2.5cqw); letter-spacing: .26em; text-transform: uppercase; color: rgba(246,230,184,.85); animation: eb2-nudge 2.2s ease-in-out infinite; }
@keyframes eb2-nudge { 0%,100% { transform: translateX(0); opacity: .7; } 50% { transform: translateX(6px); opacity: 1; } }

/* react-pageflip turns the page when the click target is not the <a>/<button> itself.
   Making children ignore the pointer keeps the click on the link/button, so it works without flipping. */
.eb2-toc-row *, .eb2-btn * { pointer-events: none; }

/* ---------------- Controls ---------------- */
.eb2-ctrl { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 26px; flex-wrap: wrap; }
.eb2-nav {
  display: inline-flex; align-items: center; gap: 6px; padding: 10px 18px; border-radius: 999px; cursor: pointer; color: var(--eb-ivory);
  font-family: "Poppins", sans-serif; font-size: 12px; letter-spacing: .14em; text-transform: uppercase;
  background: linear-gradient(135deg, var(--eb-maroon-mid), var(--eb-maroon)); border: 1.5px solid var(--eb-gold);
  box-shadow: 0 10px 24px -12px rgba(114,16,34,.6); transition: transform 250ms ease, filter 250ms ease, opacity 250ms ease;
}
.eb2-nav:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.08); }
.eb2-nav:disabled { opacity: .4; cursor: default; }
.eb2-nav:focus-visible, .eb2-dot:focus-visible { outline: 2px solid var(--eb-gold); outline-offset: 3px; }
.eb2-dots { display: flex; gap: 7px; align-items: center; }
.eb2-dot { height: 9px; width: 9px; padding: 0; border: 0; border-radius: 999px; cursor: pointer; background: #e2cfae; transition: all 300ms ease; }
.eb2-dot:hover { background: rgba(201,144,42,.8); }
.eb2-dot[aria-current="true"] { width: 28px; background: var(--eb-maroon); }
.eb2-skeleton { aspect-ratio: 1.43 / 1; max-width: 900px; margin: 0 auto; border-radius: 18px; background: linear-gradient(135deg, rgba(122,36,56,.12), rgba(201,144,42,.12)); }

@media (prefers-reduced-motion: reduce) { .eb2-foil, .eb2-gold, .eb2-cover-hint { animation: none !important; } .eb2-shift { transition: none; } }
`;

/* ---------------- Page shell (react-pageflip needs forwardRef pages) ---------------- */
const Page = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string; hard?: boolean }>(function Page(
  { children, className = "", hard },
  ref,
) {
  return (
    <div ref={ref} className={`eb2-page ${className}`} data-density={hard ? "hard" : "soft"}>
      {children}
    </div>
  );
});

function CoverCorner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path d="M3 57 V18 Q3 3 18 3 H57" strokeWidth="2" />
      <path d="M10 57 V22 Q10 10 22 10 H57" strokeWidth="1" opacity=".7" />
      <path d="M10 10 C20 18 28 20 38 14 C26 26 20 34 10 50" strokeWidth="1.4" />
      <circle cx="19" cy="19" r="3" fill="currentColor" stroke="none" />
      <circle cx="33" cy="10" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="10" cy="33" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Parents({ text }: { text: string }) {
  return <span>{text}</span>;
}

export function EventBook() {
  const events = weddingData.events as WeddingEvent[];
  const N = events.length;
  const TOTAL = 4 + 2 * N; // front cover + 2 intro pages + (photo + info) per event + back cover
  const LAST = TOTAL - 1;

  const bookRef = useRef<any>(null);
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []); // react-pageflip is client-only (avoids SSR errors)

  const api = () => bookRef.current?.pageFlip?.();
  const flipNext = useCallback(() => api()?.flipNext(), []);
  const flipPrev = useCallback(() => api()?.flipPrev(), []);
  const flipTo = useCallback((p: number) => api()?.flip(p), []);

  const getCalendarUrl = (e: WeddingEvent) =>
    `https://calendar.google.com/calendar/render?action=TEMPLATE` +
    `&text=${encodeURIComponent(e.name)}` +
    `&details=${encodeURIComponent(e.desc)}` +
    `&location=${encodeURIComponent(e.venue)}` +
    `&ctz=Asia%2FKolkata` +
    `&dates=${e.calendarStart}/${e.calendarEnd}`;

  /* Which "spread" is showing: -1 cover, 0 intro, 1..N events, N+1 back cover */
  const spread = page <= 0 ? -1 : page >= LAST ? N + 1 : Math.floor((page - 1) / 2);
  const label =
    spread === -1 ? "Cover" : spread === 0 ? "Welcome" : spread === N + 1 ? "The end" : `${events[spread - 1].name}, event ${spread} of ${N}`;

  /* The book is always a 2-page spread (phone too), so a closed book
     sits on the right (cover) or left (back); slide it to the centre. */
  const shift = page === 0 ? "-25%" : page >= LAST ? "25%" : "0%";

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); flipNext(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); flipPrev(); }
  };

  const pages: React.ReactElement[] = [];

  /* 0: FRONT COVER (burgundy leather) */
  pages.push(
    <Page key="cover" hard className="eb2-cover eb2-cover--front">
      <div className="eb2-pc">
        <span className="eb2-spine eb2-spine--l" /><span className="eb2-stitch eb2-stitch--l" />
        <CoverCorner className="eb2-cc eb2-cc--tl" /><CoverCorner className="eb2-cc eb2-cc--tr" />
        <CoverCorner className="eb2-cc eb2-cc--bl" /><CoverCorner className="eb2-cc eb2-cc--br" />
        <div className="eb2-cover-in">
          <div className="eb2-medal"><GaneshaOrnament className="w-[70%] h-[70%] text-[color:#f0d58a]" /></div>
          <h3 className="eb2-cover-title eb2-gold">Wedding<br />Functions</h3>
          <p className="eb2-cover-sub">Celebration Schedule</p>
          <p className="eb2-cover-names">
            {weddingData.couple.groom.name.split(" ")[0]} &amp; {weddingData.couple.bride.name.split(" ")[0]}
          </p>
          <p className="eb2-cover-hint">Tap or swipe to open →</p>
        </div>
      </div>
    </Page>,
  );

  /* 1: INTRO (left) */
  pages.push(
    <Page key="intro-l" className="eb2-paper">
      <div className="eb2-pc">
        <span className="eb2-frame" /><span className="eb2-gutter eb2-gutter--r" />
        <FloralCorner className="eb2-fl eb2-fl--tl" /><FloralCorner className="eb2-fl eb2-fl--bl" />
        <div className="eb2-inner" style={{ justifyContent: "center", gap: "2.6cqw" }}>
          <GaneshaOrnament className="w-[34cqw] h-[34cqw] text-[color:var(--eb-maroon)]" />
          <p className="eb2-deva">॥ श्री गणेशाय नमः ॥</p>
          <p className="eb2-h-script">With Joy &amp; Blessings</p>
          <OrnamentalDivider className="my-1 text-[color:var(--eb-gold)] scale-90" />
          <p className="eb2-intro-text">
            {N} celebrations of colour, music and tradition. Turn the page to discover each one, and we hope to see you at every one.
          </p>
          <p className="eb2-h-script" style={{ fontSize: "max(calc(18px * var(--f)), 7.5cqw)", color: "var(--eb-gold-deep)" }}>{weddingData.hashtag}</p>
        </div>
      </div>
    </Page>,
  );

  /* 2: CONTENTS (right) */
  pages.push(
    <Page key="intro-r" className="eb2-paper">
      <div className="eb2-pc">
        <span className="eb2-frame" /><span className="eb2-gutter eb2-gutter--l" />
        <FloralCorner className="eb2-fl eb2-fl--tr" /><FloralCorner className="eb2-fl eb2-fl--br" />
        <div className="eb2-inner" style={{ justifyContent: "center" }}>
          <p className="eb2-h-script">Our Celebrations</p>
          <OrnamentalDivider className="my-1 text-[color:var(--eb-gold)] scale-90" />
          <ul className="eb2-toc">
            {events.map((ev, i) => (
              <li key={ev.name}>
                <button type="button" className="eb2-toc-row" onClick={() => flipTo(3 + 2 * i)} aria-label={`Go to ${ev.name}`}>
                  <span className="eb2-toc-n">{pad(i + 1)}</span>
                  <span className="eb2-toc-name">{ev.name}</span>
                  <span className="eb2-toc-dots" />
                  <span className="eb2-toc-date">{ev.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Page>,
  );

  /* Per event: LEFT = photo, RIGHT = details */
  events.forEach((ev, i) => {
    const ex = extrasFor(ev);
    const style = { "--accent": ex.accent } as React.CSSProperties;
    pages.push(
      <Page key={`ev-${i}-photo`} className="eb2-paper">
        <div className="eb2-pc" style={style}>
          <span className="eb2-frame" /><span className="eb2-gutter eb2-gutter--r" />
          <FloralCorner className="eb2-fl eb2-fl--tl" /><FloralCorner className="eb2-fl eb2-fl--bl" />
          <div className="eb2-inner">
            <span className="eb2-badge">Event · {pad(i + 1)} / {pad(N)}</span>
            <div className="eb2-photo-wrap">
              <div className="eb2-photo">
                <div className="eb2-photo-in">
                  <img src={ev.image} alt={ev.name} loading="lazy" draggable={false} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                </div>
              </div>
              <span className="eb2-seal" aria-hidden="true">{pad(i + 1)}</span>
            </div>
            <p className="eb2-quote">{ev.desc}</p>
            <p className="eb2-pn">— {pad(3 + 2 * i)} —</p>
          </div>
        </div>
      </Page>,
    );
    pages.push(
      <Page key={`ev-${i}-info`} className="eb2-paper">
        <div className="eb2-pc" style={style}>
          <span className="eb2-frame" /><span className="eb2-gutter eb2-gutter--l" />
          <FloralCorner className="eb2-fl eb2-fl--tr" />
          <LotusFlourish className="eb2-lotus" />
          <div className="eb2-inner" style={{ paddingBottom: "27cqw" }}>
            <p className="eb2-yi">You are invited to</p>
            <h3 className="eb2-foil eb2-evname">{ev.name}</h3>
            <p className="eb2-date">{ev.label}</p>
            <OrnamentalDivider className="my-1 text-[color:var(--eb-gold)] scale-75" />
            <ul className="eb2-rows">
              <li className="eb2-row"><span className="eb2-ico"><Clock /></span><span><span className="eb2-lab">Time</span><span className="eb2-val">{ev.time}</span></span></li>
              <li className="eb2-row"><span className="eb2-ico"><MapPin /></span><span><span className="eb2-lab">Venue</span><span className="eb2-val"><Parents text={ev.venue} /></span></span></li>
              <li className="eb2-row"><span className="eb2-ico"><Palette /></span><span><span className="eb2-lab">Theme</span><span className="eb2-val">{ex.theme}</span></span></li>
              <li className="eb2-row"><span className="eb2-ico"><Shirt /></span><span><span className="eb2-lab">Dress code</span><span className="eb2-val">{ex.dress}</span></span></li>
            </ul>
            <div className="eb2-actions">
              <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer" className="eb2-btn eb2-btn--ghost"><MapPin /> Directions</a>
              <a href={getCalendarUrl(ev)} target="_blank" rel="noopener noreferrer" className="eb2-btn eb2-btn--solid"><Calendar /> Add to Calendar</a>
            </div>
            <p className="eb2-pn" style={{ position: "absolute", bottom: "4.6cqw", left: 0, right: 0, margin: 0, padding: 0, zIndex: 3 }}>— {pad(4 + 2 * i)} —</p>
          </div>
        </div>
      </Page>,
    );
  });

  /* LAST: BACK COVER */
  pages.push(
    <Page key="back" hard className="eb2-cover eb2-cover--back">
      <div className="eb2-pc">
        <span className="eb2-spine eb2-spine--r" /><span className="eb2-stitch eb2-stitch--r" />
        <CoverCorner className="eb2-cc eb2-cc--tl" /><CoverCorner className="eb2-cc eb2-cc--tr" />
        <CoverCorner className="eb2-cc eb2-cc--bl" /><CoverCorner className="eb2-cc eb2-cc--br" />
        <div className="eb2-cover-in">
          <div className="eb2-medal"><span className="eb2-script eb2-gold" style={{ fontSize: "10cqw", lineHeight: 1 }}>
            {weddingData.couple.groom.name[0]}&amp;{weddingData.couple.bride.name[0]}
          </span></div>
          <h3 className="eb2-cover-title eb2-gold" style={{ fontSize: "max(calc(34px * var(--f)), 15cqw)" }}>Thank You</h3>
          <p className="eb2-cover-sub">for celebrating with us</p>
          <p className="eb2-cover-names">{weddingData.hashtag}</p>
        </div>
      </div>
    </Page>,
  );

  return (
    <section id="functions" className="eb2-root max-w-5xl mx-auto px-2 sm:px-4 py-14 sm:py-24 text-center" aria-labelledby="events-heading">
      <style>{EB_CSS}</style>

      <p className="eb2-script text-3xl sm:text-4xl text-[color:var(--eb-rose)] leading-none">Celebration Schedule</p>
      <h2 id="events-heading" className="eb2-foil text-4xl sm:text-6xl mt-2 mb-3">Wedding Functions</h2>
      <p className="eb2-disp italic text-lg sm:text-xl text-[color:var(--eb-muted)] max-w-md mx-auto mb-10">
        Open the book and turn the pages. Every celebration, one by one.
      </p>

      <div className="eb2-stage" tabIndex={0} onKeyDown={onKey} aria-label="Wedding functions book. Use the arrow keys to turn pages.">
        {mounted ? (
          <div className="eb2-shift" style={{ transform: `translateX(${shift})` }}>
            <FlipBook
              ref={bookRef}
              width={400}
              height={560}
              size="stretch"
              minWidth={140}
              maxWidth={520}
              minHeight={196}
              maxHeight={730}
              maxShadowOpacity={0.55}
              drawShadow
              showCover
              usePortrait={false}
              mobileScrollSupport
              flippingTime={reducedMotion ? 1 : FLIP_MS}
              swipeDistance={30}
              clickEventForward
              useMouseEvents
              showPageCorners
              autoSize
              startPage={0}
              onFlip={(e: { data: number }) => setPage(e.data)}
              className="eb2-book"
              style={{}}
            >
              {pages}
            </FlipBook>
          </div>
        ) : (
          <div className="eb2-skeleton" aria-hidden="true" />
        )}
      </div>

      {/* Controls */}
      <div className="eb2-ctrl">
        <button type="button" className="eb2-nav" onClick={flipPrev} disabled={page === 0} aria-label="Previous page">
          <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Prev
        </button>
        <div className="eb2-dots" role="group" aria-label="Jump to a celebration">
          {events.map((ev, i) => (
            <button key={ev.name} type="button" className="eb2-dot" aria-label={`Go to ${ev.name}`} aria-current={spread === i + 1} onClick={() => flipTo(3 + 2 * i)} />
          ))}
        </div>
        <button type="button" className="eb2-nav" onClick={flipNext} disabled={page >= LAST} aria-label="Next page">
          Next <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <p className="eb2-body text-[11px] tracking-[0.2em] uppercase text-[color:var(--eb-gold-deep)] mt-4" aria-live="polite">{label}</p>
      <p className="eb2-disp italic text-base text-[color:var(--eb-muted)] mt-1">Click, drag or swipe the pages to turn them</p>

      <OrnamentalDivider className="mx-auto my-10 text-[color:var(--eb-gold)]" />
    </section>
  );
}
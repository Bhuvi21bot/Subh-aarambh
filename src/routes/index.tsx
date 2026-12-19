// src/routes/index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { weddingData } from "@/data/weddingData";
import { Loader } from "@/components/Loader";
import { IntroVideo } from "@/components/IntroVideo";
import HeroCover from "@/components/HeroCover";
import { ZigZagDivider } from "@/components/ZigZagDivider";
import { Invitation } from "@/components/Invitation";
import { MeetCouple } from "@/components/MeetCouple";
import { SaveTheDate } from "@/components/SaveTheDate";
import { PhotoGallery } from "@/components/PhotoGallery";
import { EventBook } from "@/components/WeddingFunctions/EventBook";
import { Closing } from "@/components/Closing";
import { Petals } from "@/components/Petals";
import { MusicToggle } from "@/components/MusicToggle";
import { useLenis } from "@/hooks/useLenis";

const TITLE = `Shubh Aarambh | ${weddingData.couple.bride.name} & ${weddingData.couple.groom.name}`;
const DESCRIPTION = `Join ${weddingData.couple.bride.name} and ${weddingData.couple.groom.name} for a royal Indian wedding celebration at ${weddingData.venue}.`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "theme-color", content: "#6B1F33" },
      { name: "color-scheme", content: "light" },
      // viewport-fit=cover lets the hero fill the whole phone screen
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    ],
  }),
  component: InvitationPage,
});

/* ------------------------------------------------------------------ */
/* Page-level extras (kept in this file)                               */
/* ------------------------------------------------------------------ */

const NAV_ITEMS: Array<{ id: string; label: string }> = [
  { id: "invitation", label: "Invitation" },
  { id: "couple", label: "The Couple" },
  { id: "save-the-date", label: "Save the Date" },
  { id: "memories", label: "Memories" },
  { id: "functions", label: "Functions" },
];

const PAGE_CSS = `
.pg-shell { background-color: transparent; }

.sn-nav { position: fixed; right: 18px; top: 50%; transform: translateY(-50%); display: none; flex-direction: column; gap: 14px; }
@media (min-width: 1024px) { .sn-nav { display: flex; } }
.sn-btn { position: relative; display: block; width: 12px; height: 12px; padding: 0; border-radius: 999px; cursor: pointer;
  background: rgba(201,162,74,.35); border: 1.5px solid #c9a24a; transition: transform 300ms ease, background 300ms ease; }
.sn-btn:hover { transform: scale(1.3); }
.sn-btn[aria-current="true"] { background: #6b1f33; transform: scale(1.35); }
.sn-btn:focus-visible { outline: 2px solid #8a6508; outline-offset: 3px; }
.sn-btn span { position: absolute; right: 26px; top: 50%; transform: translateY(-50%) translateX(6px); white-space: nowrap; opacity: 0; pointer-events: none;
  padding: 3px 12px; border-radius: 999px; font: 500 11px/1.4 "Poppins", sans-serif; letter-spacing: .12em; color: #fffdf8; background: #6b1f33;
  border: 1px solid #c9a24a; transition: all 250ms ease; }
.sn-btn:hover span, .sn-btn:focus-visible span { opacity: 1; transform: translateY(-50%); }

.bb-band { overflow: hidden; padding: 14px 0; color: #fffdf8; border-block: 1.5px solid #c9a24a;
  background: linear-gradient(90deg, #6b1f33, #8b3a4b 50%, #6b1f33); box-shadow: 0 10px 24px -14px rgba(114,16,34,.7); }
.bb-track { display: flex; width: max-content; animation: bb-scroll 38s linear infinite; }
.bb-band:hover .bb-track { animation-play-state: paused; }
.bb-item { display: inline-flex; align-items: center; gap: 22px; padding-right: 22px; white-space: nowrap;
  font-family: "Cormorant Garamond", serif; font-size: 22px; letter-spacing: .08em; }
.bb-item b { font-weight: 500; color: #f0d58a; }
.bb-item .bb-deva { font-family: "Noto Serif Devanagari", serif; font-size: 18px; }
@keyframes bb-scroll { to { transform: translateX(-50%); } }

.skip-link { position: absolute; left: 12px; top: -60px; z-index: 100; padding: 8px 16px; border-radius: 999px; background: #6b1f33; color: #fffdf8; transition: top 200ms ease; }
.skip-link:focus { top: 12px; }

@media (prefers-reduced-motion: reduce) { .bb-track { animation: none; } }
`;

function SectionNav() {
  const [active, setActive] = useState<string>("");
  const [items, setItems] = useState(NAV_ITEMS);

  useEffect(() => {
    // Only show dots for sections that actually exist on the page
    const present = NAV_ITEMS.filter((n) => document.getElementById(n.id));
    setItems(present);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    present.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="sn-nav" aria-label="Jump to section">
      {items.map((n) => (
        <button
          key={n.id}
          type="button"
          className="sn-btn"
          aria-label={n.label}
          aria-current={active === n.id}
          onClick={() =>
            document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          <span>{n.label}</span>
        </button>
      ))}
    </nav>
  );
}

function BlessingBand() {
  const phrase = (
    <span className="bb-item" aria-hidden="true">
      <span className="bb-deva">॥ शुभ विवाह ॥</span>
      <b>✦</b>
      <span>Shubh Aarambh</span>
      <b>✦</b>
      <span>
        {weddingData.couple.bride.name.split(" ")[0]} &amp;{" "}
        {weddingData.couple.groom.name.split(" ")[0]}
      </span>
      <b>✦</b>
      <span>{weddingData.hashtag}</span>
      <b>✦</b>
      <span>{weddingData.venue}</span>
      <b>✦</b>
    </span>
  );
  return (
    <div className="bb-band" role="presentation">
      <div className="bb-track">
        {phrase}
        {phrase}
        {phrase}
        {phrase}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function InvitationPage() {
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  // Always start from the top (hero page + card opening video) on reload/revisit
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    resetScroll();
    window.addEventListener("load", resetScroll);
    window.addEventListener("pageshow", resetScroll);
    return () => {
      window.removeEventListener("load", resetScroll);
      window.removeEventListener("pageshow", resetScroll);
    };
  }, []);

  const ready = loadingComplete && introComplete;

  // Smooth scroll via Lenis synced with GSAP
  useLenis(ready);

  // SAFETY NET: once loader + intro are both finished, force-release every
  // scroll lock. Loader / IntroVideo cleanups can race each other and leave
  // `overflow: hidden` on <html>/<body>, which freezes scrolling on phones.
  useEffect(() => {
    if (!ready) return;
    const unlock = () => {
      const html = document.documentElement;
      const body = document.body;
      html.style.overflow = "";
      body.style.overflow = "";
      html.style.position = "";
      body.style.position = "";
      html.style.height = "";
      body.style.height = "";
      html.style.touchAction = "";
      body.style.touchAction = "";
    };
    unlock();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // run once more after the exit animation / any late cleanups
    const t = window.setTimeout(unlock, 900);
    return () => window.clearTimeout(t);
  }, [ready]);

  return (
    // `isolate` makes a stacking context so the petal layer (z-0) sits BEHIND <main> (z-10).
    // NOTE: no `overflow-y-auto` here. It turned this wrapper into its own scroll
    // container, so the phone's page scroll (and Lenis) had nothing to scroll.
    <div className="invite-page pg-shell relative isolate selection:bg-champagne selection:text-maroon">
      <style>{PAGE_CSS}</style>

      <a href="#invitation" className="skip-link">
        Skip to the invitation
      </a>

      {/* 0) Loader */}
      {!loadingComplete && <Loader onComplete={() => setLoadingComplete(true)} />}

      {/* 0.5) Intro Video mounted immediately so first frame is ready right after Loader */}
      {!introComplete && <IntroVideo onComplete={() => setIntroComplete(true)} />}

      {/* Rose petals: background layer only (z-0), never over content */}
      <Petals count={18} />

      {/* Fixed UI that must stay above content */}
      <div className="relative z-50">
        <MusicToggle src={weddingData.music} />
        <SectionNav />
      </div>

      {/* All content sits above the petals */}
      <main className="relative z-10">
        {/* 1) Hero */}
        <HeroCover />

        {/* 2) Invitation: unrolling royal scroll */}
        <Invitation />

        {/* 3) Meet the couple */}
        <MeetCouple />

        {/* 4) Save the date */}
        <SaveTheDate />

        {/* 5) Photo memories + lightbox */}
        <PhotoGallery />

        {/* 6) Wedding functions (book) */}
        <EventBook />

        {/* 7) Closing */}
        <Closing />
      </main>
    </div>
  );
}

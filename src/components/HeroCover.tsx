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
`;

/**
 * Full-screen HeroCover: video fills the screen (object-cover), couple names float
 * over the sky area, and a button scrolls down to the invitation.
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40"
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

      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-10 flex justify-center">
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
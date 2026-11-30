// src/components/HeroCover.tsx
import React from "react";
import { ChevronDown } from "lucide-react";
import { weddingData } from "@/data/weddingData";

const HERO_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Great+Vibes&display=swap');

.hero-royal-script {
  font-family: "Great Vibes", "Cormorant Garamond", cursive;
  font-weight: 400;
}

.hero-royal-subtitle {
  font-family: "Cormorant Garamond", serif;
}

.hero-royal-name {
  background: linear-gradient(110deg, #fffdf8 0%, #f5e1a4 35%, #fffdf8 50%, #e5c158 75%, #fffdf8 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  filter: drop-shadow(0 4px 16px rgba(40, 10, 18, 0.75));
  animation: hero-fade-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards,
             hero-float 6s ease-in-out 1.4s infinite,
             hero-shimmer 8s ease-in-out infinite;
}

@keyframes hero-fade-in {
  0% {
    opacity: 0;
    transform: translateY(24px) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes hero-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes hero-shimmer {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-royal-name {
    animation: none;
    -webkit-text-fill-color: #fffdf8;
    color: #fffdf8;
  }
}
`;

/**
 * Full-screen HeroCover displaying the intro video as the main hero section,
 * with royal cursive couple names floating over the video and a button to scroll down.
 */
export function HeroCover() {
  const scrollToInvitation = () => {
    document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
      
        <style>{HERO_CSS}</style>

        <video
          src="/videos/hero-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />

        {/* Subtle vignette for text legibility without hiding the video */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40"
          aria-hidden="true"
        />

        {/* Floating royal cursive couple names */}
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
          <p className="hero-royal-subtitle text-xs sm:text-sm uppercase tracking-[0.4em] text-[#f5e1a4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] mb-2 sm:mb-3">
            The Wedding Invitation Of
          </p>
          <h1 className="hero-royal-name hero-royal-script text-5xl sm:text-7xl md:text-8xl leading-[1.15] px-2">
            {weddingData.couple.groom.name}
            <span className="block text-3xl sm:text-5xl my-1 sm:my-2">&amp;</span>
            {weddingData.couple.bride.name}
          </h1>
        </div>

        {/* Scroll button */}
        <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
          <button
            type="button"
            onClick={scrollToInvitation}
            className="inline-flex flex-col items-center gap-1.5 px-6 py-2.5 rounded-full bg-black/25 border-white/30 text-white/95 hover:bg-black/40"
            aria-label="Scroll to invitation"
          >
            <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
          </button>
        </div>

        {/* Paper tear transition */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none" aria-hidden="true">
          <svg viewBox="0 0 120 30" preserveAspectRatio="none" className="w-full h-8">
            <path d="M0,30 C30,0 90,0 120,30 L120,0 L0,0 Z" fill="currentColor" className="text-white" />
          </svg>
        </div>
      </header>
    
      <style>{HERO_CSS}</style>

      <video
        src="/videos/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />

      {/* Subtle vignette for text legibility without hiding the video */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/40"
        aria-hidden="true"
      />

      {/* Floating royal cursive couple names */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <p className="hero-royal-subtitle text-xs sm:text-sm uppercase tracking-[0.4em] text-[#f5e1a4] drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)] mb-2 sm:mb-3">
          The Wedding Invitation Of
        </p>
        <h1 className="hero-royal-name hero-royal-script text-5xl sm:text-7xl md:text-8xl leading-[1.15] px-2">
          {weddingData.couple.groom.name}
          <span className="block text-3xl sm:text-5xl my-1 sm:my-2">&amp;</span>
          {weddingData.couple.bride.name}
        </h1>
      </div>

      <div className="absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <button
          type="button"
          onClick={scrollToInvitation}
          className="inline-flex flex-col items-center gap-1.5 px-6 py-2.5 rounded-full bg-black/25 border-white/30 text-white/95 hover:bg-black/40"
          aria-label="Scroll to invitation"
        >

          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export default HeroCover;

// src/components/Invitation.tsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { weddingData } from "@/data/weddingData";
import { GaneshaOrnament, CornerOrnament, OrnamentalDivider } from "./Ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Invitation() {
  const containerRef = useRef<HTMLElement>(null);
  const ganeshaRef = useRef<HTMLDivElement>(null);
  const shlokaRef = useRef<HTMLParagraphElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Ganesha Entrance: scale & fade in
      if (ganeshaRef.current) {
        gsap.fromTo(
          ganeshaRef.current,
          { scale: 0.75, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      }

      // Shloka progressive line reveal
      if (shlokaRef.current) {
        gsap.fromTo(
          shlokaRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: shlokaRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      }

      // Staggered reveal of invitation text
      if (textGroupRef.current) {
        gsap.fromTo(
          textGroupRef.current.children,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textGroupRef.current,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      id="invitation"
      className="relative max-w-3xl mx-auto my-12 sm:my-20 p-6 sm:p-12 bg-surface border border-border shadow-2 rounded-2xl text-center paper-texture"
      aria-labelledby="invitation-heading"
    >
      {/* Auspicious corner ornaments */}
      <CornerOrnament
        position="top-left"
        className="absolute top-3 left-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="top-right"
        className="absolute top-3 right-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="bottom-left"
        className="absolute bottom-3 left-3 w-10 h-10 sm:w-14 sm:h-14"
      />
      <CornerOrnament
        position="bottom-right"
        className="absolute bottom-3 right-3 w-10 h-10 sm:w-14 sm:h-14"
      />

      {/* Ganesha Emblem */}
      <div ref={ganeshaRef} className="flex justify-center mb-4 will-change-transform">
        <GaneshaOrnament className="w-16 h-16 sm:w-20 sm:h-20 text-antique-gold" />
      </div>

      {/* Sacred Devanagari Shloka */}
      <p
        ref={shlokaRef}
        className="font-devanagari text-base sm:text-lg text-maroon-deep font-semibold leading-relaxed whitespace-pre-line tracking-wide mb-6 will-change-transform"
        lang="sa"
      >
        {weddingData.shloka}
      </p>

      <OrnamentalDivider className="mx-auto my-2" />

      {/* Text Group */}
      <div ref={textGroupRef} className="space-y-3">
        <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-text-muted mt-4">
          With the blessings of our ancestors and family
        </p>
        <p className="font-display text-lg sm:text-xl text-text font-medium">
          {weddingData.couple.groom.parents}
        </p>

        <p className="font-body text-sm sm:text-base text-text-muted max-w-lg mx-auto py-2 leading-relaxed">
          Cordially request the honor of your presence at the wedding celebration of our beloved son
        </p>

        {/* Couple Names */}
        <div className="py-2">
          <h2
            id="invitation-heading"
            className="font-ceremony text-3xl sm:text-5xl font-bold gold-foil-text"
          >
            {weddingData.couple.groom.name}
          </h2>
          <span className="font-display italic text-2xl text-antique-gold my-1 block">&amp;</span>
          <h2 className="font-ceremony text-3xl sm:text-5xl font-bold gold-foil-text">
            {weddingData.couple.bride.name}
          </h2>
        </div>

        <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-text-muted">
          Daughter of
        </p>
        <p className="font-display text-lg sm:text-xl text-text font-medium">
          {weddingData.couple.bride.parents}
        </p>

        {/* Hashtag */}
        <div className="mt-8 pt-4 border-t border-border/60">
          <span className="font-body text-sm font-semibold tracking-widest text-maroon">
            {weddingData.hashtag}
          </span>
        </div>
      </div>
    </section>
  );
}

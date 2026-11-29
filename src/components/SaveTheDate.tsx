// src/components/SaveTheDate.tsx
import React, { useState, useRef, useEffect } from "react";
import { weddingData } from "@/data/weddingData";
import { useCountdown } from "@/hooks/useCountdown";
import { WaxSealOrnament, OrnamentalDivider } from "./Ornaments";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SaveTheDate() {
  const [revealed, setRevealed] = useState(false);
  const countdown = useCountdown(weddingData.weddingDate);
  const sealRef = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  // Instant reveal if reduced motion is requested
  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
    }
  }, [reducedMotion]);

  const onPointerDown = (e: React.PointerEvent) => {
    startY.current = e.clientY;
    sealRef.current?.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (startY.current === null || !sealRef.current) return;
    const dy = Math.max(0, e.clientY - startY.current);
    // Rubber-band resistance
    const resisted = dy * 0.6;
    sealRef.current.style.transform = `translate3d(0, ${resisted}px, 0)`;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (startY.current === null || !sealRef.current) return;
    const dy = e.clientY - startY.current;
    startY.current = null;
    if (dy > 120) {
      setRevealed(true);
    } else {
      sealRef.current.style.transform = "translate3d(0, 0, 0)";
      sealRef.current.style.transition = "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)";
      setTimeout(() => {
        if (sealRef.current) sealRef.current.style.transition = "";
      }, 500);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (["Enter", " ", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      setRevealed(true);
    }
  };

  return (
    <section
      id="save-the-date"
      className="max-w-3xl mx-auto px-4 py-12 sm:py-20 text-center"
      aria-labelledby="std-heading"
    >
      <p className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
        A Little Surprise
      </p>
      <h2
        id="std-heading"
        className="font-display text-3xl sm:text-5xl text-maroon-deep font-semibold mt-1 mb-2"
      >
        Save The Date
      </h2>
      <p className="font-body text-sm sm:text-base text-text-muted max-w-md mx-auto mb-8">
        Behind this seal lies a date that will begin our forever. Pull down to discover our special
        day.
      </p>

      {/* Hanging seal interactive area */}
      <div className="relative min-h-[320px] flex flex-col items-center justify-center p-6 bg-surface border border-border shadow-2 rounded-2xl paper-texture overflow-hidden">
        {!revealed ? (
          <div className="flex flex-col items-center py-6">
            {/* Hanging Ribbon */}
            <div className="w-1.5 h-16 bg-gradient-to-b from-antique-gold via-antique-gold/80 to-maroon rounded-full mb-1 shadow-sm" />

            {/* Draggable Wax Seal Button */}
            <button
              ref={sealRef}
              type="button"
              role="button"
              aria-label="Reveal the wedding date"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onKeyDown={onKeyDown}
              className="touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-antique-gold rounded-full p-2 hover:scale-105 transition-transform"
            >
              <WaxSealOrnament className="w-24 h-24 sm:w-28 sm:h-28" />
            </button>

            <p className="font-body text-xs uppercase tracking-widest text-text-muted mt-4 animate-bounce">
              Pull Down to Reveal ↓
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-4 w-full animate-fadeIn transition-opacity duration-700">
            <span className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
              We're Getting Married
            </span>
            <h3 className="font-ceremony text-3xl sm:text-4xl font-bold text-maroon-deep mt-1">
              Mon, 15 Feb 2027
            </h3>
            <p className="font-body text-sm sm:text-base text-text-muted mt-1">
              7:00 PM · {weddingData.venue}
            </p>

            <OrnamentalDivider className="my-4" />

            {/* Countdown Grid with Ornate Flip Box styling */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-md mt-2" aria-live="off">
              {[
                { label: "Days", val: countdown.days },
                { label: "Hours", val: countdown.hours },
                { label: "Minutes", val: countdown.minutes },
                { label: "Seconds", val: countdown.seconds },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center justify-center p-3 rounded-xl border border-antique-gold/40 bg-champagne/20 shadow-1 transition-transform"
                >
                  <span className="font-display text-2xl sm:text-4xl font-semibold text-maroon-deep tabular-nums">
                    {String(item.val).padStart(2, "0")}
                  </span>
                  <span className="font-body text-[10px] sm:text-xs uppercase tracking-wider text-text-muted mt-0.5">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Accessible screen reader live summary */}
            <span className="sr-only" role="status">
              {countdown.done
                ? "The wedding celebration is today!"
                : `${countdown.days} days, ${countdown.hours} hours, and ${countdown.minutes} minutes remaining.`}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

// src/components/ConfettiPoppers.tsx
// Gold-maroon confetti burst for the Save the Date reveal.
// Renders a fixed overlay with ~90 particles that burst from centre
// using GSAP staggered animations, then cleans itself up.
import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ---- palette matching design tokens ---- */
const COLORS = [
  "#B8860B", // antique gold
  "#D9B96A", // gold-soft
  "#8B3A4B", // maroon
  "#6B1F33", // maroon-deep
  "#C97B84", // rose
  "#F3E7D3", // champagne
  "#FFFDF8", // ivory
  "#E0B84F", // bright gold
];

type Shape = "rect" | "circle" | "ribbon";

interface Particle {
  id: number;
  color: string;
  shape: Shape;
  x: number; // vw %
  y: number; // vh %
  w: number;
  h: number;
  rot: number;
}

function seededRnd(n: number) {
  const x = Math.sin(n + 1) * 43758.5453;
  return x - Math.floor(x);
}

const SHAPES: Shape[] = ["rect", "circle", "ribbon"];
const PARTICLE_COUNT = 90;

const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
  id: i,
  color: COLORS[i % COLORS.length],
  shape: SHAPES[i % SHAPES.length],
  x: 50 + (seededRnd(i * 1.3) - 0.5) * 2, // start near centre
  y: 50 + (seededRnd(i * 2.7) - 0.5) * 2,
  w: 6 + seededRnd(i * 3.1) * 10,
  h: 4 + seededRnd(i * 5.9) * 8,
  rot: seededRnd(i * 7.1) * 360,
}));

interface ConfettiPoppersProps {
  active: boolean;
  onDone?: () => void;
}

export function ConfettiPoppers({ active, onDone }: ConfettiPoppersProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!active || reduced) {
      if (active && reduced && onDone) onDone();
      return;
    }

    let gsap: (typeof import("gsap"))["gsap"] | null = null;

    async function burst() {
      const mod = await import("gsap");
      gsap = mod.gsap;
      const container = containerRef.current;
      if (!container) return;

      const els = container.querySelectorAll<HTMLElement>(".cp-particle");

      gsap.set(els, { opacity: 0, scale: 0, x: 0, y: 0, rotation: 0 });

      gsap.to(els, {
        duration: 1.1,
        opacity: (i) => 0.8 + seededRnd(i * 1.9) * 0.2,
        scale: (i) => 0.6 + seededRnd(i * 2.3) * 1.4,
        x: (i) => (seededRnd(i * 4.1) - 0.5) * window.innerWidth * 1.4,
        y: (i) => -(30 + seededRnd(i * 3.7) * window.innerHeight * 0.9),
        rotation: (i) => (seededRnd(i * 5.3) - 0.5) * 720,
        ease: "power3.out",
        stagger: { amount: 0.4, from: "center" },
        onComplete: () => {
          // Fade out after burst
          gsap!.to(els, {
            duration: 0.9,
            opacity: 0,
            y: (i, el) =>
              parseFloat(el.style.transform?.match(/translateY\(([^)]+)\)/)?.[1] ?? "0") + 120,
            ease: "power1.in",
            stagger: { amount: 0.6 },
            onComplete: () => {
              onDone?.();
            },
          });
        },
      });
    }

    burst();
  }, [active, reduced, onDone]);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="cp-particle"
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.w,
            height: p.shape === "circle" ? p.w : p.h,
            backgroundColor: p.color,
            borderRadius: p.shape === "circle" ? "50%" : p.shape === "ribbon" ? "2px" : "1px",
            willChange: "transform, opacity",
            transform: `rotate(${p.rot}deg)`,
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

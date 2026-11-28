// src/components/Petals.tsx
import React, { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Petals({ count = 16 }: { count?: number }) {
  const reducedMotion = useReducedMotion();

  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${(i * 100) / count + Math.sin(i * 99) * 5}%`,
      size: 14 + (i % 5) * 4,
      duration: `${7 + (i % 6) * 1.5}s`,
      delay: `${-(i % 8) * 1.2}s`,
      sway: `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 10)}px`,
    }));
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal-particle absolute top-[-40px] select-none block"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            animation: `fallSway ${p.duration} linear infinite`,
            animationDelay: p.delay,
            transformOrigin: "center",
          }}
        >
          <svg
            viewBox="0 0 24 30"
            fill="none"
            className="w-full h-full text-rose opacity-70 drop-shadow-sm"
          >
            <path
              d="M12 2 C18 8, 22 18, 12 28 C2 18, 6 8, 12 2 Z"
              fill="currentColor"
              fillOpacity="0.8"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

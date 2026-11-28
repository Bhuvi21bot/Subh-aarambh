// src/components/Loader.tsx
import React, { useEffect, useState } from "react";
import { GaneshaOrnament } from "./Ornaments";

interface LoaderProps {
  onComplete: () => void;
}

export function Loader({ onComplete }: LoaderProps) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Lock scroll during load
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            document.body.style.overflow = "";
            onComplete();
          }, 400);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg text-maroon transition-opacity duration-700 pointer-events-auto"
      style={{ opacity: percent === 100 ? 0 : 1 }}
      aria-label="Loading assets"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="relative mb-6">
        <GaneshaOrnament className="w-24 h-24 text-antique-gold animate-pulse" />
        <span className="absolute -bottom-2 -right-2 text-xl text-antique-gold animate-spin [animation-duration:6s] select-none">
          ✿
        </span>
      </div>
      <p className="font-display text-4xl font-semibold tracking-wider text-maroon-deep">
        {percent}%
      </p>
      <p className="font-body text-xs tracking-widest uppercase text-text-muted mt-2">
        Loading assets…
      </p>
    </div>
  );
}

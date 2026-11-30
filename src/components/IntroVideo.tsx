// src/components/IntroVideo.tsx
import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface IntroVideoProps {
  onComplete: () => void;
}

export function IntroVideo({ onComplete }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const reducedMotion = useReducedMotion();

  // Lock body scroll while intro video is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const finishIntro = () => {
    if (isExiting) return;
    // Restore body scroll before exiting
    document.body.style.overflow = '';
    setIsExiting(true);
    setTimeout(
      () => {
        onComplete();
      },
      reducedMotion ? 150 : 700,
    );
  };

  const handleTapToReveal = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => finishIntro());
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleTapToReveal();
    }
  };

  return (
    <div
      role={isPlaying ? undefined : "button"}
      tabIndex={isPlaying ? -1 : 0}
      aria-label={isPlaying ? "Wedding invitation intro video" : "Tap to reveal wedding invitation"}
      onClick={!isPlaying ? handleTapToReveal : undefined}
      onKeyDown={!isPlaying ? handleKeyDown : undefined}
      className={`fixed inset-0 z-[90] w-screen h-screen overflow-hidden bg-transparent transition-all duration-700 ease-out ${
        !isPlaying ? "cursor-pointer" : ""
      } ${isExiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"}`}
    >
      <video
        ref={videoRef}
        src="/videos/intro-video.mp4"
        playsInline
        preload="auto"
        onEnded={finishIntro}
        className="w-full h-full object-contain object-center"
      />
    </div>
  );
}

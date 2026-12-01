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

  // Lock scroll on both html and body while the intro is active
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, []);

  const finishIntro = () => {
    if (isExiting) return;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    setIsExiting(true);
    setTimeout(() => onComplete(), reducedMotion ? 150 : 700);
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
      className={`fixed inset-0 z-[90] h-[100dvh] w-full overflow-hidden bg-black transition-all duration-700 ease-out ${
        !isPlaying ? "cursor-pointer" : ""
      } ${isExiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"}`}
    >
      <video
        ref={videoRef}
        playsInline
        preload="auto"
        onEnded={finishIntro}
        onError={finishIntro}
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        {/* Optional portrait version for phones: remove this line if you don't have the file */}
        <source src="/videos/intro-mobile.mp4" media="(max-width: 639px)" type="video/mp4" />
        <source src="/videos/intro-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
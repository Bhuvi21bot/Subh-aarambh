// src/components/MusicToggle.tsx
import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface MusicToggleProps {
  src: string;
}

export function MusicToggle({ src }: MusicToggleProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audioRef.current = audio;

    // Check saved preference
    try {
      const savedMute = localStorage.getItem("wedding_music_muted");
      if (savedMute === "true") {
        setIsPlaying(false);
      }
    } catch {
      // ignore
    }

    // Auto gesture listener for first user interaction (browser policy)
    const handleFirstGesture = () => {
      try {
        const savedMute = localStorage.getItem("wedding_music_muted");
        if (savedMute !== "true" && audioRef.current && audioRef.current.paused) {
          audioRef.current
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        }
      } catch {
        // ignore
      }
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };

    window.addEventListener("pointerdown", handleFirstGesture, { once: true });
    window.addEventListener("keydown", handleFirstGesture, { once: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      audio.pause();
      audio.src = "";
    };
  }, [src]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      try {
        localStorage.setItem("wedding_music_muted", "true");
      } catch {
        /* ignore local storage error */
      }
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          try {
            localStorage.setItem("wedding_music_muted", "false");
          } catch {
            /* ignore local storage error */
          }
        })
        .catch(() => {});
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-12 h-12 rounded-full border-2 border-antique-gold bg-surface text-maroon shadow-3 hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-antique-gold"
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      title={isPlaying ? "Mute music" : "Play music"}
    >
      {isPlaying ? (
        <div className="flex items-end justify-center gap-[3px] h-4 w-4" aria-hidden="true">
          <span
            className="w-1 bg-maroon rounded-full animate-bounce [animation-duration:600ms]"
            style={{ height: "60%" }}
          />
          <span
            className="w-1 bg-maroon rounded-full animate-bounce [animation-duration:800ms]"
            style={{ height: "100%" }}
          />
          <span
            className="w-1 bg-maroon rounded-full animate-bounce [animation-duration:500ms]"
            style={{ height: "40%" }}
          />
        </div>
      ) : (
        <VolumeX className="w-5 h-5 text-text-muted" aria-hidden="true" />
      )}
    </button>
  );
}

// src/components/WeddingFunctions/EventBook.tsx
import React, { useState, useEffect, useRef } from "react";
import { Calendar, MapPin, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { weddingData, WeddingEvent } from "@/data/weddingData";
import { GaneshaOrnament, OrnamentalDivider } from "../Ornaments";

export function EventBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const events = weddingData.events;
  const currentEvent = events[currentIndex];

  const handleNext = () => {
    if (currentIndex < events.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsOpen(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setIsOpen(false);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, events.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (diff > 50) {
      handlePrev();
    } else if (diff < -50) {
      handleNext();
    }
  };

  const getCalendarUrl = (e: WeddingEvent) => {
    return (
      `https://calendar.google.com/calendar/render?action=TEMPLATE` +
      `&text=${encodeURIComponent(e.name)}` +
      `&details=${encodeURIComponent(e.desc)}` +
      `&location=${encodeURIComponent(e.venue)}` +
      `&ctz=Asia%2FKolkata` +
      `&dates=${e.calendarStart}/${e.calendarEnd}`
    );
  };

  return (
    <section
      id="functions"
      className="max-w-4xl mx-auto px-4 py-12 sm:py-20 text-center"
      aria-labelledby="events-heading"
    >
      <p className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium">
        Celebration Schedule
      </p>
      <h2
        id="events-heading"
        className="font-display text-3xl sm:text-5xl text-maroon-deep font-semibold mt-1 mb-2"
      >
        Wedding Functions
      </h2>
      <p className="font-body text-sm sm:text-base text-text-muted max-w-md mx-auto mb-10">
        We would love to see you at each auspicious celebration.
      </p>

      {/* Book Experience Container with 3D Perspective */}
      <div
        className="book-scene relative max-w-2xl mx-auto bg-surface border border-border rounded-2xl shadow-2 p-6 sm:p-10 paper-texture [perspective:1400px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {!isOpen ? (
          /* Closed Cover */
          <div className="flex flex-col items-center py-8">
            <GaneshaOrnament className="w-20 h-20 text-antique-gold mb-4" />
            <span className="text-antique-gold text-xl">❦</span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-maroon-deep mt-2">
              Wedding Functions
            </h3>
            <p className="font-body text-sm text-text-muted max-w-xs mt-2">
              Six days of joy, colors, and sacred traditions.
            </p>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-2 mt-8 px-6 py-2.5 rounded-full bg-maroon text-bg font-body text-xs sm:text-sm uppercase tracking-wider shadow-2 hover:bg-maroon-deep transition-all focus-visible:outline-2 focus-visible:outline-antique-gold"
            >
              <BookOpen className="w-4 h-4 text-antique-gold" aria-hidden="true" />
              <span>Tap the cover to open</span>
            </button>
          </div>
        ) : (
          /* Open Spread (Single or Split) */
          <div className="flex flex-col animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-left">
              {/* Left Page: Photo & Event Counter */}
              <div className="flex flex-col items-center md:items-start">
                <span className="font-body text-xs uppercase tracking-widest text-antique-gold font-medium mb-2">
                  Event · {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(events.length).padStart(2, "0")}
                </span>
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-antique-gold/40 shadow-1 bg-champagne/20">
                  <img
                    src={currentEvent.image}
                    alt={currentEvent.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="font-body text-xs sm:text-sm text-text-muted mt-3 italic text-center md:text-left">
                  {currentEvent.desc}
                </p>
              </div>

              {/* Right Page: Details & Actions */}
              <div className="flex flex-col justify-center">
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-maroon-deep">
                  {currentEvent.name}
                </h4>
                <p className="font-body text-sm font-semibold text-text mt-1">
                  {currentEvent.label}
                </p>

                <div className="my-3 border-t border-border/60" />

                <div className="space-y-2 text-xs sm:text-sm text-text-muted">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-antique-gold shrink-0" aria-hidden="true" />
                    <span>{currentEvent.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-antique-gold shrink-0" aria-hidden="true" />
                    <span>{currentEvent.venue}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                  <a
                    href={currentEvent.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-antique-gold text-maroon font-body text-xs hover:bg-champagne/40 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={getCalendarUrl(currentEvent)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-maroon text-bg font-body text-xs hover:bg-maroon-deep transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-antique-gold" aria-hidden="true" />
                    <span>Add to Calendar</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between border-t border-border/80 pt-6 mt-6">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-text-muted hover:text-maroon transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{currentIndex === 0 ? "Close" : "Previous"}</span>
              </button>

              {/* Dots Indicator */}
              <div className="flex gap-1.5">
                {events.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentIndex(i)}
                    aria-label={`Jump to event ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentIndex ? "w-6 bg-maroon" : "bg-border hover:bg-antique-gold/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-text-muted hover:text-maroon transition-colors"
              >
                <span>{currentIndex === events.length - 1 ? "End" : "Next"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <OrnamentalDivider className="mx-auto my-8" />
    </section>
  );
}

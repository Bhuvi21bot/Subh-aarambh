// src/test/wedding-components.test.tsx
import { describe, expect, it } from "vitest";
import { weddingData } from "../data/weddingData";

describe("Wedding components & data validation", () => {
  it("has valid couple names and wedding date string", () => {
    expect(weddingData.couple.groom.name).toBe("Ramakant Lavanya");
    expect(weddingData.couple.bride.name).toBe("Diksha Parashar");
    expect(new Date(weddingData.weddingDate).getTime()).toBeGreaterThan(0);
  });

  it("has all 6 events with title, date, time, venue, and descriptions", () => {
    expect(weddingData.events).toHaveLength(6);
    weddingData.events.forEach((ev) => {
      expect(ev.name).toBeTruthy();
      expect(ev.date).toBeTruthy();
      expect(ev.time).toBeTruthy();
      expect(ev.venue).toBeTruthy();
      expect(ev.desc).toBeTruthy();
      expect(ev.mapsUrl).toContain("maps.google.com");
    });
  });

  it("has 6 gallery items with images and captions", () => {
    expect(weddingData.gallery).toHaveLength(6);
    weddingData.gallery.forEach((item) => {
      expect(item.src).toBeTruthy();
      expect(item.alt).toBeTruthy();
      expect(item.caption).toBeTruthy();
    });
  });
});

// src/test/invitation-content.test.ts
import { describe, expect, it } from "vitest";
import { weddingData } from "../data/weddingData";

describe("wedding invitation content", () => {
  it("contains the correct couple names and venue", () => {
    expect(weddingData.couple.groom.name).toBe("Ramakant Lavanya");
    expect(weddingData.couple.bride.name).toBe("Diksha Parashar");
    expect(weddingData.venue).toContain("Suryagarh");
  });

  it("has exactly 6 wedding functions scheduled", () => {
    expect(weddingData.events).toHaveLength(6);
  });
});

import { describe, expect, it } from "vitest";
import { CONFIRMATION, emptyQuote, validateStep, type QuoteFields } from "@/lib/quote";

const valid: QuoteFields = {
  sector: "residential",
  typeId: "kitchen",
  start: "1–3 months",
  description: "Open up the kitchen and replace the cabinets.",
};

describe("project inquiry step validation", () => {
  it("step 1 needs a sector and a project type from that sector", () => {
    expect(validateStep(0, emptyQuote)).toHaveProperty("sector");
    expect(validateStep(0, { ...emptyQuote, sector: "residential" })).toHaveProperty("typeId");
    expect(validateStep(0, { ...valid, sector: "commercial", typeId: "kitchen" })).toHaveProperty("typeId");
    expect(validateStep(0, valid)).toEqual({});
    expect(validateStep(0, { ...valid, sector: "commercial", typeId: "restaurant" })).toEqual({});
  });

  it("step 2 needs a target timeline", () => {
    expect(validateStep(1, emptyQuote)).toHaveProperty("start");
    expect(validateStep(1, { ...valid, start: "Whenever" })).toHaveProperty("start");
    expect(validateStep(1, { ...valid, start: "ASAP" })).toEqual({});
    expect(validateStep(1, { ...valid, start: "Just planning" })).toEqual({});
  });

  it("step 3 needs a description of 20 to 1,000 characters", () => {
    expect(validateStep(2, { ...valid, description: "too short" })).toHaveProperty("description");
    expect(validateStep(2, { ...valid, description: "x".repeat(1001) })).toHaveProperty("description");
    expect(validateStep(2, valid)).toEqual({});
  });

  it("review re-checks every field before the inquiry completes", () => {
    expect(Object.keys(validateStep(3, emptyQuote)).sort()).toEqual(["description", "sector", "start"]);
    expect(validateStep(3, valid)).toEqual({});
  });

  it("asks for no personal details", () => {
    expect(Object.keys(emptyQuote).sort()).toEqual(["description", "sector", "start", "typeId"]);
  });

  it("confirmation says nothing was sent or stored", () => {
    expect(CONFIRMATION).toBe("Inquiry complete. This is a demo, so nothing was sent or stored.");
  });
});

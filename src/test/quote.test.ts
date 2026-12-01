import { describe, expect, it } from "vitest";
import { CONFIRMATION, emptyQuote, mergePhotos, validateStep, type QuoteFields } from "@/lib/quote";

const valid: QuoteFields = {
  sector: "residential",
  typeId: "kitchen",
  size: "250",
  budget: "$25K–$75K",
  start: "1–3 months",
  description: "Open up the kitchen and replace the cabinets.",
  name: "Sam Carpenter",
  phone: "(780) 555-0142",
  email: "sam@example.com",
  callTime: "Morning",
};
const img = { type: "image/jpeg" };

describe("estimate request step validation", () => {
  it("step 1 needs a sector and a project type from that sector", () => {
    expect(validateStep(0, emptyQuote)).toHaveProperty("sector");
    expect(validateStep(0, { ...emptyQuote, sector: "residential" })).toHaveProperty("typeId");
    expect(validateStep(0, { ...valid, sector: "commercial", typeId: "kitchen" })).toHaveProperty("typeId");
    expect(validateStep(0, valid)).toEqual({});
    expect(validateStep(0, { ...valid, sector: "commercial", typeId: "restaurant" })).toEqual({});
  });

  it("step 2 needs a size, a budget band and an ideal start", () => {
    expect(Object.keys(validateStep(1, emptyQuote)).sort()).toEqual(["budget", "size", "start"]);
    expect(validateStep(1, { ...valid, size: "big" })).toHaveProperty("size");
    expect(validateStep(1, { ...valid, size: "10" })).toHaveProperty("size");
    expect(validateStep(1, { ...valid, budget: "Lots" })).toHaveProperty("budget");
    expect(validateStep(1, { ...valid, start: "ASAP" })).toEqual({});
    expect(validateStep(1, { ...valid, start: "Just planning" })).toEqual({});
  });

  it("step 3 needs a description and allows zero to five images", () => {
    expect(validateStep(2, { ...valid, description: "too short" })).toHaveProperty("description");
    expect(validateStep(2, valid, [])).toEqual({});
    expect(validateStep(2, valid, Array(5).fill(img))).toEqual({});
    expect(validateStep(2, valid, Array(6).fill(img))).toHaveProperty("photos");
    expect(validateStep(2, valid, [{ type: "application/pdf" }])).toHaveProperty("photos");
  });

  it("step 4 needs a name, phone, email and best time to call", () => {
    expect(Object.keys(validateStep(3, emptyQuote)).sort()).toEqual(["callTime", "email", "name", "phone"]);
    expect(validateStep(3, { ...valid, phone: "555-0142" })).toHaveProperty("phone");
    expect(validateStep(3, { ...valid, phone: "+1 780 555 0142" })).toEqual({});
    expect(validateStep(3, { ...valid, email: "sam@example" })).toHaveProperty("email");
    expect(validateStep(3, valid)).toEqual({});
  });

  it("photo picker keeps images only and stops at five", () => {
    const four = Array(4).fill(img);
    const added = mergePhotos(four, [img, img, img]);
    expect(added.photos).toHaveLength(5);
    expect(added.error).toMatch(/5 photos/);
    const mixed = mergePhotos([], [img, { type: "text/plain" }]);
    expect(mixed.photos).toEqual([img]);
    expect(mixed.error).toMatch(/image/);
    expect(mergePhotos([], [img]).error).toBe("");
  });

  it("confirmation says a call comes within 2 business days and nothing was sent", () => {
    expect(CONFIRMATION).toBe(
      "Thanks. We'll call you within 2 business days to book a site visit. Demo: nothing was sent.",
    );
  });
});

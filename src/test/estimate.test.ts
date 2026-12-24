import { describe, expect, it } from "vitest";
import { calculateEstimate, estimateFromSearch, parseArea, parseEstimateSearch, type EstimateInput } from "@/lib/estimate";
import { allProjectTypes } from "@/lib/quote";
import { estimateTypes } from "@/lib/estimate";

const workshop: EstimateInput = { typeId: "industrial", area: 2400, finish: "standard", timeline: "standard", extras: [] };
const range = (i: EstimateInput) => {
  const e = calculateEstimate(i);
  return e && [e.low, e.high];
};

describe("estimate calculator", () => {
  it("preserves the kitchen sample and its premium rush calculation", () => {
    const kitchen: EstimateInput = { ...workshop, typeId: "kitchen", area: 200 };
    expect(range(kitchen)).toEqual([60000, 100000]);
    expect(range({ ...kitchen, finish: "premium", timeline: "rush", extras: ["permits"] })).toEqual([91000, 148500]);
  });

  it("keeps every calculator type matched to its inquiry sector", () => {
    for (const type of estimateTypes) {
      expect(allProjectTypes.find((q) => q.id === type.id)?.sector, type.id).toBe(type.sector);
    }
  });

  it("workshop: 2,400 sq ft industrial at standard finish is $192,000–$360,000", () => {
    expect(range(workshop)).toEqual([192000, 360000]);
  });

  it("premium finish (×1.25) changes the workshop to $240,000–$450,000", () => {
    expect(range({ ...workshop, finish: "premium" })).toEqual([240000, 450000]);
  });

  it("luxury finish is ×1.6", () => {
    expect(range({ ...workshop, finish: "luxury" })).toEqual([307000, 576000]);
  });

  it("timeline factors are 0.97 flexible and 1.15 rush, rounded to the nearest $500", () => {
    expect(range({ ...workshop, timeline: "flexible" })).toEqual([186000, 349000]);
    expect(range({ ...workshop, timeline: "rush" })).toEqual([221000, 414000]);
  });

  it("extras are flat amounts added after the factors", () => {
    expect(range({ ...workshop, extras: ["permits"] })).toEqual([196500, 364500]);
    expect(range({ ...workshop, extras: ["permits", "demolition", "design", "energy"] })).toEqual([223000, 391000]);
    expect(range({ ...workshop, timeline: "rush", extras: ["permits"] })).toEqual([225500, 418500]);
  });

  it("uses the sample rate for each project type", () => {
    const rates: Record<string, [number, number]> = {
      kitchen: [300, 500], bathroom: [350, 600], basement: [90, 160], addition: [400, 650], "new-home": [450, 700],
      office: [120, 220], retail: [150, 260], industrial: [80, 150], restaurant: [250, 450],
    };
    for (const [typeId, [low, high]] of Object.entries(rates)) {
      expect(range({ ...workshop, typeId, area: 1000 })).toEqual([low * 1000, high * 1000]);
    }
  });

  it("area must be a whole number of square feet from 50 to 200,000", () => {
    for (const bad of ["", "abc", "12.5", "-100", "0", "49", "200001", "1e3"]) expect(parseArea(bad)).toBeNull();
    expect(parseArea("50")).toBe(50);
    expect(parseArea(" 2400 ")).toBe(2400);
    expect(parseArea("200000")).toBe(200000);
    expect(calculateEstimate({ ...workshop, area: 49 })).toBeNull();
    expect(calculateEstimate({ ...workshop, area: 60.5 })).toBeNull();
    expect(calculateEstimate({ ...workshop, typeId: "castle" })).toBeNull();
  });

  it("reads a prefilled link and ignores values it does not know", () => {
    const search = parseEstimateSearch({ type: "industrial", area: 2400, finish: "premium", timeline: "warp", extras: ["permits", "moat"], project: "mistatim-timber-workshop" });
    expect(search).toEqual({ type: "industrial", area: 2400, finish: "premium", extras: ["permits"], project: "mistatim-timber-workshop" });
    expect(estimateFromSearch(search)).toMatchObject({ low: 244500, high: 454500 });
    expect(parseEstimateSearch({ type: "castle", area: "10" })).toEqual({});
    expect(estimateFromSearch({ type: "kitchen" })).toBeNull();
  });
});

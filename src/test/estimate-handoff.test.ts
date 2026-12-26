import { describe, expect, it } from "vitest";
import { quoteEstimate, validateQuoteSearch } from "@/lib/estimate-handoff";
import { emptyQuote } from "@/lib/quote";
import { calculateEstimate, estimateTypes, type EstimateSearch } from "@/lib/estimate";

const search: EstimateSearch = { type: "kitchen", area: 200, finish: "premium", extras: ["permits"], timeline: "rush" };
const legacy = { sector: "residential", typeId: "kitchen", area: 200, finish: "premium", extras: ["permits"], timeline: "rush" };
const fields = { ...emptyQuote, sector: "residential", typeId: "kitchen" };

describe("calculator to quote handoff", () => {
  it("carries current and legacy selections with the premium/rush/permits range", () => {
    expect(validateQuoteSearch({ ...search })).toEqual(search);
    expect(validateQuoteSearch({ estimate: legacy })).toEqual(search);
    expect(quoteEstimate(search, fields)).toMatchObject({ low: 91000, high: 148500, area: 200, finish: { id: "premium" }, timeline: { id: "rush" }, extras: [{ id: "permits" }] });
  });
  it("keeps the standard no-extras sample range", () => {
    expect(quoteEstimate({ ...search, finish: "standard", extras: [], timeline: "standard" }, fields)).toMatchObject({ low: 60000, high: 100000 });
  });
  it("maps every sector/type without losing its calculator selection", () => {
    for (const type of estimateTypes) {
      const input = { ...legacy, sector: type.sector, typeId: type.id };
      const parsed = validateQuoteSearch({ estimate: input });
      expect(parsed.type).toBe(type.id);
      expect(quoteEstimate(parsed, { ...fields, sector: type.sector, typeId: type.id })).toEqual(calculateEstimate({ ...input, finish: "premium", timeline: "rush", extras: ["permits"] }));
    }
    expect(validateQuoteSearch({ estimate: { ...legacy, typeId: "custom-home" } }).type).toBe("new-home");
  });
  it("rejects invalid legacy handoffs while preserving direct quote type links", () => {
    expect(validateQuoteSearch({})).toEqual({});
    expect(validateQuoteSearch({ type: "new-home" })).toEqual({ type: "new-home" });
    for (const patch of [{ area: 1 }, { area: 200.5 }, { finish: "invalid" }, { timeline: "invalid" }, { extras: ["invalid"] }, { extras: ["permits", "permits"] }, { sector: "commercial" }, { area: "200" }]) {
      expect(validateQuoteSearch({ type: "kitchen", estimate: { ...legacy, ...patch } })).toEqual({ type: "kitchen" });
    }
  });
  it("recomputes edited types rather than dropping the carried details or showing stale prices", () => {
    expect(quoteEstimate(search, { ...fields, typeId: "bathroom" })).toMatchObject({ type: { label: "Bathroom" }, area: 200, low: 105000, high: 177000 });
    expect(quoteEstimate(search, { ...fields, typeId: "" })).toBeNull();
    expect(quoteEstimate(search, { ...fields, sector: "commercial" })).toBeNull();
  });
  it("ignores supplied prices and derives the range from calculator rates", () => {
    const parsed = validateQuoteSearch({ estimate: { ...legacy, low: 1, high: 2 } });
    expect(quoteEstimate(parsed, fields)).toMatchObject({ low: 91000, high: 148500 });
  });
});

import { describe, expect, it } from "vitest";
import { calculateEstimate, projectTypes, quoteTypeFor } from "@/lib/estimate";
import { allProjectTypes } from "@/lib/quote";

const base = { sector: "residential", typeId: "kitchen", area: 200, finish: "standard", extras: [], timeline: "standard" } as const;

describe("estimate calculator", () => {
  it("multiplies area by the sample per-sq-ft range", () => {
    expect(calculateEstimate({ ...base, extras: [] })).toEqual({ low: 60000, high: 100000 });
  });
  it("applies finish and rush multipliers and adds extras", () => {
    expect(calculateEstimate({ ...base, finish: "premium", timeline: "rush", extras: ["permits"] })).toEqual({
      low: 91000,
      high: 148500,
    });
  });
  it("rejects areas below the minimum", () => {
    expect(calculateEstimate({ ...base, extras: [], area: 10 })).toBeNull();
  });
  it("rejects a type from the other sector", () => {
    expect(calculateEstimate({ ...base, extras: [], sector: "commercial" })).toBeNull();
  });
  it("hands every calculator project type to a matching type on the request form", () => {
    for (const sector of ["residential", "commercial"] as const) {
      for (const t of projectTypes[sector]) {
        const match = allProjectTypes.find((q) => q.id === quoteTypeFor(t.id));
        expect(match?.sector, t.id).toBe(sector);
      }
    }
  });
});

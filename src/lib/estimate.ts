// Sample CAD rates and the maths for the instant estimate calculator (/estimate). Not real quotes.
export type EstimateSector = "residential" | "commercial";

export const projectTypes = {
  residential: [
    { id: "kitchen", label: "Kitchen renovation", low: 300, high: 500 },
    { id: "bathroom", label: "Bathroom renovation", low: 350, high: 600 },
    { id: "basement", label: "Basement finishing", low: 90, high: 160 },
    { id: "addition", label: "Home addition", low: 400, high: 650 },
    { id: "custom-home", label: "Custom home build", low: 450, high: 700 },
  ],
  commercial: [
    { id: "office", label: "Office fit-out", low: 120, high: 220 },
    { id: "retail", label: "Retail build-out", low: 150, high: 260 },
    { id: "industrial", label: "Industrial / warehouse", low: 80, high: 150 },
    { id: "restaurant", label: "Restaurant fit-out", low: 250, high: 450 },
  ],
} as const;

export const finishLevels = [
  { id: "standard", label: "Standard", multiplier: 1, note: "Durable builder-grade materials" },
  { id: "premium", label: "Premium", multiplier: 1.25, note: "Upgraded materials and fixtures" },
  { id: "luxury", label: "Luxury", multiplier: 1.6, note: "Custom, high-end specification" },
] as const;

export const extras = [
  { id: "permits", label: "Permit & drawings coordination", price: 4500 },
  { id: "demolition", label: "Demolition & disposal", price: 6000 },
  { id: "design", label: "Interior design package", price: 8500 },
  { id: "energy", label: "Energy-efficiency upgrades", price: 12000 },
] as const;

export const timelines = [
  { id: "flexible", label: "Flexible", multiplier: 0.97 },
  { id: "standard", label: "Standard", multiplier: 1 },
  { id: "rush", label: "Rush", multiplier: 1.15 },
] as const;

export type FinishId = (typeof finishLevels)[number]["id"];
export type ExtraId = (typeof extras)[number]["id"];
export type TimelineId = (typeof timelines)[number]["id"];

export interface EstimateInput {
  sector: EstimateSector;
  typeId: string;
  area: number;
  finish: FinishId;
  extras: ExtraId[];
  timeline: TimelineId;
}

export const MIN_AREA = 50;
export const MAX_AREA = 200000;

export function calculateEstimate(input: EstimateInput): { low: number; high: number } | null {
  const type = projectTypes[input.sector].find((t) => t.id === input.typeId);
  const finish = finishLevels.find((f) => f.id === input.finish);
  const timeline = timelines.find((t) => t.id === input.timeline);
  if (!type || !finish || !timeline) return null;
  if (!Number.isFinite(input.area) || input.area < MIN_AREA || input.area > MAX_AREA) return null;
  const extrasTotal = extras
    .filter((e) => input.extras.includes(e.id))
    .reduce((sum, e) => sum + e.price, 0);
  const m = finish.multiplier * timeline.multiplier;
  const round = (n: number) => Math.round(n / 500) * 500;
  return {
    low: round(type.low * input.area * m + extrasTotal),
    high: round(type.high * input.area * m + extrasTotal),
  };
}

export function formatCAD(n: number): string {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);
}

// The request form (/quote) names one project type differently; every other id is shared.
const quoteTypeIds: Record<string, string> = { "custom-home": "new-home" };

/** The /quote project type that matches a calculator project type. */
export function quoteTypeFor(typeId: string): string {
  return quoteTypeIds[typeId] ?? typeId;
}

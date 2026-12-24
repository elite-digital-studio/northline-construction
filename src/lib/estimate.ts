// Estimate calculator rules (/estimate, /brief, and the scope carried into /quote).
// Sample CAD prices for the demo: not real quotes.
import type { QuoteSector } from "@/lib/quote";

export const estimateTypes = [
  { id: "kitchen", sector: "residential", label: "Kitchen", low: 300, high: 500 },
  { id: "bathroom", sector: "residential", label: "Bathroom", low: 350, high: 600 },
  { id: "basement", sector: "residential", label: "Basement", low: 90, high: 160 },
  { id: "addition", sector: "residential", label: "Addition", low: 400, high: 650 },
  { id: "new-home", sector: "residential", label: "Custom home", low: 450, high: 700 },
  { id: "office", sector: "commercial", label: "Office", low: 120, high: 220 },
  { id: "retail", sector: "commercial", label: "Retail", low: 150, high: 260 },
  { id: "industrial", sector: "commercial", label: "Industrial / warehouse", low: 80, high: 150 },
  { id: "restaurant", sector: "commercial", label: "Restaurant", low: 250, high: 450 },
] as const satisfies readonly { id: string; sector: QuoteSector; label: string; low: number; high: number }[];

export const finishLevels = [
  { id: "standard", label: "Standard", factor: 1, note: "Durable builder-grade materials" },
  { id: "premium", label: "Premium", factor: 1.25, note: "Upgraded materials and fixtures" },
  { id: "luxury", label: "Luxury", factor: 1.6, note: "Custom, high-end specification" },
] as const;

export const timelines = [
  { id: "flexible", label: "Flexible", factor: 0.97, note: "We fit the work around other jobs" },
  { id: "standard", label: "Standard", factor: 1, note: "Normal scheduling" },
  { id: "rush", label: "Rush", factor: 1.15, note: "Priority crews and overtime" },
] as const;

export const extras = [
  { id: "permits", label: "Permits and drawings", price: 4500 },
  { id: "demolition", label: "Demolition", price: 6000 },
  { id: "design", label: "Interior design", price: 8500 },
  { id: "energy", label: "Energy upgrades", price: 12000 },
] as const;

export type EstimateType = (typeof estimateTypes)[number];
export type FinishId = (typeof finishLevels)[number]["id"];
export type TimelineId = (typeof timelines)[number]["id"];
export type ExtraId = (typeof extras)[number]["id"];

export const MIN_AREA = 50;
export const MAX_AREA = 200000;
export const AREA_ERROR = `Enter a whole number of square feet between ${MIN_AREA} and ${MAX_AREA.toLocaleString("en-CA")}.`;

/** A positive whole number of square feet from 50 to 200,000, or null. */
export function parseArea(raw: string): number | null {
  const text = raw.trim();
  if (!/^\d+$/.test(text)) return null;
  const area = Number(text);
  return area >= MIN_AREA && area <= MAX_AREA ? area : null;
}

export interface EstimateInput {
  typeId: string;
  area: number;
  finish: FinishId;
  timeline: TimelineId;
  extras: readonly ExtraId[];
}

export interface Estimate {
  type: EstimateType;
  area: number;
  finish: (typeof finishLevels)[number];
  timeline: (typeof timelines)[number];
  extras: (typeof extras)[number][];
  /** Rate × area, before factors. */
  baseLow: number;
  baseHigh: number;
  extrasTotal: number;
  /** Final range, each end rounded to the nearest $500. */
  low: number;
  high: number;
}

const round500 = (n: number) => Math.round(n / 500) * 500;

export function calculateEstimate(input: EstimateInput): Estimate | null {
  const type = estimateTypes.find((t) => t.id === input.typeId);
  const finish = finishLevels.find((f) => f.id === input.finish);
  const timeline = timelines.find((t) => t.id === input.timeline);
  if (!type || !finish || !timeline) return null;
  if (!Number.isInteger(input.area) || input.area < MIN_AREA || input.area > MAX_AREA) return null;
  const chosen = extras.filter((e) => input.extras.includes(e.id));
  const extrasTotal = chosen.reduce((sum, e) => sum + e.price, 0);
  const factor = finish.factor * timeline.factor;
  const baseLow = type.low * input.area;
  const baseHigh = type.high * input.area;
  return {
    type, area: input.area, finish, timeline, extras: chosen, baseLow, baseHigh, extrasTotal,
    low: round500(baseLow * factor + extrasTotal),
    high: round500(baseHigh * factor + extrasTotal),
  };
}

export function formatCAD(n: number): string {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(n);
}

export const formatRange = (e: Pick<Estimate, "low" | "high">) => `${formatCAD(e.low)}–${formatCAD(e.high)}`;

/** The estimate as URL search state, shared by /estimate, /brief and /quote. */
export interface EstimateSearch {
  type?: string;
  area?: number;
  finish?: FinishId;
  timeline?: TimelineId;
  extras?: ExtraId[];
  /** Slug of the project this estimate started from. */
  project?: string;
}

export function parseEstimateSearch(search: Record<string, unknown>): EstimateSearch {
  const out: EstimateSearch = {};
  const type = search["type"];
  if (typeof type === "string" && estimateTypes.some((t) => t.id === type)) out.type = type;
  const area = parseArea(String(search["area"] ?? ""));
  if (area !== null) out.area = area;
  const finish = finishLevels.find((f) => f.id === search["finish"]);
  if (finish) out.finish = finish.id;
  const timeline = timelines.find((t) => t.id === search["timeline"]);
  if (timeline) out.timeline = timeline.id;
  const raw = search["extras"];
  if (Array.isArray(raw)) {
    const ids = extras.filter((e) => raw.includes(e.id)).map((e) => e.id);
    if (ids.length) out.extras = ids;
  }
  const project = search["project"];
  if (typeof project === "string" && /^[a-z0-9-]{1,60}$/.test(project)) out.project = project;
  return out;
}

/** The estimate a set of search params describes, or null when type or area is missing. */
export function estimateFromSearch(search: EstimateSearch): Estimate | null {
  if (!search.type || search.area === undefined) return null;
  return calculateEstimate({
    typeId: search.type,
    area: search.area,
    finish: search.finish ?? "standard",
    timeline: search.timeline ?? "standard",
    extras: search.extras ?? [],
  });
}

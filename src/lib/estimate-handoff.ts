import { calculateEstimate, estimateFromSearch, estimateTypes, extras, finishLevels, parseEstimateSearch, timelines, type EstimateInput, type EstimateSearch } from "./estimate";
import type { QuoteFields } from "./quote";

const currentType = (id: string) => id === "custom-home" ? "new-home" : id;

/** Accept current brief links and complete legacy calculator links; never trust supplied prices. */
export function validateQuoteSearch(search: Record<string, unknown>): EstimateSearch {
  const type = search["type"];
  const result = parseEstimateSearch({ ...search, ...(typeof type === "string" ? { type: currentType(type) } : {}) });
  const value = search["estimate"];
  if (!value || typeof value !== "object" || Array.isArray(value)) return result;
  const raw = value as Record<string, unknown>;
  const typeId = raw["typeId"];
  const chosen = raw["extras"];
  const projectType = typeof typeId === "string" ? estimateTypes.find((t) => t.id === currentType(typeId)) : undefined;
  const finish = finishLevels.find((f) => f.id === raw["finish"]);
  const timeline = timelines.find((t) => t.id === raw["timeline"]);
  const area = raw["area"];
  if (!projectType || projectType.sector !== raw["sector"] || !finish || !timeline ||
    typeof area !== "number" || !Array.isArray(chosen) || chosen.length > extras.length ||
    new Set(chosen).size !== chosen.length || chosen.some((id) => !extras.some((e) => e.id === id))) return result;
  const input: EstimateInput = { typeId: projectType.id, area, finish: finish.id, timeline: timeline.id, extras: extras.filter((e) => chosen.includes(e.id)).map((e) => e.id) };
  if (!calculateEstimate(input)) return result;
  return { ...result, type: input.typeId, area, finish: input.finish, timeline: input.timeline, extras: [...input.extras] };
}

/** Keep carried size, finish, extras and timing; recalculate when the inquiry type changes. */
export function quoteEstimate(search: EstimateSearch, fields: QuoteFields) {
  const carried = estimateFromSearch(search);
  const type = estimateTypes.find((t) => t.id === fields.typeId && t.sector === fields.sector);
  if (!carried || !type) return null;
  return calculateEstimate({ typeId: type.id, area: carried.area, finish: carried.finish.id, timeline: carried.timeline.id, extras: carried.extras.map((e) => e.id) });
}

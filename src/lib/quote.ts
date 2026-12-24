// Options and per-step validation for the project inquiry form (/quote).
// Demo only: the form asks for no personal details and never sends or stores anything.

export const projectTypes = {
  residential: [
    { id: "kitchen", label: "Kitchen", blurb: "Layout changes, cabinets, counters, lighting and finishes." },
    { id: "bathroom", label: "Bathroom", blurb: "Full tear-outs, tile, waterproofing, plumbing and fixtures." },
    { id: "basement", label: "Basement", blurb: "Framing, insulation, legal suites, rec rooms and bathrooms." },
    { id: "addition", label: "Addition", blurb: "Extra rooms, second storeys, garages and decks tied into your home." },
    { id: "new-home", label: "New home", blurb: "Custom builds from foundation to final walkthrough." },
  ],
  commercial: [
    { id: "office", label: "Office", blurb: "Fit-outs, glass partitions, ceilings, data and lighting." },
    { id: "retail", label: "Retail", blurb: "Storefronts, accessible entries and interior build-outs." },
    { id: "restaurant", label: "Restaurant", blurb: "Kitchens, bars, washrooms and dining rooms built to code." },
    { id: "industrial", label: "Industrial", blurb: "Warehouse fit-outs, mezzanines, docks and shop floors." },
  ],
} as const;

export type QuoteSector = keyof typeof projectTypes;

export const sectors: { id: QuoteSector; label: string }[] = [
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
];

export const allProjectTypes = sectors.flatMap((s) =>
  projectTypes[s.id].map((t) => ({ ...t, sector: s.id })),
);

export const startOptions = ["ASAP", "1–3 months", "3–6 months", "Just planning"] as const;

/** Target timeline preselected when an estimate is carried in from the calculator. */
export const startForTimeline = { rush: "ASAP", standard: "1–3 months", flexible: "3–6 months" } as const;

export const MIN_DESCRIPTION = 20;
export const MAX_DESCRIPTION = 1000;
/** Project type, target timeline, description, review. */
export const STEP_COUNT = 4;

export const CONFIRMATION = "Inquiry complete. This is a demo, so nothing was sent or stored.";

export interface QuoteFields {
  sector: string;
  typeId: string;
  start: string;
  description: string;
}

export type QuoteField = keyof QuoteFields;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const emptyQuote: QuoteFields = { sector: "", typeId: "", start: "", description: "" };

/** Returns the errors for one step (0–3). An empty object means the step may advance. */
export function validateStep(step: number, fields: QuoteFields): QuoteErrors {
  const errors: QuoteErrors = {};
  if (step === 0 || step === 3) {
    if (fields.sector !== "residential" && fields.sector !== "commercial") {
      errors.sector = "Choose residential or commercial.";
    } else if (!projectTypes[fields.sector].some((t) => t.id === fields.typeId)) {
      errors.typeId = "Choose a project type.";
    }
  }
  if (step === 1 || step === 3) {
    if (!(startOptions as readonly string[]).includes(fields.start)) errors.start = "Choose a target timeline.";
  }
  if (step === 2 || step === 3) {
    const length = fields.description.trim().length;
    if (length < MIN_DESCRIPTION) {
      errors.description = `Describe the project in at least ${MIN_DESCRIPTION} characters.`;
    } else if (length > MAX_DESCRIPTION) {
      errors.description = `Keep the description under ${MAX_DESCRIPTION.toLocaleString("en-CA")} characters.`;
    }
  }
  return errors;
}

/** The step (0–2) that owns a field, for sending the visitor back to fix it. */
export const stepOfField: Record<QuoteField, number> = { sector: 0, typeId: 0, start: 1, description: 2 };

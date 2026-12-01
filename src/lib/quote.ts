// Options and per-step validation for the estimate request form (/quote).
// Demo only: the form never sends, uploads or stores anything.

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

export const budgetBands = [
  "Under $25K",
  "$25K–$75K",
  "$75K–$200K",
  "$200K–$500K",
  "Over $500K",
  "Not sure yet",
] as const;

export const startOptions = ["ASAP", "1–3 months", "3–6 months", "Just planning"] as const;

export const callTimes = ["Morning", "Afternoon", "Evening", "Anytime"] as const;

export const MIN_SIZE = 50;
export const MAX_SIZE = 200000;
export const MAX_PHOTOS = 5;
export const MIN_DESCRIPTION = 20;
export const MAX_DESCRIPTION = 1000;
export const STEP_COUNT = 4;

export const CONFIRMATION =
  "Thanks. We'll call you within 2 business days to book a site visit. Demo: nothing was sent.";

export interface QuoteFields {
  sector: string;
  typeId: string;
  size: string;
  budget: string;
  start: string;
  description: string;
  name: string;
  phone: string;
  email: string;
  callTime: string;
}

export type QuoteField = keyof QuoteFields | "photos";
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const emptyQuote: QuoteFields = {
  sector: "",
  typeId: "",
  size: "",
  budget: "",
  start: "",
  description: "",
  name: "",
  phone: "",
  email: "",
  callTime: "",
};

const includes = (list: readonly string[], value: string) => list.includes(value);

export function isValidPhone(value: string): boolean {
  if (!/^[\d\s().+-]+$/.test(value.trim())) return false;
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  return digits.length === 10;
}

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  return v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

/** Returns the errors for one step (0–3). An empty object means the step may advance. */
export function validateStep(
  step: number,
  fields: QuoteFields,
  photos: readonly { type: string }[] = [],
): QuoteErrors {
  const errors: QuoteErrors = {};
  if (step === 0) {
    if (fields.sector !== "residential" && fields.sector !== "commercial") {
      errors.sector = "Choose residential or commercial.";
    } else if (!projectTypes[fields.sector].some((t) => t.id === fields.typeId)) {
      errors.typeId = "Choose a project type.";
    }
  } else if (step === 1) {
    const size = Number(fields.size);
    if (!/^\d+$/.test(fields.size.trim())) {
      errors.size = "Enter a rough size in square feet, numbers only.";
    } else if (size < MIN_SIZE || size > MAX_SIZE) {
      errors.size = `Size must be between ${MIN_SIZE} and ${MAX_SIZE.toLocaleString("en-CA")} sq ft.`;
    }
    if (!includes(budgetBands, fields.budget)) errors.budget = "Choose a budget band.";
    if (!includes(startOptions, fields.start)) errors.start = "Choose when you'd like to start.";
  } else if (step === 2) {
    if (photos.length > MAX_PHOTOS) {
      errors.photos = `Add up to ${MAX_PHOTOS} photos.`;
    } else if (photos.some((p) => !p.type.startsWith("image/"))) {
      errors.photos = "Photos must be image files.";
    }
    const length = fields.description.trim().length;
    if (length < MIN_DESCRIPTION) {
      errors.description = `Describe the project in at least ${MIN_DESCRIPTION} characters.`;
    } else if (length > MAX_DESCRIPTION) {
      errors.description = `Keep the description under ${MAX_DESCRIPTION.toLocaleString("en-CA")} characters.`;
    }
  } else if (step === 3) {
    const name = fields.name.trim();
    if (name.length < 2 || name.length > 80) errors.name = "Enter your name.";
    if (!isValidPhone(fields.phone)) errors.phone = "Enter a 10-digit phone number.";
    if (!isValidEmail(fields.email)) errors.email = "Enter a valid email address.";
    if (!includes(callTimes, fields.callTime)) errors.callTime = "Choose the best time to call.";
  }
  return errors;
}

/** Adds incoming files to the photo list: images only, capped at MAX_PHOTOS. */
export function mergePhotos<T extends { type: string }>(
  current: readonly T[],
  incoming: readonly T[],
): { photos: T[]; error: string } {
  const images = incoming.filter((f) => f.type.startsWith("image/"));
  const room = Math.max(0, MAX_PHOTOS - current.length);
  const photos = [...current, ...images.slice(0, room)];
  let error = "";
  if (images.length > room) error = `Only ${MAX_PHOTOS} photos can be added.`;
  else if (images.length < incoming.length) error = "Only image files can be added.";
  return { photos, error };
}

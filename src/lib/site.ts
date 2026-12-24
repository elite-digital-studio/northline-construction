// Brand constants for the Northline demo. Pages read contact details from here.
export const site = {
  name: "Northline Construction",
  city: "Edmonton",
  phoneDisplay: "(780) 555-0129",
  phoneHref: "tel:+17805550129",
  email: "estimates@northline.example",
  serviceAreas: ["Edmonton", "St. Albert", "Sherwood Park", "Spruce Grove", "Leduc"],
  studioLabel: "elitedigitalstudio.ca",
  studioUrl: "https://elitedigitalstudio.ca",
  yearsInBusiness: 18,
  warranty: "2-year workmanship warranty (sample terms)",
  financing: "Financing options available, ask us.",
} as const;

// The customer-facing steps on /process.
export const processSteps = [
  {
    title: "Discover",
    summary: "Tell us what you're planning, then we walk the space.",
    detail:
      "We ask about your goals, budget range and timing on a short call. A project lead then visits to measure, take photos and check structure, services and access.",
    duration: "A 15-minute call, then a 1-hour site visit",
  },
  {
    title: "Design",
    summary: "Options, drawings and a written estimate.",
    detail:
      "We work through layout and material options with you and put the scope, price, schedule and exclusions in writing. We adjust it together until it fits.",
    duration: "1–3 weeks, depending on scope",
  },
  {
    title: "Prepare",
    summary: "Permits, schedule and materials lined up.",
    detail:
      "We handle permit drawings and applications, book the trades, order long-lead materials and agree a start date. You know who is on site and when before work begins.",
    duration: "2–6 weeks, mostly permit time",
  },
  {
    title: "Build",
    summary: "One lead, a tidy site, weekly updates.",
    detail:
      "Your project lead runs the crew and trades, books inspections and sends a progress update every week. Changes are priced and agreed before any work is done.",
    duration: "A few weeks for a single room, several months for a new build",
  },
  {
    title: "Deliver",
    summary: "We check everything together.",
    detail:
      "We walk the finished work with you, note anything to fix and take care of it. You receive your warranty paperwork and care instructions.",
    duration: "About 1 hour at handover",
  },
] as const;

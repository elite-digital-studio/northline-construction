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

export const processSteps = [
  {
    title: "Consultation",
    summary: "Tell us the plan, then we walk the space.",
    detail:
      "We ask about the space, your goals, your budget range and when you'd like to start. Then a project lead visits to measure, check structure, services and access, and talk through options on the spot. If we're on a job site and miss your call, you get a text back right away.",
    duration: "A 15-minute call, then a 1-hour site visit within about a week",
  },
  {
    title: "Estimate",
    summary: "A clear scope and price in writing.",
    detail:
      "You get a line-by-line scope, the price, a schedule and what's included and excluded. We go through it together and adjust until it fits.",
    duration: "3–5 business days after the visit",
  },
  {
    title: "Build",
    summary: "One lead, a tidy site, weekly updates.",
    detail:
      "Your project lead runs the crew and trades, handles permits and inspections, and sends a progress update every week. Changes are priced and agreed before any work is done.",
    duration: "Depends on scope: a few weeks for a single room, several months for a new build",
  },
  {
    title: "Handover",
    summary: "We check everything together.",
    detail:
      "We walk the finished work with you, note anything to fix and take care of it. You receive your warranty paperwork and care instructions.",
    duration: "About 1 hour, once the work is complete",
  },
] as const;

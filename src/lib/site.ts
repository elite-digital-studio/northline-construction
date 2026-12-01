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
  warranty: "2-year workmanship warranty (sample terms)",
  financing: "Financing options available, ask us.",
} as const;

export const processSteps = [
  {
    title: "Call",
    summary: "Tell us what you're planning.",
    detail:
      "We ask about the space, your goals, your budget range and when you'd like to start. If we're on a job site and miss you, you get a text back right away.",
    duration: "10–15 minutes",
  },
  {
    title: "Site visit",
    summary: "We walk the space with you.",
    detail:
      "A project lead measures, takes photos, checks structure, services and access, and talks through options and trade-offs on the spot.",
    duration: "About 1 hour, usually within a week of your call",
  },
  {
    title: "Written estimate",
    summary: "A clear scope and price in writing.",
    detail:
      "You get a line-by-line scope, the price, a schedule and what's included and excluded. We go through it together and adjust until it fits.",
    duration: "3–5 business days after the visit",
  },
  {
    title: "Build",
    summary: "One lead, a tidy site, regular updates.",
    detail:
      "Your project lead runs the crew and trades, handles permits and inspections, and sends a progress update every week. Changes are priced and agreed before any work is done.",
    duration: "Depends on scope: a few weeks for a single room, several months for a new build",
  },
  {
    title: "Walkthrough",
    summary: "We check everything together.",
    detail:
      "We walk the finished work with you, note anything to fix and take care of it. You receive your warranty paperwork and care instructions.",
    duration: "About 1 hour at handover",
  },
] as const;

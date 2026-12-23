import home from "@/assets/p-home.jpg";
import kitchen from "@/assets/p-kitchen.jpg";
import warehouse from "@/assets/p-warehouse.jpg";
import retail from "@/assets/p-retail.jpg";
import office from "@/assets/p-office.jpg";
import addition from "@/assets/p-addition.jpg";

export type Sector = "residential" | "commercial";

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "kitchens", label: "Kitchens" },
  { id: "basements", label: "Basements" },
  { id: "additions", label: "Additions" },
  { id: "new-homes", label: "New homes" },
  { id: "office", label: "Office" },
  { id: "retail", label: "Retail" },
  { id: "industrial", label: "Industrial" },
] as const;

export type ProjectFilter = (typeof projectFilters)[number]["id"];

export interface Project {
  slug: string;
  title: string;
  sector: Sector;
  /** Shown on cards, e.g. "Kitchen renovation". */
  type: string;
  /** Project-type filter chips this project appears under. */
  tags: ProjectFilter[];
  /** Project type preselected on /quote from "Start a project like this". */
  quoteType: string;
  neighbourhood: string;
  weeks: number;
  image: string;
  /** One-line outcome shown as the caption. */
  result: string;
  /** One-line scope for cards. */
  summary: string;
  brief: string;
  built: string;
  scope: string[];
  timeline: { phase: string; weeks: number }[];
}

export const projects: Project[] = [
  {
    slug: "ridgeline-residence",
    result: "A two-storey family home on a sloped lot, built from bare ground to move-in.",
    title: "Ridgeline Residence",
    sector: "residential",
    type: "New home",
    tags: ["new-homes"],
    quoteType: "new-home",
    neighbourhood: "Windermere, Edmonton",
    weeks: 48,
    image: home,
    summary: "Two-storey custom home with charcoal cladding and cedar accents",
    brief:
      "The owners wanted a two-storey family home on a sloped lot, with a dark, low-maintenance exterior and a warm entry. The slope meant the foundation and drainage had to be planned before anything else.",
    built:
      "We stepped the foundation down the slope, framed the house in wood, wrapped it in charcoal cladding with cedar accents and finished the interior from drywall to trim.",
    scope: ["Site prep and stepped foundations", "Wood-frame structure", "Exterior cladding and glazing", "Full interior finishing"],
    timeline: [
      { phase: "Site prep and foundations", weeks: 8 },
      { phase: "Framing and roof", weeks: 10 },
      { phase: "Exterior, windows and rough-ins", weeks: 12 },
      { phase: "Interior finishing", weeks: 16 },
      { phase: "Walkthrough and touch-ups", weeks: 2 },
    ],
  },
  {
    slug: "maple-kitchen-renewal",
    result: "A closed-off kitchen opened onto the dining room while the family stayed in the house.",
    title: "Maple Street Kitchen Renewal",
    sector: "residential",
    type: "Kitchen renovation",
    tags: ["kitchens"],
    quoteType: "kitchen",
    neighbourhood: "Glenora, Edmonton",
    weeks: 9,
    image: kitchen,
    summary: "Open-concept kitchen with concrete counters and a relocated bearing wall",
    brief:
      "A closed-off kitchen needed to open onto the dining room. The wall between them was load-bearing, and the family planned to stay in the house during the work.",
    built:
      "We installed a structural beam to replace the wall, then built an open kitchen with custom millwork, concrete counters and matte black fixtures. The work area was sealed off each day so the rest of the house stayed usable.",
    scope: ["Structural beam install", "Custom millwork", "Electrical and plumbing rough-in", "Counters, tile and finishes"],
    timeline: [
      { phase: "Demolition and beam install", weeks: 2 },
      { phase: "Electrical and plumbing rough-in", weeks: 2 },
      { phase: "Millwork and counters", weeks: 3 },
      { phase: "Finishes and walkthrough", weeks: 2 },
    ],
  },
  {
    slug: "backyard-addition",
    result: "A new family room and walkout basement that match the original 1980s roofline.",
    title: "Lakeview Addition & Deck",
    sector: "residential",
    type: "Addition and basement",
    tags: ["additions", "basements"],
    quoteType: "addition",
    neighbourhood: "Sherwood Park",
    weeks: 22,
    image: addition,
    summary: "Rear family-room addition with a walkout basement and wraparound deck",
    brief:
      "The home needed a family room and usable basement space opening onto the yard. The new roofline had to tie into a 1980s structure without looking added on.",
    built:
      "We excavated and poured new footings, framed a rear addition over a finished walkout basement, matched the existing roof pitch and wrapped the back of the house in a composite deck.",
    scope: ["Excavation and footings", "Framing and roofing", "Finished walkout basement", "Composite decking"],
    timeline: [
      { phase: "Excavation and footings", weeks: 4 },
      { phase: "Framing and roof tie-in", weeks: 6 },
      { phase: "Basement and interior finishing", weeks: 9 },
      { phase: "Deck and walkthrough", weeks: 3 },
    ],
  },
  {
    slug: "eastport-distribution",
    result: "An empty shell turned into a working distribution floor, with half handed over early.",
    title: "Eastport Distribution Fit-Out",
    sector: "commercial",
    type: "Industrial fit-out",
    tags: ["industrial"],
    quoteType: "industrial",
    neighbourhood: "Northwest Industrial, Edmonton",
    weeks: 30,
    image: warehouse,
    summary: "Warehouse fit-out with mezzanine offices, racking zones and new loading docks",
    brief:
      "A distribution tenant needed offices, racking zones and more dock doors inside an empty warehouse shell, and wanted to start moving stock in before the work was finished.",
    built:
      "We built a structural steel mezzanine with offices above, added dock levellers, upgraded fire protection and polished the slab. The work was phased so one half of the floor could be handed over early.",
    scope: ["Structural steel mezzanine", "Dock levellers", "Fire protection upgrades", "Polished concrete floor"],
    timeline: [
      { phase: "Steel mezzanine", weeks: 8 },
      { phase: "Docks and fire protection", weeks: 9 },
      { phase: "Offices and floor finishing", weeks: 11 },
      { phase: "Walkthrough and handover", weeks: 2 },
    ],
  },
  {
    slug: "kingsway-storefront",
    result: "A street-level unit converted to retail, with the sidewalk kept open during the day.",
    title: "Kingsway Storefront",
    sector: "commercial",
    type: "Retail build-out",
    tags: ["retail"],
    quoteType: "retail",
    neighbourhood: "Kingsway, Edmonton",
    weeks: 17,
    image: retail,
    summary: "Ground-floor retail conversion with a full-height glass front and accessible entry",
    brief:
      "A ground-floor unit on a busy street was being converted to retail. It needed a new glass front, a step-free entrance and a clean interior shell ready for the tenant's fixtures.",
    built:
      "We replaced the facade with a full-height curtain wall, rebuilt the entrance to be accessible, stripped and rebuilt the interior and installed the lighting. Facade work was done at night to keep the sidewalk open during the day.",
    scope: ["Facade replacement", "Accessible entrance", "Interior demolition and build-out", "Lighting"],
    timeline: [
      { phase: "Interior demolition", weeks: 3 },
      { phase: "Facade and entrance", weeks: 6 },
      { phase: "Interior build-out and lighting", weeks: 7 },
      { phase: "Walkthrough and handover", weeks: 1 },
    ],
  },
  {
    slug: "harbourline-offices",
    result: "An open-plan floor with glass meeting rooms, built without disrupting the other tenants.",
    title: "Harbourline Offices",
    sector: "commercial",
    type: "Office fit-out",
    tags: ["office"],
    quoteType: "office",
    neighbourhood: "Downtown Edmonton",
    weeks: 26,
    image: office,
    summary: "Open-plan office renovation with glass meeting rooms and an exposed ceiling",
    brief:
      "An office tenant wanted an open floor with enclosed glass meeting rooms. The building was occupied by other tenants, so mechanical work had to happen without disrupting them.",
    built:
      "We cleared the floor, installed glazed partitions for the meeting rooms, exposed and painted the ceiling, rebalanced the HVAC and ran new data and AV cabling. Noisy and mechanical work was scheduled after hours.",
    scope: ["Demolition", "Glazed partitions", "HVAC rebalancing", "Data and AV cabling"],
    timeline: [
      { phase: "Demolition", weeks: 4 },
      { phase: "Mechanical, electrical and data", weeks: 9 },
      { phase: "Partitions, ceiling and finishes", weeks: 11 },
      { phase: "Walkthrough and handover", weeks: 2 },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function filterProjects(filter: ProjectFilter): Project[] {
  if (filter === "all") return projects;
  if (filter === "residential" || filter === "commercial") return projects.filter((p) => p.sector === filter);
  return projects.filter((p) => p.tags.includes(filter));
}

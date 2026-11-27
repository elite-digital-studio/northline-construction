import home from "@/assets/p-home.jpg";
import kitchen from "@/assets/p-kitchen.jpg";
import warehouse from "@/assets/p-warehouse.jpg";
import retail from "@/assets/p-retail.jpg";
import office from "@/assets/p-office.jpg";
import addition from "@/assets/p-addition.jpg";

export type Sector = "residential" | "commercial";

export interface Project {
  slug: string;
  title: string;
  sector: Sector;
  type: string;
  location: string;
  year: number;
  size: string;
  duration: string;
  budget: string;
  image: string;
  summary: string;
  scope: string[];
  challenge: string;
}

// All projects are fictional concept work for a portfolio demo.
export const projects: Project[] = [
  {
    slug: "ridgeline-residence",
    title: "Ridgeline Residence",
    sector: "residential",
    type: "Custom home",
    location: "Concept site, Ontario",
    year: 2025,
    size: "3,400 sq ft",
    duration: "11 months",
    budget: "CAD $1.6M–$1.9M (sample)",
    image: home,
    summary: "A two-storey custom home with charcoal cladding, cedar accents and a high-performance envelope.",
    scope: ["Site prep & foundations", "Wood-frame structure", "Exterior cladding & glazing", "Full interior finishing"],
    challenge: "Sloped lot requiring stepped foundations and careful drainage planning.",
  },
  {
    slug: "maple-kitchen-renewal",
    title: "Maple Street Kitchen Renewal",
    sector: "residential",
    type: "Renovation",
    location: "Concept site, British Columbia",
    year: 2024,
    size: "320 sq ft",
    duration: "9 weeks",
    budget: "CAD $95K–$120K (sample)",
    image: kitchen,
    summary: "An open-concept kitchen with concrete counters, matte black fixtures and a relocated load-bearing wall.",
    scope: ["Structural beam install", "Custom millwork", "Electrical & plumbing rough-in", "Finishes"],
    challenge: "Opening a load-bearing wall while the family stayed in the home.",
  },
  {
    slug: "backyard-addition",
    title: "Lakeview Addition & Deck",
    sector: "residential",
    type: "Addition",
    location: "Concept site, Alberta",
    year: 2024,
    size: "650 sq ft + deck",
    duration: "5 months",
    budget: "CAD $280K–$340K (sample)",
    image: addition,
    summary: "A rear family-room addition with a walkout basement and a wraparound composite deck.",
    scope: ["Excavation & footings", "Framing & roofing", "Walkout basement", "Composite decking"],
    challenge: "Tying a new roofline into an existing 1980s structure.",
  },
  {
    slug: "eastport-distribution",
    title: "Eastport Distribution Fit-Out",
    sector: "commercial",
    type: "Industrial",
    location: "Concept site, Ontario",
    year: 2025,
    size: "48,000 sq ft",
    duration: "7 months",
    budget: "CAD $4.2M–$4.8M (sample)",
    image: warehouse,
    summary: "A warehouse interior fit-out with mezzanine offices, racking zones and new loading docks.",
    scope: ["Structural steel mezzanine", "Dock levellers", "Fire protection upgrades", "Polished concrete"],
    challenge: "Phased work so the tenant could begin partial operations early.",
  },
  {
    slug: "kingsway-storefront",
    title: "Kingsway Storefront",
    sector: "commercial",
    type: "Retail",
    location: "Concept site, Manitoba",
    year: 2023,
    size: "5,200 sq ft",
    duration: "4 months",
    budget: "CAD $780K–$900K (sample)",
    image: retail,
    summary: "A ground-floor retail conversion with a full-height curtain wall and accessible entry.",
    scope: ["Facade replacement", "Accessible entrance", "Interior demolition & build-out", "Lighting design"],
    challenge: "Night-time facade work on a busy street frontage.",
  },
  {
    slug: "harbourline-offices",
    title: "Harbourline Offices",
    sector: "commercial",
    type: "Office",
    location: "Concept site, Nova Scotia",
    year: 2025,
    size: "14,500 sq ft",
    duration: "6 months",
    budget: "CAD $2.1M–$2.5M (sample)",
    image: office,
    summary: "An open-plan office renovation with glass meeting rooms and an exposed charcoal ceiling.",
    scope: ["Demolition", "Glazed partitions", "HVAC rebalancing", "Data & AV infrastructure"],
    challenge: "Upgrading mechanical systems in an occupied multi-tenant building.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

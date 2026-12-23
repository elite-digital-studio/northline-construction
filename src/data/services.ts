import { Bath, Briefcase, CookingPot, Hammer, Home, Layers, Store, UtensilsCrossed, Warehouse, type LucideIcon } from "lucide-react";
import type { allProjectTypes } from "@/lib/quote";

export type ServiceId = (typeof allProjectTypes)[number]["id"];

/** Icon and benefit line for each service; names and "what's included" blurbs stay in src/lib/quote.ts. */
export const serviceDetails: Record<ServiceId, { icon: LucideIcon; benefit: string }> = {
  kitchen: { icon: CookingPot, benefit: "A kitchen laid out for how you cook, with one crew handling everything from the walls to the lighting." },
  bathroom: { icon: Bath, benefit: "Waterproofed properly behind the tile, so it looks good now and stays dry for years." },
  basement: { icon: Layers, benefit: "Turn unused square footage into a warm, dry living space or a legal suite." },
  addition: { icon: Hammer, benefit: "More room without moving, tied into your home so it looks like it was always there." },
  "new-home": { icon: Home, benefit: "A custom home built to your plans, with one project lead from foundation to keys." },
  office: { icon: Briefcase, benefit: "A fit-out phased around your team, so work carries on while we build." },
  retail: { icon: Store, benefit: "A storefront that draws people in, with a step-free entry and a shell ready for your fixtures." },
  restaurant: { icon: UtensilsCrossed, benefit: "Kitchens, bars and dining rooms built to health and fire code, so opening day isn't held up." },
  industrial: { icon: Warehouse, benefit: "Floors, docks and mezzanines built for daily loads and handed over in phases, so stock keeps moving." },
};

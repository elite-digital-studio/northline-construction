// The featured workshop: images and copy for the hero reveal, build timeline and material lab.
import built from "@/assets/w-built.jpg";
import blueprint from "@/assets/w-blueprint.jpg";
import foundation from "@/assets/w-stage-foundation.jpg";
import framing from "@/assets/w-stage-framing.jpg";
import enclosure from "@/assets/w-stage-enclosure.jpg";
import glulam from "@/assets/w-detail-glulam.jpg";
import steel from "@/assets/w-detail-steel.jpg";
import glass from "@/assets/w-detail-glass.jpg";
import concrete from "@/assets/w-finish-concrete.jpg";
import charcoal from "@/assets/w-finish-charcoal.jpg";

export const workshopImages = { built, blueprint };

export const buildPhases = [
  {
    id: "foundation",
    title: "Foundation",
    image: foundation,
    alt: "The workshop site with only the concrete slab poured and anchor bolts standing at each column position",
    what: "The slab and perimeter foundation are poured and left to cure.",
    decision: "Anchor bolts were cast into the slab at every column line, so the timber frame could be cut in the shop and bolted straight down when it arrived.",
  },
  {
    id: "framing",
    title: "Framing",
    image: framing,
    alt: "The workshop as an open skeleton of glulam timber frames with black steel plates, no roof or walls yet",
    what: "Glulam columns and rafters go up frame by frame and are tied together with purlins and bracing.",
    decision: "Bolted steel plates join the timber, so the frame went up quickly and stays exposed. The structure is also the interior finish.",
  },
  {
    id: "enclosure",
    title: "Enclosure",
    image: enclosure,
    alt: "The workshop with its roof on, wall panels half installed, scaffolding beside it and some glass panes still missing",
    what: "The roof, wall panels and glazing close the building in so interior work can start.",
    decision: "The roof went on first to keep the timber dry. Cladding then ran from the glazed end back, so the visible corner was set out first.",
  },
  {
    id: "handover",
    title: "Handover",
    image: built,
    alt: "The finished workshop at sunset with steel cladding, a glazed gable and lights on inside",
    what: "Services are commissioned, the apron is poured and we walk the building with the owner.",
    decision: "The gable is glazed full height to put daylight on the benches, and the sliding door sits on the long side to keep deliveries off the front apron.",
  },
] as const;

/** Structural markers on the finished photo. x and y are percentages of the image. */
export const hotspots = [
  {
    id: "glulam",
    label: "Timber glulam",
    x: 48,
    y: 63,
    image: glulam,
    alt: "Close-up of a glulam timber column showing its laminated layers",
    copy: "Glulam is made of thin layers of spruce glued under pressure. It carries the roof across the full width, holds its shape as it dries and can be left exposed with a clear sealer.",
    care: "Re-seal exposed faces every few years.",
  },
  {
    id: "steel",
    label: "Steel connection",
    x: 50,
    y: 31,
    image: steel,
    alt: "Close-up of a black steel plate bolted across the joint between a timber column and rafter",
    copy: "Each column-to-rafter joint is a blackened steel plate with through-bolts. The plates are made in the shop, so on site the frame is bolted together rather than cut to fit.",
    care: "Bolts are checked at the one-year visit.",
  },
  {
    id: "glazing",
    label: "Glazed bay",
    x: 69,
    y: 55,
    image: glass,
    alt: "Close-up of tall glass panes in slim black steel frames beside a timber column",
    copy: "The gable is triple-glazed in slim steel mullions. It lights the work bays through the day, and the roof overhang shades the glass from high summer sun.",
    care: "Wash the glass twice a year; seals are inspected with the bolts.",
  },
] as const;

/** Cladding finishes for the side wall. Each swaps the photo of the same building. */
export const finishes = [
  { id: "steel", label: "Brushed steel", image: built, swatch: "bg-finish-steel", copy: "Standing-seam steel panels. Light, quick to install and easy to replace one panel at a time." },
  { id: "concrete", label: "Concrete", image: concrete, swatch: "bg-finish-concrete", copy: "Precast concrete panels. Heavy and hard-wearing, with the best resistance to knocks from vehicles." },
  { id: "charcoal", label: "Charcoal", image: charcoal, swatch: "bg-finish-charcoal", copy: "Charred timber boards. The burnt surface sheds water and needs no paint, and it matches the frame inside." },
] as const;

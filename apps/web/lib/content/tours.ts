export type TourSlug =
  | "winter-tour"
  | "surf-expedition"
  | "kite-expedition"
  | "sportfishing"
  | "dive-expedition"
  | "whale-watching";

export type Tour = {
  slug: TourSlug;
  name: string;
  tourType: "winter" | "surf" | "kite" | "fishing" | "dive" | "whale";
  tagline: string;
  durationDays: number;
  route: string;
  priceNote: string;
  audience: string;
  includes: string[];
  departures: Array<{ label: string; startDate: string; endDate: string; status: "available" | "limited" | "sold_out" }>;
  faq: Array<{ question: string; answer: string }>;
};

export const tours: Tour[] = [
  {
    slug: "winter-tour",
    name: "2026 Winter's Tour to Baja",
    tourType: "winter",
    tagline: "Ten days that ruin winter forever.",
    durationDays: 10,
    route: "Mexicali-Calexico border crossing to La Paz",
    priceNote: "Pricing is unresolved in the source document and must be confirmed before launch.",
    audience: "Snowbirds, retirees, couples, and adventure travelers.",
    includes: ["Expert local guides", "On-trip mechanic", "Beachside camping", "Campfire dinners", "Route planning", "Permits and logistics"],
    departures: [
      { label: "January window", startDate: "2026-01-04", endDate: "2026-01-13", status: "available" },
      { label: "February window", startDate: "2026-02-08", endDate: "2026-02-17", status: "available" }
    ],
    faq: [
      { question: "Where do I meet you?", answer: "The later source update says Mexicali-Calexico border crossing on Day 1." },
      { question: "What vehicle do I need?", answer: "Camper vans, 4x4s, and adventure-ready rigs; no rock-crawling required." }
    ]
  },
  {
    slug: "surf-expedition",
    name: "Baja Surf Expedition",
    tourType: "surf",
    tagline: "Ten days of waves, wind, and zero emails.",
    durationDays: 10,
    route: "Baja California Sur coastal surf route",
    priceNote: "Price to be confirmed.",
    audience: "Young adventure seekers, surfers, kitesurfers, and creators.",
    includes: ["Local surf knowledge", "Camp logistics", "Guide support", "Beach routes", "Small group travel", "Community campfires"],
    departures: [],
    faq: []
  },
  {
    slug: "kite-expedition",
    name: "Baja Kite Expedition",
    tourType: "kite",
    tagline: "Wind, water, and a route built around both.",
    durationDays: 10,
    route: "Baja California Sur kite-focused route",
    priceNote: "Price to be confirmed.",
    audience: "Kiteboarders and active adventure travelers.",
    includes: ["Wind-aware itinerary", "Guide support", "Beach camping", "Local logistics", "Small group travel", "Community meals"],
    departures: [],
    faq: []
  },
  {
    slug: "sportfishing",
    name: "Baja Sportfishing Expedition",
    tourType: "fishing",
    tagline: "Striped marlin. Dorado. Yellowfin. Roosterfish.",
    durationDays: 10,
    route: "Sea of Cortez sportfishing route",
    priceNote: "Price to be confirmed.",
    audience: "Anglers and expedition-minded travelers.",
    includes: ["Fishing-focused routing", "Guide support", "Local boat coordination placeholder", "Camp logistics", "Small group travel", "Baja expertise"],
    departures: [],
    faq: []
  },
  {
    slug: "dive-expedition",
    name: "Baja Dive Expedition",
    tourType: "dive",
    tagline: "Dive Cousteau's world's aquarium with expert guides.",
    durationDays: 10,
    route: "Sea of Cortez dive route",
    priceNote: "Price to be confirmed.",
    audience: "Divers with Advanced Open Water or equivalent where required.",
    includes: ["Dive-focused itinerary", "Guide support", "Boat coordination placeholder", "Camp logistics", "Safety reminders", "Small group travel"],
    departures: [],
    faq: [{ question: "What certification is required?", answer: "Advanced Open Water or equivalent is recommended; some sites have depth requirements." }]
  },
  {
    slug: "whale-watching",
    name: "Baja Whale Watching Expedition",
    tourType: "whale",
    tagline: "It is not a tour. It is an encounter.",
    durationDays: 10,
    route: "Baja whale watching route",
    priceNote: "Price to be confirmed.",
    audience: "Wildlife travelers, families, and connection seekers.",
    includes: ["Whale lagoon experience", "Guide support", "Small group travel", "Camp logistics", "Photography moments", "Baja wildlife context"],
    departures: [],
    faq: []
  }
];

export function getTour(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}

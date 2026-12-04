export const site = {
  name: "DarStay",
  tagline: "Find a place that feels like yours.",
  description:
    "A considered collection of characterful houses and guesthouses across the Mediterranean. Find a place that feels like yours.",
  locale: "en_GB",
  nav: [
    { label: "The collection", href: "/#collection" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Why DarStay", href: "/#why" },
    { label: "How it works", href: "/#how-it-works" },
  ],
  hostCta: { label: "Become a host", href: "/#hosts" },
  demoNotice:
    "DarStay is a design showcase. The stays are invented; no bookings, prices, availability or reviews are offered.",
  creditLine: "Photography from Unsplash, used under the Unsplash License.",
  licenseUrl: "https://unsplash.com/license",
} as const;

/** Credited once each, in the order the photographs appear on the page. */
export const photoCredits: readonly { author: string; work: string }[] = [
  { author: "Aysegul Aytören", work: "Courtyard with white arches" },
  { author: "Kalina O.", work: "Olive grove and farmhouse" },
  { author: "Wolfgang Hasselmann", work: "Stone farmhouse above the vines" },
  { author: "Anastase Maragos", work: "Whitewashed village above the sea" },
  { author: "Alex", work: "Courtyard with a bench and potted plants" },
  { author: "Alexis Presa", work: "White courtyard with an open doorway" },
  { author: "Freysteinn G. Jonsson", work: "White trulli with stone roofs" },
  { author: "Christian Hergesell", work: "A white street in Frigiliana" },
  { author: "Bruna Santos", work: "A stone pathway in Paros" },
  { author: "Giusi Borrasi", work: "Ostuni alley with white buildings" },
  { author: "Anya Chernykh", work: "Olives and olive oil on a wooden table" },
];

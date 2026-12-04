import type { Stay, StayType } from "@/types/stay";

export const stayTypeLabels: Record<StayType, string> = {
  guesthouse: "Guesthouse",
  countryside: "Countryside",
  coastal: "Coastal",
  unique: "Unique",
};

/** Chip order matches the types present in the collection, not an empty taxonomy. */
export const stayTypeOrder: readonly StayType[] = [
  "countryside",
  "coastal",
  "guesthouse",
  "unique",
];

export function getStayBySlug(slug: string): Stay | undefined {
  return stays.find((stay) => stay.slug === slug);
}

export function getStayNeighbors(slug: string): { prev: Stay; next: Stay } | null {
  const index = stays.findIndex((stay) => stay.slug === slug);
  if (index === -1) return null;
  const prev = stays[(index - 1 + stays.length) % stays.length];
  const next = stays[(index + 1) % stays.length];
  return { prev, next };
}

export const stays: readonly Stay[] = [
  {
    id: "podere-olivo",
    slug: "podere-olivo",
    name: "Podere Olivo",
    type: "countryside",
    region: "Val d’Orcia, Tuscany",
    country: "Italy",
    setting: "Val d’Orcia hillside",
    sleeps: 8,
    bedrooms: 4,
    bathrooms: 3,
    season: "April to October",
    summary:
      "A stone farmhouse above the valley, with cypress shade and a long table under the fig tree.",
    description:
      "The house keeps its original stonework and cool tiled floors, with bedrooms opening onto a gravel courtyard. Mornings belong to the east terrace; evenings gather around the kitchen table.",
    notes: [
      "The house keeps its original stonework and cool tiled floors, with bedrooms opening onto a gravel courtyard. Mornings belong to the east terrace; evenings gather around the kitchen table.",
      "Outside, the land falls away toward vines and olive trees. It is a place for long meals, shade in the afternoon, and the slow rhythm of the valley.",
    ],
    image: {
      src: "/images/stays/podere-olivo.jpg",
      alt: "A stone farmhouse with a tiled roof above rows of vines.",
      width: 1600,
      height: 1067,
      position: "center 42%",
    },
    gallery: [
      {
        src: "/images/stays/podere-olivo.jpg",
        alt: "A stone farmhouse with a tiled roof above rows of vines.",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "casa-cala",
    slug: "casa-cala",
    name: "Casa Cala",
    type: "coastal",
    region: "Paros, Cyclades",
    country: "Greece",
    setting: "Cycladic village above the sea",
    sleeps: 4,
    bedrooms: 2,
    bathrooms: 2,
    season: "May to September",
    summary:
      "A whitewashed house a short walk from the water, with a pool cut into the terrace.",
    description:
      "Rooms open onto a shaded terrace with a low wall and a view of the sea. The beach path starts at the gate; the village is ten minutes on foot.",
    notes: [
      "Rooms open onto a shaded terrace with a low wall and a view of the sea. The beach path starts at the gate; the village is ten minutes on foot.",
      "The interiors stay simple and bright, with white walls and painted shutters. Days move between the water, the terrace, and the shade of the house.",
    ],
    image: {
      src: "/images/stays/casa-cala.jpg",
      alt: "Whitewashed village houses above a blue pool and the sea.",
      width: 1600,
      height: 1067,
      position: "center 45%",
    },
    gallery: [
      {
        src: "/images/stays/casa-cala.jpg",
        alt: "Whitewashed village houses above a blue pool and the sea.",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "cortijo-del-agua",
    slug: "cortijo-del-agua",
    name: "Cortijo del Agua",
    type: "countryside",
    region: "Ronda, Andalusia",
    country: "Spain",
    setting: "Andalusian courtyard house",
    sleeps: 6,
    bedrooms: 3,
    bathrooms: 2,
    season: "March to November",
    summary:
      "A white courtyard house with a bench in the shade and pots of geraniums.",
    description:
      "Thick walls keep the rooms cool through the afternoon. The courtyard is the centre of the house: breakfast under the vine, then a slow walk into town.",
    notes: [
      "Thick walls keep the rooms cool through the afternoon. The courtyard is the centre of the house: breakfast under the vine, then a slow walk into town.",
      "The rooms are plain and restful, with tile, limewash, and the sound of water in the courtyard. It is made for heat, quiet, and unhurried days.",
    ],
    image: {
      src: "/images/stays/cortijo-del-agua.jpg",
      alt: "A white courtyard seen through a brick arch, with a tiled fountain and climbing plants.",
      width: 1600,
      height: 1067,
      position: "center 50%",
    },
    gallery: [
      {
        src: "/images/stays/cortijo-del-agua.jpg",
        alt: "A white courtyard seen through a brick arch, with a tiled fountain and climbing plants.",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "casa-ronda",
    slug: "casa-ronda",
    name: "Casa Ronda",
    type: "guesthouse",
    region: "Ronda, Andalusia",
    country: "Spain",
    setting: "Town guesthouse",
    sleeps: 4,
    bedrooms: 2,
    bathrooms: 1,
    season: "March to November",
    summary:
      "A small guesthouse behind an open doorway, with a stone floor and a quiet patio.",
    description:
      "Two rooms open off a shared patio, each with a window onto white walls. It suits a family or two couples travelling together.",
    notes: [
      "Two rooms open off a shared patio, each with a window onto white walls. It suits a family or two couples travelling together.",
      "The house sits close to the old streets, but the patio keeps its own calm. It is a simple base for walking, eating well, and coming back to shade.",
    ],
    image: {
      src: "/images/stays/casa-ronda.jpg",
      alt: "A white courtyard with an open doorway and a stone floor.",
      width: 1600,
      height: 1067,
      position: "center 45%",
    },
    gallery: [
      {
        src: "/images/stays/casa-ronda.jpg",
        alt: "A white courtyard with an open doorway and a stone floor.",
        width: 1600,
        height: 1067,
      },
    ],
  },
  {
    id: "masseria-bianca",
    slug: "masseria-bianca",
    name: "Masseria Bianca",
    type: "unique",
    region: "Itria Valley, Puglia",
    country: "Italy",
    setting: "Olive grove in the Itria Valley",
    sleeps: 8,
    bedrooms: 4,
    bathrooms: 3,
    season: "April to October",
    summary:
      "A row of trulli with stone roofs, set among olives and dry-stone walls.",
    description:
      "The conical rooms stay cool in summer; the terrace looks over the valley. Long lunches, then shade until the light softens.",
    notes: [
      "The conical rooms stay cool in summer; the terrace looks over the valley. Long lunches, then shade until the light softens.",
      "Around the house, dry-stone walls and olive trees mark the pace of the land. The trulli give the stay a character that could only belong here.",
    ],
    image: {
      src: "/images/stays/masseria-bianca.jpg",
      alt: "A row of white trulli houses with grey stone roofs.",
      width: 1600,
      height: 1067,
      position: "center 50%",
    },
    gallery: [
      {
        src: "/images/stays/masseria-bianca.jpg",
        alt: "A row of white trulli houses with grey stone roofs.",
        width: 1600,
        height: 1067,
      },
    ],
  },
];

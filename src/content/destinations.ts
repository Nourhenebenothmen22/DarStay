import type { Destination } from "@/types/destination";

export const destinations: readonly Destination[] = [
  {
    id: "tuscany",
    name: "Tuscany",
    filterValue: "Tuscany",
    region: "Val d’Orcia",
    country: "Italy",
    note: "Stone farms, cypress roads and long lunches.",
    image: {
      src: "/images/destinations/tuscany.jpg",
      alt: "Olive groves and a stone farmhouse under a pale sky.",
      width: 1600,
      height: 1067,
    },
  },
  {
    id: "andalusia",
    name: "Andalusia",
    filterValue: "Andalusia",
    region: "Ronda",
    country: "Spain",
    note: "White villages, courtyards and afternoon shade.",
    image: {
      src: "/images/destinations/andalusia.jpg",
      alt: "A narrow street of white houses climbing a hillside.",
      width: 1200,
      height: 1500,
    },
  },
  {
    id: "cyclades",
    name: "The Cyclades",
    filterValue: "Cyclades",
    region: "Paros",
    country: "Greece",
    note: "Limewash, sea light and narrow lanes.",
    image: {
      src: "/images/destinations/cyclades.jpg",
      alt: "A stone pathway between whitewashed buildings.",
      width: 1200,
      height: 1500,
    },
  },
  {
    id: "puglia",
    name: "Puglia",
    filterValue: "Puglia",
    region: "Itria Valley",
    country: "Italy",
    note: "Trulli, olive groves and the Itria Valley.",
    image: {
      src: "/images/destinations/puglia.jpg",
      alt: "A narrow alley of white buildings under a street lamp.",
      width: 1200,
      height: 1500,
    },
  },
];

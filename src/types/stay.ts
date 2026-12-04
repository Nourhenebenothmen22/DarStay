export type ImageAsset = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
}>;

export type GalleryImage = ImageAsset &
  Readonly<{
    credit?: string;
  }>;

export type StayType = "guesthouse" | "countryside" | "coastal" | "unique";

export type Stay = Readonly<{
  id: string;
  slug: string;
  name: string;
  type: StayType;
  region: string;
  country: string;
  setting: string;
  summary: string;
  description: string;
  notes: readonly [string, string];
  sleeps: number;
  bedrooms: number;
  bathrooms: number;
  season: string;
  image: ImageAsset;
  gallery: readonly GalleryImage[];
}>;

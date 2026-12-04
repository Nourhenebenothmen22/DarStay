import type { ImageAsset } from "./stay";

export type Destination = Readonly<{
  id: string;
  name: string;
  region: string;
  country: string;
  note: string;
  /** Value the collection search matches against stay region/country text. */
  filterValue: string;
  image: ImageAsset;
}>;

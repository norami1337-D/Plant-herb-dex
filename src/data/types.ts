export type Planet =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn";

export interface Herb {
  id: string;
  dexNumber: number;
  commonName: string;
  latinName: string;
  planet: Planet;
  ailments: string[];
  properties: string[];
  description: string;
  uses: string[];
  remedies: string[];
  history: string;
  warnings: string[];
  relatedHerbs: string[];
  /** Herbs marked poisonous get a prominent danger treatment. */
  poisonous?: boolean;
}

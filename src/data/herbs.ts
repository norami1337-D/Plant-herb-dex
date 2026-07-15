import type { Herb } from "./types";
import { HERBS_A } from "./herbs-a";
import { HERBS_B } from "./herbs-b";
import { HERBS_C } from "./herbs-c";
import { HERBS_D } from "./herbs-d";

export const HERBS: Herb[] = [...HERBS_A, ...HERBS_B, ...HERBS_C, ...HERBS_D];

export const HERB_BY_ID: Map<string, Herb> = new Map(
  HERBS.map((herb) => [herb.id, herb])
);

export function getHerb(id: string): Herb | undefined {
  return HERB_BY_ID.get(id);
}

export function formatDexNumber(n: number): string {
  return `No. ${String(n).padStart(3, "0")}`;
}

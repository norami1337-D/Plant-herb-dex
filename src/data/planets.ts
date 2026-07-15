import type { Planet } from "./types";

export interface PlanetTheme {
  id: Planet;
  name: string;
  glyph: string;
  /** Short poetic epithet shown under the planet name. */
  epithet: string;
  /** Primary accent — glows, borders, highlights. */
  accent: string;
  /** Softer companion tone used in gradients. */
  accentSoft: string;
  /** Deep tone for card backgrounds. */
  deep: string;
  /** CSS gradient for card halos and headers. */
  gradient: string;
  /** Low-alpha glow color for box-shadows / filters. */
  glow: string;
}

export const PLANETS: Record<Planet, PlanetTheme> = {
  sun: {
    id: "sun",
    name: "Sun",
    glyph: "☉",
    epithet: "Radiant Vitality",
    accent: "#ffc247",
    accentSoft: "#ffe9a8",
    deep: "#3a2a10",
    gradient: "linear-gradient(140deg, #6b4a12 0%, #b97f1e 45%, #ffc247 100%)",
    glow: "rgba(255, 194, 71, 0.45)"
  },
  moon: {
    id: "moon",
    name: "Moon",
    glyph: "☾",
    epithet: "Silver Dreaming",
    accent: "#9fb8ff",
    accentSoft: "#dfe8ff",
    deep: "#1b2242",
    gradient: "linear-gradient(140deg, #232a54 0%, #46579e 45%, #9fb8ff 100%)",
    glow: "rgba(159, 184, 255, 0.45)"
  },
  mercury: {
    id: "mercury",
    name: "Mercury",
    glyph: "☿",
    epithet: "Quicksilver Wit",
    accent: "#8be8d0",
    accentSoft: "#d3fff2",
    deep: "#123a33",
    gradient: "linear-gradient(140deg, #114239 0%, #22826d 45%, #8be8d0 100%)",
    glow: "rgba(139, 232, 208, 0.45)"
  },
  venus: {
    id: "venus",
    name: "Venus",
    glyph: "♀",
    epithet: "Gentle Grace",
    accent: "#ff9fbe",
    accentSoft: "#ffdce8",
    deep: "#3f1a2c",
    gradient: "linear-gradient(140deg, #521f36 0%, #a04468 45%, #ff9fbe 100%)",
    glow: "rgba(255, 159, 190, 0.45)"
  },
  mars: {
    id: "mars",
    name: "Mars",
    glyph: "♂",
    epithet: "Ember Courage",
    accent: "#ff8a5c",
    accentSoft: "#ffcdb2",
    deep: "#42160e",
    gradient: "linear-gradient(140deg, #58180c 0%, #a83c1e 45%, #ff8a5c 100%)",
    glow: "rgba(255, 138, 92, 0.45)"
  },
  jupiter: {
    id: "jupiter",
    name: "Jupiter",
    glyph: "♃",
    epithet: "Benevolent Abundance",
    accent: "#b79bff",
    accentSoft: "#e4d8ff",
    deep: "#2b1c4e",
    gradient: "linear-gradient(140deg, #32205c 0%, #6647a8 45%, #b79bff 100%)",
    glow: "rgba(183, 155, 255, 0.45)"
  },
  saturn: {
    id: "saturn",
    name: "Saturn",
    glyph: "♄",
    epithet: "Ancient Patience",
    accent: "#9ccc7a",
    accentSoft: "#d9f0c4",
    deep: "#22331a",
    gradient: "linear-gradient(140deg, #253a1a 0%, #527838 45%, #9ccc7a 100%)",
    glow: "rgba(156, 204, 122, 0.45)"
  }
};

export const PLANET_ORDER: Planet[] = [
  "sun",
  "moon",
  "mercury",
  "venus",
  "mars",
  "jupiter",
  "saturn"
];

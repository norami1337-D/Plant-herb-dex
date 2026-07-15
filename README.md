# 🌿 Herbal Dex

A collectible, illustrated encyclopedia of medicinal herbs — a "Pokédex" for
the classic materia medica of traditional Western herbalism, retold in modern
language. Built as a mobile-first installable web app (PWA) with a
Japanese-RPG-inspired visual style: rich gradients, glowing planet emblems,
drifting spore particles, and hand-drawn SVG botanical art.

## Features

- **40 fully detailed herb entries**, each with a botanical description,
  traditional uses, remedies & preparations interpreted for the modern
  reader, historical notes, modern warnings & contraindications, and
  related herbs.
- **Planetary "type system"** — the astrological herbalists of the
  seventeenth century assigned every herb a ruling planet (Sun, Moon,
  Mercury, Venus, Mars, Jupiter, Saturn). Each planet has its own palette,
  glyph, and glow; filter the dex by planet like elemental types.
- **Fast search** by herb name, Latin name, ailment ("headache"), or
  medicinal property ("calming").
- **Alphabetical browsing** via the A–Z rail.
- **Discovery mechanic** — herbs start as silhouetted "???" entries and are
  revealed when you open them; a collection meter tracks progress (n / 40).
- **Favorites** — press herbs into your own herbal; persisted locally.
- **Hand-crafted SVG illustration for every herb**, composed from a shared
  library of botanical primitives (leaves, fronds, umbels, spikes, bells).
- **Poisonous plants** (Foxglove, Henbane) carry prominent danger banners —
  their historical entries are recorded for study, never for use.
- **PWA** — installable to the home screen, works offline (all data and art
  ship in the bundle; no backend, no external requests).

## Tech

React 18 · TypeScript · Vite · framer-motion · react-router · vite-plugin-pwa —
fonts bundled via Fontsource (Cormorant Garamond + M PLUS Rounded 1c).

## Develop

```sh
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build (dist/)
npm run preview   # serve the production build
```

## Disclaimer

Content is a modern interpretation of historical herbal lore, provided for
education and delight. It is not medical advice; several historical remedies
are noted precisely because they are now known to be unsafe.

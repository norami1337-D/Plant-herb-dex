# 🪄 Wizard Planner

**A gentle grimoire for your day** — a mobile-first daily planner and scheduler built
specifically for brains with ADHD, wrapped in an elegant, original wizarding aesthetic:
midnight-library palettes, parchment cards, floating candles, and potion-inspired accents.

No franchise assets, characters, or names — just the atmosphere of candlelight and old magic.

## Why it works for ADHD

- **One thing at a time.** The home screen surfaces a single **Next Task** and your top-3
  **Today's Priorities**. Everything else stays out of sight until you want it.
- **Zero-friction capture.** The wand button opens the **Brain Dump** (a pensieve) from
  anywhere — type a thought, hit enter, move on. Promote thoughts to real tasks later.
- **Gentle, escalating reminders.** Timed tasks nudge you at −15 min, at start, then softly
  afterwards ("Even five minutes counts") — encouragement, never shame.
- **Rewards, not guilt.** Completing anything earns XP toward wizard levels
  (Apprentice → Archmage), unlocking spells, potions and enchanted items, plus achievements
  and a daily streak flame.
- **Big touch targets, minimal clutter, reduced-motion support, screen-reader labels.**

## Features

- 📜 **Today** — greeting, streak, Next Task widget, Today's Priorities widget, progress ring, day scroll
- 📅 **Plan** — week strip, time-block schedule, drag-and-drop ordering of anytime tasks,
  recurring tasks (daily / weekdays / weekly), `.ics` calendar export
- ⚗️ **Focus** — Pomodoro "brews" with configurable lengths and rest, animated cauldron ring
- 🌙 **Rituals** — habit tracker with 7-day grid and per-habit streaks
- 📖 **Grimoire** — wizard level & XP bar, enchanted collection of unlockables, achievements,
  stats, and settings (reminders, rest length)
- 💭 **Brain Dump** — global quick-capture inbox, reachable from every screen

All data is stored locally on-device (`localStorage`). Installable as a PWA.

## Tech

React 18 + TypeScript + Vite · framer-motion · react-router · vite-plugin-pwa

```bash
npm install
npm run dev      # local development
npm run build    # type-check + production build
```

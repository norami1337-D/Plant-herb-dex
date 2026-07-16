import type { AppState, Priority } from "./types";
import { streakFrom, todayKey, timeToMin } from "./dates";

/* ---------- XP ---------- */

export const XP = {
  task: (p: Priority) => 10 + p * 5,
  habit: 8,
  focus: 15,
  dump: 2
};

/** Total XP required to *reach* a level (level 1 = 0 XP) */
export function xpForLevel(level: number): number {
  let total = 0;
  for (let l = 1; l < level; l++) total += 80 + (l - 1) * 45;
  return total;
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level += 1;
  return level;
}

export interface LevelInfo {
  level: number;
  title: string;
  intoLevel: number;
  needed: number;
  pct: number;
}

const TITLES: [number, string][] = [
  [1, "Apprentice"],
  [3, "Initiate of the Quill"],
  [5, "Conjurer"],
  [8, "Enchanter"],
  [12, "Potion Master"],
  [16, "Sorcerer"],
  [21, "Magus"],
  [27, "Archmage"],
  [34, "Grand Archmage"],
  [42, "Keeper of the Eternal Flame"]
];

export function titleForLevel(level: number): string {
  let title = TITLES[0][1];
  for (const [lv, t] of TITLES) if (level >= lv) title = t;
  return title;
}

export function levelInfo(xp: number): LevelInfo {
  const level = levelFromXp(xp);
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const intoLevel = xp - base;
  const needed = next - base;
  return { level, title: titleForLevel(level), intoLevel, needed, pct: Math.min(1, intoLevel / needed) };
}

/* ---------- Unlockables ---------- */

export interface Unlockable {
  level: number;
  kind: "spell" | "potion" | "item";
  name: string;
  icon: string;
  desc: string;
}

export const UNLOCKS: Unlockable[] = [
  { level: 1, kind: "item", name: "Apprentice's Wand", icon: "🪄", desc: "A humble willow wand. Every great wizard starts here." },
  { level: 2, kind: "spell", name: "Candlelight Charm", icon: "🕯️", desc: "Conjures a floating candle to light your path through the day." },
  { level: 3, kind: "potion", name: "Elixir of Small Steps", icon: "🧪", desc: "One sip makes any task feel a little smaller." },
  { level: 4, kind: "item", name: "Phoenix Quill", icon: "🪶", desc: "A quill that never runs dry — for capturing every stray thought." },
  { level: 5, kind: "spell", name: "Charm of Beginnings", icon: "✨", desc: "The hardest part is starting. This charm handles that." },
  { level: 6, kind: "potion", name: "Draught of Deep Focus", icon: "⚗️", desc: "Brewed under a new moon. Grants uninterrupted concentration." },
  { level: 8, kind: "item", name: "Enchanted Hourglass", icon: "⏳", desc: "Sands that flow only while you focus. Time becomes visible." },
  { level: 10, kind: "spell", name: "Streakfire Spell", icon: "🔥", desc: "An ember that grows brighter with every consecutive day." },
  { level: 12, kind: "potion", name: "Potion of Gentle Mornings", icon: "🌅", desc: "Softens the edges of early hours." },
  { level: 14, kind: "item", name: "Crystal Orb of Clarity", icon: "🔮", desc: "Shows only what matters right now. Nothing more." },
  { level: 16, kind: "spell", name: "Banishing Charm", icon: "🌀", desc: "Banishes distraction to the far side of the castle." },
  { level: 18, kind: "item", name: "Cloak of Calm", icon: "🧥", desc: "Woven from twilight. Wearing it, overwhelm cannot find you." },
  { level: 21, kind: "potion", name: "Felix Momentum", icon: "🍀", desc: "Liquid momentum. Each finished task pours a little more." },
  { level: 24, kind: "spell", name: "Summon Motivation", icon: "🦌", desc: "A silvery guardian appears when you need it most." },
  { level: 27, kind: "item", name: "Archmage's Grimoire", icon: "📖", desc: "Your deeds, written in starlight, bound in dragonhide." },
  { level: 30, kind: "spell", name: "Eternal Flame", icon: "☀️", desc: "The final lesson: consistency is the greatest magic of all." }
];

/* ---------- Achievements ---------- */

export interface AchievementDef {
  id: string;
  name: string;
  icon: string;
  desc: string;
  check: (s: AppState) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: "first-task", name: "First Incantation", icon: "🪄",
    desc: "Complete your first task.",
    check: (s) => s.progress.tasksCompleted >= 1
  },
  {
    id: "task-10", name: "Ten Charms Cast", icon: "✨",
    desc: "Complete 10 tasks.",
    check: (s) => s.progress.tasksCompleted >= 10
  },
  {
    id: "task-50", name: "Spellbook Scholar", icon: "📜",
    desc: "Complete 50 tasks.",
    check: (s) => s.progress.tasksCompleted >= 50
  },
  {
    id: "task-200", name: "Master of Rituals", icon: "🏰",
    desc: "Complete 200 tasks.",
    check: (s) => s.progress.tasksCompleted >= 200
  },
  {
    id: "streak-3", name: "Kindled Ember", icon: "🕯️",
    desc: "A 3-day streak of getting things done.",
    check: (s) => streakFrom(s.progress.activityDates) >= 3
  },
  {
    id: "streak-7", name: "Week of Wonders", icon: "🔥",
    desc: "Keep a 7-day streak alive.",
    check: (s) => streakFrom(s.progress.activityDates) >= 7
  },
  {
    id: "streak-30", name: "Eternal Flame", icon: "☀️",
    desc: "A full 30-day streak. Legendary.",
    check: (s) => streakFrom(s.progress.activityDates) >= 30
  },
  {
    id: "focus-first", name: "First Brew", icon: "⚗️",
    desc: "Finish your first focus session.",
    check: (s) => s.progress.focusSessions >= 1
  },
  {
    id: "focus-10", name: "Potion Master", icon: "🧪",
    desc: "Finish 10 focus sessions.",
    check: (s) => s.progress.focusSessions >= 10
  },
  {
    id: "focus-marathon", name: "Deep in the Cauldron", icon: "🌙",
    desc: "Brew 4 focus sessions in one day.",
    check: (s) => (s.progress.focusByDate[todayKey()] ?? 0) >= 4
  },
  {
    id: "habit-first", name: "Daily Ritual", icon: "🌿",
    desc: "Check off a habit for the first time.",
    check: (s) => s.habits.some((h) => h.dates.length > 0)
  },
  {
    id: "habit-week", name: "Ritual Keeper", icon: "🌗",
    desc: "Keep one habit going 7 days in a row.",
    check: (s) => s.habits.some((h) => streakFrom(h.dates) >= 7)
  },
  {
    id: "dump-first", name: "Pensieve Keeper", icon: "💭",
    desc: "Capture a thought in the brain dump.",
    check: (s) => s.dump.length > 0 || s.progress.achievements["dump-first"] !== undefined
  },
  {
    id: "early-bird", name: "Dawn Charm", icon: "🌅",
    desc: "Complete a task before 9 in the morning.",
    check: () => new Date().getHours() < 9
  },
  {
    id: "clean-sweep", name: "Clean Sweep", icon: "🧹",
    desc: "Complete every task planned for a day.",
    check: (s) => {
      const t = todayKey();
      const todays = s.tasks.filter((task) => {
        if (task.recurrence === "none") return task.date === t;
        return task.doneDates.includes(t) || task.date <= t;
      });
      return todays.length >= 3 && todays.every((task) =>
        task.recurrence === "none" ? task.done : task.doneDates.includes(t)
      );
    }
  },
  {
    id: "night-planner", name: "Stargazer", icon: "🌌",
    desc: "Plan tomorrow before it begins.",
    check: (s) => s.tasks.some((task) => task.recurrence === "none" && task.date > todayKey())
  }
];

/** Time-of-day sensitive checks need the completing time, others just state */
export function newlyUnlocked(state: AppState): AchievementDef[] {
  return ACHIEVEMENTS.filter(
    (a) => state.progress.achievements[a.id] === undefined && a.check(state)
  );
}

/** Sort helper: timed tasks first (by time), anytime tasks by manual order so drag-and-drop sticks */
export function compareTasks(aTime: string | null, aOrder: number, bTime: string | null, bOrder: number): number {
  if (aTime && bTime) return timeToMin(aTime) - timeToMin(bTime);
  if (aTime) return -1;
  if (bTime) return 1;
  return aOrder - bOrder;
}

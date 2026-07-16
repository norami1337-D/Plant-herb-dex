/** Priority: 0 = someday, 1 = low, 2 = important, 3 = urgent */
export type Priority = 0 | 1 | 2 | 3;

export type Recurrence = "none" | "daily" | "weekdays" | "weekly";

export interface Task {
  id: string;
  title: string;
  notes: string;
  /** Anchor date, YYYY-MM-DD. For recurring tasks this is the first day. */
  date: string;
  /** "HH:MM" 24h, or null for an anytime task */
  time: string | null;
  durationMin: number;
  priority: Priority;
  recurrence: Recurrence;
  /** Completion for one-off tasks */
  done: boolean;
  /** Completion dates for recurring tasks */
  doneDates: string[];
  createdAt: number;
  /** Manual sort order inside a day's anytime list */
  order: number;
}

export interface DumpItem {
  id: string;
  text: string;
  createdAt: number;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  /** Dates (YYYY-MM-DD) the habit was checked */
  dates: string[];
  createdAt: number;
}

export interface Progress {
  xp: number;
  /** Achievement id → unlock timestamp */
  achievements: Record<string, number>;
  /** Every date on which something was completed (tasks, habits, focus) */
  activityDates: string[];
  tasksCompleted: number;
  focusSessions: number;
  focusMinutes: number;
  /** Focus sessions per date */
  focusByDate: Record<string, number>;
}

export interface Settings {
  remindersOn: boolean;
  focusMin: number;
  breakMin: number;
  userName: string;
}

export interface AppState {
  version: number;
  tasks: Task[];
  dump: DumpItem[];
  habits: Habit[];
  progress: Progress;
  settings: Settings;
}

/** Transient celebration event surfaced as a toast */
export interface Celebration {
  id: number;
  kind: "xp" | "levelup" | "achievement" | "info";
  text: string;
  sub?: string;
  icon?: string;
}

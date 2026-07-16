import {
  createContext, useContext, useEffect, useMemo, useReducer, type ReactNode
} from "react";
import type {
  AppState, Celebration, DumpItem, Habit, Priority, Recurrence, Task
} from "../lib/types";
import { isDoneOn, todayKey } from "../lib/dates";
import { XP, levelFromXp, newlyUnlocked, titleForLevel, UNLOCKS } from "../lib/magic";

const STORAGE_KEY = "wizard-planner-v1";

function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function defaultState(): AppState {
  return {
    version: 1,
    tasks: [],
    dump: [],
    habits: [],
    progress: {
      xp: 0,
      achievements: {},
      activityDates: [],
      tasksCompleted: 0,
      focusSessions: 0,
      focusMinutes: 0,
      focusByDate: {}
    },
    settings: { remindersOn: false, focusMin: 25, breakMin: 5, userName: "" }
  };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    return { ...defaultState(), ...parsed, progress: { ...defaultState().progress, ...parsed.progress } };
  } catch {
    return defaultState();
  }
}

export interface TaskInput {
  title: string;
  notes: string;
  date: string;
  time: string | null;
  durationMin: number;
  priority: Priority;
  recurrence: Recurrence;
}

type Action =
  | { type: "addTask"; input: TaskInput }
  | { type: "updateTask"; id: string; input: TaskInput }
  | { type: "deleteTask"; id: string }
  | { type: "toggleTask"; id: string; date: string }
  | { type: "reorderTasks"; ids: string[] }
  | { type: "moveTask"; id: string; date: string }
  | { type: "addDump"; text: string }
  | { type: "deleteDump"; id: string }
  | { type: "addHabit"; name: string; icon: string }
  | { type: "deleteHabit"; id: string }
  | { type: "toggleHabit"; id: string; date: string }
  | { type: "focusDone"; minutes: number }
  | { type: "setSettings"; patch: Partial<AppState["settings"]> }
  | { type: "resetAll" };

interface StoreShape {
  state: AppState;
  celebrations: Celebration[];
  dismissCelebration: (id: number) => void;
}

interface Reduced {
  state: AppState;
  events: Celebration[];
}

let celebrationSeq = 1;

function celebrate(kind: Celebration["kind"], text: string, sub?: string, icon?: string): Celebration {
  return { id: celebrationSeq++, kind, text, sub, icon };
}

/** Add XP, detect level-ups and achievements; returns new state + toast events */
function award(state: AppState, xp: number, reason: string): Reduced {
  const events: Celebration[] = [];
  const before = levelFromXp(state.progress.xp);
  const today = todayKey();
  const activityDates = state.progress.activityDates.includes(today)
    ? state.progress.activityDates
    : [...state.progress.activityDates, today];
  let next: AppState = {
    ...state,
    progress: { ...state.progress, xp: state.progress.xp + xp, activityDates }
  };
  if (xp > 0) events.push(celebrate("xp", `+${xp} XP`, reason, "✨"));
  const after = levelFromXp(next.progress.xp);
  if (after > before) {
    const unlock = UNLOCKS.find((u) => u.level === after);
    events.push(
      celebrate(
        "levelup",
        `Level ${after} — ${titleForLevel(after)}`,
        unlock ? `Unlocked: ${unlock.name}` : "Your power grows.",
        unlock?.icon ?? "🌟"
      )
    );
  }
  for (const a of newlyUnlocked(next)) {
    next = {
      ...next,
      progress: {
        ...next.progress,
        achievements: { ...next.progress.achievements, [a.id]: Date.now() }
      }
    };
    events.push(celebrate("achievement", a.name, a.desc, a.icon));
  }
  return { state: next, events };
}

function reduce(prev: Reduced, action: Action): Reduced {
  const state = prev.state;
  switch (action.type) {
    case "addTask": {
      const order = Math.max(0, ...state.tasks.map((t) => t.order + 1));
      const task: Task = {
        id: uid(), done: false, doneDates: [], createdAt: Date.now(), order,
        ...action.input
      };
      return { state: { ...state, tasks: [...state.tasks, task] }, events: [] };
    }
    case "updateTask": {
      const tasks = state.tasks.map((t) => (t.id === action.id ? { ...t, ...action.input } : t));
      return { state: { ...state, tasks }, events: [] };
    }
    case "deleteTask":
      return { state: { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) }, events: [] };
    case "toggleTask": {
      const task = state.tasks.find((t) => t.id === action.id);
      if (!task) return { state, events: [] };
      const wasDone = isDoneOn(task, action.date);
      const tasks = state.tasks.map((t) => {
        if (t.id !== action.id) return t;
        if (t.recurrence === "none") return { ...t, done: !wasDone };
        return {
          ...t,
          doneDates: wasDone
            ? t.doneDates.filter((d) => d !== action.date)
            : [...t.doneDates, action.date]
        };
      });
      let next: AppState = { ...state, tasks };
      if (wasDone) {
        // Undo: refund the XP so toggling can't be farmed, keep levels honest
        next = {
          ...next,
          progress: {
            ...next.progress,
            tasksCompleted: Math.max(0, next.progress.tasksCompleted - 1),
            xp: Math.max(0, next.progress.xp - XP.task(task.priority))
          }
        };
        return { state: next, events: [] };
      }
      next = {
        ...next,
        progress: { ...next.progress, tasksCompleted: next.progress.tasksCompleted + 1 }
      };
      return award(next, XP.task(task.priority), "Task complete");
    }
    case "reorderTasks": {
      const orderMap = new Map(action.ids.map((id, i) => [id, i]));
      const tasks = state.tasks.map((t) =>
        orderMap.has(t.id) ? { ...t, order: orderMap.get(t.id)! } : t
      );
      return { state: { ...state, tasks }, events: [] };
    }
    case "moveTask": {
      const tasks = state.tasks.map((t) => (t.id === action.id ? { ...t, date: action.date } : t));
      return { state: { ...state, tasks }, events: [] };
    }
    case "addDump": {
      const item: DumpItem = { id: uid(), text: action.text, createdAt: Date.now() };
      return award({ ...state, dump: [item, ...state.dump] }, XP.dump, "Thought captured");
    }
    case "deleteDump":
      return { state: { ...state, dump: state.dump.filter((d) => d.id !== action.id) }, events: [] };
    case "addHabit": {
      const habit: Habit = { id: uid(), name: action.name, icon: action.icon, dates: [], createdAt: Date.now() };
      return { state: { ...state, habits: [...state.habits, habit] }, events: [] };
    }
    case "deleteHabit":
      return { state: { ...state, habits: state.habits.filter((h) => h.id !== action.id) }, events: [] };
    case "toggleHabit": {
      const habit = state.habits.find((h) => h.id === action.id);
      if (!habit) return { state, events: [] };
      const has = habit.dates.includes(action.date);
      const habits = state.habits.map((h) =>
        h.id === action.id
          ? { ...h, dates: has ? h.dates.filter((d) => d !== action.date) : [...h.dates, action.date] }
          : h
      );
      if (has) {
        return {
          state: {
            ...state,
            habits,
            progress: { ...state.progress, xp: Math.max(0, state.progress.xp - XP.habit) }
          },
          events: []
        };
      }
      return award({ ...state, habits }, XP.habit, "Ritual kept");
    }
    case "focusDone": {
      const today = todayKey();
      const next: AppState = {
        ...state,
        progress: {
          ...state.progress,
          focusSessions: state.progress.focusSessions + 1,
          focusMinutes: state.progress.focusMinutes + action.minutes,
          focusByDate: {
            ...state.progress.focusByDate,
            [today]: (state.progress.focusByDate[today] ?? 0) + 1
          }
        }
      };
      return award(next, XP.focus, "Focus brew complete");
    }
    case "setSettings":
      return { state: { ...state, settings: { ...state.settings, ...action.patch } }, events: [] };
    case "resetAll":
      return { state: defaultState(), events: [] };
  }
}

type InnerState = { app: Reduced; celebrations: Celebration[] };

function innerReduce(
  s: InnerState,
  a: Action | { type: "_dismiss"; id: number }
): InnerState {
  if (a.type === "_dismiss") {
    return { ...s, celebrations: s.celebrations.filter((c) => c.id !== a.id) };
  }
  const app = reduce(s.app, a);
  return { app, celebrations: [...s.celebrations, ...app.events].slice(-4) };
}

const StoreCtx = createContext<(StoreShape & { dispatch: (a: Action) => void }) | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [inner, rawDispatch] = useReducer(innerReduce, undefined, () => ({
    app: { state: load(), events: [] },
    celebrations: [] as Celebration[]
  }));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inner.app.state));
  }, [inner.app.state]);

  const value = useMemo(
    () => ({
      state: inner.app.state,
      celebrations: inner.celebrations,
      dispatch: rawDispatch as (a: Action) => void,
      dismissCelebration: (id: number) => rawDispatch({ type: "_dismiss", id })
    }),
    [inner]
  );

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore outside provider");
  return ctx;
}

import { useMemo } from "react";
import { useStore } from "./store";
import type { Task } from "../lib/types";
import { isDoneOn, occursOn, timeToMin } from "../lib/dates";
import { compareTasks } from "../lib/magic";

export interface DayTasks {
  all: Task[];
  timed: Task[];
  anytime: Task[];
  done: number;
  total: number;
}

export function sortDayTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => compareTasks(a.time, a.order, b.time, b.order));
}

export function useDayTasks(date: string): DayTasks {
  const { state } = useStore();
  return useMemo(() => {
    const all = sortDayTasks(state.tasks.filter((t) => occursOn(t, date)));
    const timed = all.filter((t) => t.time);
    const anytime = all.filter((t) => !t.time);
    const done = all.filter((t) => isDoneOn(t, date)).length;
    return { all, timed, anytime, done, total: all.length };
  }, [state.tasks, date]);
}

/** The single next thing to do: the soonest upcoming/current timed task, else highest-priority anytime task. */
export function nextTask(day: DayTasks, date: string, now: Date): Task | null {
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const pendingTimed = day.timed.filter((t) => !isDoneOn(t, date));
  const current = pendingTimed.find(
    (t) => timeToMin(t.time!) <= nowMin && nowMin < timeToMin(t.time!) + t.durationMin
  );
  if (current) return current;
  const upcoming = pendingTimed.find((t) => timeToMin(t.time!) >= nowMin);
  if (upcoming) return upcoming;
  const anytime = day.anytime
    .filter((t) => !isDoneOn(t, date))
    .sort((a, b) => (b.priority !== a.priority ? b.priority - a.priority : a.order - b.order));
  if (anytime.length > 0) return anytime[0];
  return pendingTimed[0] ?? null;
}

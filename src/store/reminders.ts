import { useEffect, useRef } from "react";
import { useStore } from "./store";
import { isDoneOn, occursOn, timeToMin, todayKey } from "../lib/dates";

/**
 * Gentle escalating reminders for timed tasks today.
 * Stages: 15 min before → at start → 10 min after → 25 min after.
 * Tone softens rather than sharpens as time passes — no shame, just a nudge.
 */
const STAGES: { at: number; msg: (title: string) => string }[] = [
  { at: -15, msg: (t) => `In 15 minutes: ${t}. A good moment to wrap up.` },
  { at: 0, msg: (t) => `It's time for “${t}”. The candles are lit. 🕯️` },
  { at: 10, msg: (t) => `“${t}” is waiting, whenever you're ready. No rush.` },
  { at: 25, msg: (t) => `Still time for “${t}”. Even five minutes counts. ✨` }
];

export function useReminders(onNudge: (text: string) => void) {
  const { state } = useStore();
  const fired = useRef<Set<string>>(new Set());
  const stateRef = useRef(state);
  stateRef.current = state;
  const nudgeRef = useRef(onNudge);
  nudgeRef.current = onNudge;

  useEffect(() => {
    const tick = () => {
      const s = stateRef.current;
      if (!s.settings.remindersOn) return;
      const today = todayKey();
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      for (const task of s.tasks) {
        if (!task.time || !occursOn(task, today) || isDoneOn(task, today)) continue;
        const start = timeToMin(task.time);
        for (const stage of STAGES) {
          const key = `${task.id}-${today}-${stage.at}`;
          const delta = nowMin - start;
          if (delta >= stage.at && delta < stage.at + 5 && !fired.current.has(key)) {
            fired.current.add(key);
            const text = stage.msg(task.title);
            nudgeRef.current(text);
            if ("Notification" in window && Notification.permission === "granted") {
              try {
                new Notification("Wizard Planner", { body: text, tag: key });
              } catch {
                /* some platforms only allow notifications from a service worker */
              }
            }
            break;
          }
        }
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);
}

export async function requestNotifications(): Promise<boolean> {
  if (!("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  const res = await Notification.requestPermission();
  return res === "granted";
}

import type { Task } from "./types";
import { fromKey, timeToMin } from "./dates";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function icsStamp(d: Date): string {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function esc(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

function taskEvent(task: Task, dateKey: string): string {
  const start = fromKey(dateKey);
  if (task.time) {
    const min = timeToMin(task.time);
    start.setHours(Math.floor(min / 60), min % 60);
  } else {
    start.setHours(9, 0);
  }
  const end = new Date(start.getTime() + task.durationMin * 60000);
  const lines = [
    "BEGIN:VEVENT",
    `UID:${task.id}-${dateKey}@wizardplanner`,
    `DTSTAMP:${icsStamp(new Date())}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    `SUMMARY:${esc(task.title)}`
  ];
  if (task.notes) lines.push(`DESCRIPTION:${esc(task.notes)}`);
  lines.push("END:VEVENT");
  return lines.join("\r\n");
}

export function downloadIcs(tasks: Task[], dateKey: string, filename: string): void {
  const body = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wizard Planner//EN",
    ...tasks.map((t) => taskEvent(t, dateKey)),
    "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([body], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

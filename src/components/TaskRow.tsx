import { motion } from "framer-motion";
import type { Task } from "../lib/types";
import { fmtDuration, fmtTime, isDoneOn } from "../lib/dates";

interface Props {
  task: Task;
  date: string;
  onToggle: () => void;
  onOpen: () => void;
  dragHandle?: boolean;
}

const PRIORITY_LABEL = ["Someday", "", "Important", "Urgent"];
const RECUR_LABEL: Record<string, string> = {
  daily: "Daily",
  weekdays: "Weekdays",
  weekly: "Weekly"
};

export function TaskRow({ task, date, onToggle, onOpen, dragHandle }: Props) {
  const done = isDoneOn(task, date);
  return (
    <div
      className={`task-row${done ? " task-row--done" : ""}${dragHandle ? " task-row--drag" : ""}`}
      data-p={task.priority}
    >
      <button
        className="rune"
        onClick={onToggle}
        aria-label={done ? `Mark “${task.title}” as not done` : `Complete “${task.title}”`}
      >
        <motion.span
          className={`rune-circle${done ? " rune-circle--done" : ""}`}
          animate={done ? { scale: [1, 1.35, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
        >
          {done ? "✓" : ""}
        </motion.span>
      </button>
      <button
        className="task-main"
        onClick={onOpen}
        style={{ textAlign: "left", display: "block" }}
        aria-label={`Edit “${task.title}”`}
      >
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          {task.time && (
            <span>
              🕯️ {fmtTime(task.time)} · {fmtDuration(task.durationMin)}
            </span>
          )}
          {!task.time && <span>{fmtDuration(task.durationMin)}</span>}
          {task.priority >= 2 && (
            <span className={`pill pill--p${task.priority}`}>{PRIORITY_LABEL[task.priority]}</span>
          )}
          {task.recurrence !== "none" && (
            <span className="pill pill--recur">↻ {RECUR_LABEL[task.recurrence]}</span>
          )}
        </div>
      </button>
    </div>
  );
}

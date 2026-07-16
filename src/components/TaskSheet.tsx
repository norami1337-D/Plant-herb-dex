import { useEffect, useState } from "react";
import type { Priority, Recurrence, Task } from "../lib/types";
import { todayKey } from "../lib/dates";
import { downloadIcs } from "../lib/ics";
import { useStore, type TaskInput } from "../store/store";
import { Sheet } from "./Sheet";

interface Props {
  open: boolean;
  onClose: () => void;
  /** Existing task to edit, or null to create */
  task: Task | null;
  /** Default date for new tasks */
  defaultDate: string;
  /** Prefilled title (from brain dump promotion) */
  seedTitle?: string;
  /** Called only when the task is actually saved (not on cancel) */
  onSaved?: () => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 1, label: "Gentle" },
  { value: 2, label: "Important" },
  { value: 3, label: "Urgent" },
  { value: 0, label: "Someday" }
];

const RECURRENCES: { value: Recurrence; label: string }[] = [
  { value: "none", label: "Once" },
  { value: "daily", label: "Daily" },
  { value: "weekdays", label: "Weekdays" },
  { value: "weekly", label: "Weekly" }
];

const DURATIONS = [15, 30, 45, 60, 90, 120];

export function TaskSheet({ open, onClose, task, defaultDate, seedTitle, onSaved }: Props) {
  const { dispatch } = useStore();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(defaultDate);
  const [time, setTime] = useState("");
  const [durationMin, setDurationMin] = useState(30);
  const [priority, setPriority] = useState<Priority>(1);
  const [recurrence, setRecurrence] = useState<Recurrence>("none");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTitle(task?.title ?? seedTitle ?? "");
    setNotes(task?.notes ?? "");
    setDate(task?.date ?? defaultDate);
    setTime(task?.time ?? "");
    setDurationMin(task?.durationMin ?? 30);
    setPriority(task?.priority ?? 1);
    setRecurrence(task?.recurrence ?? "none");
    setConfirmDelete(false);
  }, [open, task, defaultDate, seedTitle]);

  const save = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const input: TaskInput = {
      title: trimmed,
      notes: notes.trim(),
      date: date || todayKey(),
      time: time || null,
      durationMin,
      priority,
      recurrence
    };
    if (task) dispatch({ type: "updateTask", id: task.id, input });
    else dispatch({ type: "addTask", input });
    onSaved?.();
    onClose();
  };

  return (
    <Sheet open={open} onClose={onClose} label={task ? "Edit task" : "New task"}>
      <h2>{task ? "Edit Spell" : "New Task"}</h2>

      <div className="field">
        <label htmlFor="task-title">What needs doing?</label>
        <input
          id="task-title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Reply to the owl post"
          autoComplete="off"
          enterKeyHint="done"
        />
      </div>

      <div className="field">
        <label>Priority</label>
        <div className="chips" role="group" aria-label="Priority">
          {PRIORITIES.map((p) => (
            <button
              key={p.value}
              className="chip"
              aria-pressed={priority === p.value}
              onClick={() => setPriority(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="row" style={{ gap: 12 }}>
        <div className="field" style={{ flex: 1 }}>
          <label htmlFor="task-date">Day</label>
          <input
            id="task-date"
            className="input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label htmlFor="task-time">Time (optional)</label>
          <input
            id="task-time"
            className="input"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label>How long?</label>
        <div className="chips" role="group" aria-label="Duration">
          {DURATIONS.map((d) => (
            <button
              key={d}
              className="chip"
              aria-pressed={durationMin === d}
              onClick={() => setDurationMin(d)}
            >
              {d < 60 ? `${d}m` : `${d / 60}h${d % 60 ? "½" : ""}`}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>Repeats</label>
        <div className="chips" role="group" aria-label="Recurrence">
          {RECURRENCES.map((r) => (
            <button
              key={r.value}
              className="chip"
              aria-pressed={recurrence === r.value}
              onClick={() => setRecurrence(r.value)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label htmlFor="task-notes">Notes (optional)</label>
        <textarea
          id="task-notes"
          className="input"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Anything future-you should know"
        />
      </div>

      <div className="stack">
        <button className="btn btn--gold btn--full" onClick={save} disabled={!title.trim()}>
          {task ? "Save Changes" : "Add to the Plan ✨"}
        </button>
        {task && (
          <div className="row">
            <button
              className="btn btn--ghost"
              style={{ flex: 1 }}
              onClick={() => downloadIcs([task], date || task.date, `${task.title}.ics`)}
            >
              📅 Add to Calendar
            </button>
            <button
              className="btn btn--ghost btn--danger"
              style={{ flex: 1 }}
              onClick={() => {
                if (!confirmDelete) {
                  setConfirmDelete(true);
                  return;
                }
                dispatch({ type: "deleteTask", id: task.id });
                onClose();
              }}
            >
              {confirmDelete ? "Really delete?" : "Delete"}
            </button>
          </div>
        )}
      </div>
    </Sheet>
  );
}

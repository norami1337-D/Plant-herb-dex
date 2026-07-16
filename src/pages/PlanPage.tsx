import { useMemo, useState } from "react";
import { Reorder } from "framer-motion";
import { useStore } from "../store/store";
import { useDayTasks } from "../store/selectors";
import {
  addDays, dayShort, fromKey, isDoneOn, occursOn, prettyDate, relativeDay, todayKey
} from "../lib/dates";
import { downloadIcs } from "../lib/ics";
import type { Task } from "../lib/types";
import { TaskRow } from "../components/TaskRow";
import { TaskSheet } from "../components/TaskSheet";
import { GripIcon, PlusIcon } from "../components/Icons";

/** Monday-start week containing the given date */
function weekOf(key: string): string[] {
  const d = fromKey(key);
  const dow = (d.getDay() + 6) % 7;
  const monday = addDays(key, -dow);
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

export function PlanPage() {
  const { state, dispatch } = useStore();
  const today = todayKey();
  const [selected, setSelected] = useState(today);
  const [weekAnchor, setWeekAnchor] = useState(today);
  const [editing, setEditing] = useState<Task | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const week = useMemo(() => weekOf(weekAnchor), [weekAnchor]);
  const day = useDayTasks(selected);

  const dots = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const key of week) map[key] = state.tasks.some((t) => occursOn(t, key));
    return map;
  }, [week, state.tasks]);

  const openTask = (t: Task) => {
    setEditing(t);
    setSheetOpen(true);
  };

  const anytimePending = day.anytime;

  return (
    <div className="page">
      <header className="row row--between">
        <div>
          <h1 className="page-title">The Plan</h1>
          <p className="page-sub">{relativeDay(selected)}</p>
        </div>
        <div className="row" style={{ gap: 4 }}>
          <button
            className="icon-btn"
            aria-label="Previous week"
            onClick={() => setWeekAnchor(addDays(weekAnchor, -7))}
          >
            ‹
          </button>
          <button
            className="chip"
            onClick={() => {
              setWeekAnchor(today);
              setSelected(today);
            }}
          >
            Today
          </button>
          <button
            className="icon-btn"
            aria-label="Next week"
            onClick={() => setWeekAnchor(addDays(weekAnchor, 7))}
          >
            ›
          </button>
        </div>
      </header>

      <div className="week-strip" role="tablist" aria-label="Week days">
        {week.map((key) => (
          <button
            key={key}
            role="tab"
            aria-selected={key === selected}
            className={`week-day${key === selected ? " week-day--active" : ""}`}
            onClick={() => setSelected(key)}
          >
            <span>{dayShort(key)[0]}</span>
            <b>{fromKey(key).getDate()}</b>
            {dots[key] ? <span className="week-dot" /> : <span style={{ height: 5 }} />}
          </button>
        ))}
      </div>
      <p className="muted" style={{ fontSize: 13, textAlign: "center" }}>{prettyDate(selected)}</p>

      {/* Timed schedule */}
      {day.timed.length > 0 && (
        <>
          <div className="section-label">Time Blocks</div>
          <div className="stack">
            {day.timed.map((t) => (
              <TaskRow
                key={t.id}
                task={t}
                date={selected}
                onToggle={() => dispatch({ type: "toggleTask", id: t.id, date: selected })}
                onOpen={() => openTask(t)}
              />
            ))}
          </div>
        </>
      )}

      {/* Anytime tasks — drag to reorder */}
      <div className="section-label">Anytime {anytimePending.length > 1 ? "· drag to order" : ""}</div>
      {anytimePending.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">📜</div>
          <p>No tasks for this day yet. One small step is enough to start.</p>
        </div>
      ) : (
        <Reorder.Group
          axis="y"
          as="div"
          className="stack"
          values={anytimePending.map((t) => t.id)}
          onReorder={(ids: string[]) => dispatch({ type: "reorderTasks", ids })}
        >
          {anytimePending.map((t) => (
            <Reorder.Item key={t.id} value={t.id} as="div" style={{ position: "relative" }}>
              <div className="row" style={{ gap: 6 }}>
                <span style={{ color: "var(--ink-faint)", cursor: "grab", touchAction: "none" }}>
                  <GripIcon size={18} />
                </span>
                <div style={{ flex: 1 }}>
                  <TaskRow
                    task={t}
                    date={selected}
                    dragHandle
                    onToggle={() => dispatch({ type: "toggleTask", id: t.id, date: selected })}
                    onOpen={() => openTask(t)}
                  />
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      )}

      <div className="stack" style={{ marginTop: 16 }}>
        <button
          className="btn btn--gold btn--full"
          onClick={() => {
            setEditing(null);
            setSheetOpen(true);
          }}
        >
          <PlusIcon size={18} /> Add task for {relativeDay(selected).toLowerCase()}
        </button>
        {day.all.length > 0 && (
          <button
            className="btn btn--ghost btn--full"
            onClick={() =>
              downloadIcs(
                day.all.filter((t) => !isDoneOn(t, selected)),
                selected,
                `plan-${selected}.ics`
              )
            }
          >
            📅 Export day to calendar (.ics)
          </button>
        )}
      </div>

      <TaskSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        task={editing}
        defaultDate={selected}
      />
    </div>
  );
}

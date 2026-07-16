import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store/store";
import { nextTask, useDayTasks } from "../store/selectors";
import {
  fmtDuration, fmtTime, greeting, isDoneOn, prettyDate, dayName, streakFrom, todayKey
} from "../lib/dates";
import { levelInfo } from "../lib/magic";
import type { Task } from "../lib/types";
import { TaskRow } from "../components/TaskRow";
import { TaskSheet } from "../components/TaskSheet";
import { ProgressRing } from "../components/ProgressRing";
import { PlusIcon } from "../components/Icons";

export function TodayPage() {
  const { state, dispatch } = useStore();
  const today = todayKey();
  const day = useDayTasks(today);
  const [editing, setEditing] = useState<Task | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  const next = useMemo(() => nextTask(day, today, new Date()), [day, today]);
  const priorities = useMemo(
    () =>
      day.all
        .filter((t) => !isDoneOn(t, today))
        .sort((a, b) => b.priority - a.priority)
        .slice(0, 3),
    [day, today]
  );
  const streak = streakFrom(state.progress.activityDates);
  const lvl = levelInfo(state.progress.xp);
  const pct = day.total === 0 ? 0 : day.done / day.total;
  const allDone = day.total > 0 && day.done === day.total;

  const openTask = (t: Task) => {
    setEditing(t);
    setSheetOpen(true);
  };

  return (
    <div className="page">
      <header className="row row--between">
        <div>
          <h1 className="page-title">{greeting()}</h1>
          <p className="page-sub">
            {dayName(today)}, {prettyDate(today)} · Lv {lvl.level} {lvl.title}
          </p>
        </div>
        <div style={{ textAlign: "center" }} aria-label={`${streak} day streak`}>
          <div style={{ fontSize: 26 }}>{streak > 0 ? "🔥" : "🕯️"}</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: "var(--ember)" }}>
            {streak} day{streak === 1 ? "" : "s"}
          </div>
        </div>
      </header>

      {/* Next Task widget */}
      <div className="section-label">Next Task</div>
      {next ? (
        <motion.div
          className="card card--parchment"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="row row--between">
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 23, fontWeight: 700 }}>
                {next.title}
              </div>
              <div className="muted" style={{ fontSize: 14, marginTop: 2 }}>
                {next.time ? `${fmtTime(next.time)} · ` : ""}
                {fmtDuration(next.durationMin)}
                {next.notes ? ` — ${next.notes}` : ""}
              </div>
            </div>
          </div>
          <div className="row" style={{ marginTop: 14 }}>
            <button
              className="btn btn--gold"
              style={{ flex: 1 }}
              onClick={() => dispatch({ type: "toggleTask", id: next.id, date: today })}
            >
              ✓ Done
            </button>
            <button className="btn btn--ghost" style={{ color: "#7a7060", borderColor: "#d9c496" }} onClick={() => openTask(next)}>
              Edit
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="card card--glow empty">
          <div className="empty-icon">{allDone ? "🌟" : "🦉"}</div>
          <p>
            {allDone
              ? "Everything is done. The castle is quiet. Rest, wizard."
              : "Nothing planned yet. Add one small thing to begin."}
          </p>
        </div>
      )}

      {/* Today's Priorities + progress */}
      <div className="section-label">Today's Priorities</div>
      <div className="card">
        <div className="row" style={{ alignItems: "center" }}>
          <ProgressRing value={pct} size={92} stroke={7}>
            <b style={{ fontFamily: "var(--font-display)", fontSize: 22 }}>
              {day.done}/{day.total}
            </b>
            <span style={{ fontSize: 10, color: "var(--ink-faint)", letterSpacing: "0.1em" }}>DONE</span>
          </ProgressRing>
          <div className="stack" style={{ flex: 1, gap: 8 }}>
            {priorities.length === 0 ? (
              <p className="muted" style={{ fontSize: 14 }}>
                {day.total > 0 ? "All priorities cleared ✨" : "Your top 3 will appear here."}
              </p>
            ) : (
              priorities.map((t) => (
                <button
                  key={t.id}
                  className="row"
                  style={{ textAlign: "left", gap: 8, minHeight: 32 }}
                  onClick={() => openTask(t)}
                >
                  <span
                    style={{
                      width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
                      background: `var(--p${t.priority})`
                    }}
                  />
                  <span style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {t.title}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="section-label">Today's Scroll</div>
      {day.all.length === 0 ? (
        <div className="empty">
          <p>An unwritten page. That's not a failure — it's freedom.</p>
        </div>
      ) : (
        <div className="stack">
          {day.all.map((t) => (
            <TaskRow
              key={t.id}
              task={t}
              date={today}
              onToggle={() => dispatch({ type: "toggleTask", id: t.id, date: today })}
              onOpen={() => openTask(t)}
            />
          ))}
        </div>
      )}

      <button
        className="btn btn--ghost btn--full"
        style={{ marginTop: 14 }}
        onClick={() => {
          setEditing(null);
          setSheetOpen(true);
        }}
      >
        <PlusIcon size={18} /> Add a task for today
      </button>

      <TaskSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        task={editing}
        defaultDate={today}
      />
    </div>
  );
}

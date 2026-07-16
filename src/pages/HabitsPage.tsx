import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store/store";
import { addDays, dayShort, isToday, streakFrom, todayKey } from "../lib/dates";
import { Sheet } from "../components/Sheet";
import { PlusIcon, TrashIcon } from "../components/Icons";

const ICONS = ["🌿", "💧", "📖", "🏃", "🧘", "😴", "🍎", "☀️", "🪥", "💊", "✍️", "🎻"];

export function HabitsPage() {
  const { state, dispatch } = useStore();
  const today = todayKey();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🌿");
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const last7 = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    dispatch({ type: "addHabit", name: trimmed, icon });
    setName("");
    setIcon("🌿");
    setAdding(false);
  };

  return (
    <div className="page">
      <header className="row row--between">
        <div>
          <h1 className="page-title">Daily Rituals</h1>
          <p className="page-sub">Small spells, cast daily, become power.</p>
        </div>
        <button className="icon-btn" style={{ color: "var(--gold)" }} aria-label="New ritual" onClick={() => setAdding(true)}>
          <PlusIcon />
        </button>
      </header>

      {state.habits.length === 0 ? (
        <div className="card card--glow empty" style={{ marginTop: 20 }}>
          <div className="empty-icon">🌙</div>
          <p>
            No rituals yet. Pick one tiny daily practice — drinking water counts.
            Consistency is the real magic.
          </p>
          <button className="btn btn--gold" style={{ marginTop: 16 }} onClick={() => setAdding(true)}>
            Create a ritual
          </button>
        </div>
      ) : (
        <div className="stack" style={{ marginTop: 16 }}>
          <AnimatePresence initial={false}>
            {state.habits.map((h) => {
              const streak = streakFrom(h.dates);
              return (
                <motion.div
                  key={h.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="card"
                >
                  <div className="row row--between" style={{ marginBottom: 12 }}>
                    <div className="row" style={{ gap: 10 }}>
                      <span style={{ fontSize: 24 }}>{h.icon}</span>
                      <div>
                        <div style={{ fontWeight: 800 }}>{h.name}</div>
                        <div className="muted" style={{ fontSize: 12 }}>
                          {streak > 0 ? `🔥 ${streak}-day streak` : "Begin today"}
                        </div>
                      </div>
                    </div>
                    <button
                      className="icon-btn"
                      aria-label={`Delete ${h.name}`}
                      onClick={() => {
                        if (confirmDelete === h.id) {
                          dispatch({ type: "deleteHabit", id: h.id });
                          setConfirmDelete(null);
                        } else setConfirmDelete(h.id);
                      }}
                      style={confirmDelete === h.id ? { color: "var(--crimson)" } : undefined}
                    >
                      {confirmDelete === h.id ? "Sure?" : <TrashIcon size={18} />}
                    </button>
                  </div>
                  <div className="habit-grid">
                    {last7.map((key) => {
                      const done = h.dates.includes(key);
                      const editable = isToday(key);
                      return (
                        <button
                          key={key}
                          className={`habit-day${done ? " habit-day--done" : ""}`}
                          disabled={!editable}
                          aria-label={`${h.name} on ${key}: ${done ? "done" : "not done"}`}
                          onClick={() => editable && dispatch({ type: "toggleHabit", id: h.id, date: key })}
                          style={editable ? { borderColor: "var(--line-strong)", minHeight: 44 } : undefined}
                        >
                          {done ? "✦" : dayShort(key)[0]}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <Sheet open={adding} onClose={() => setAdding(false)} label="New ritual">
        <h2>New Ritual</h2>
        <div className="field">
          <label htmlFor="habit-name">Name it</label>
          <input
            id="habit-name"
            className="input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && save()}
            placeholder="e.g. Morning potion (water)"
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label>Sigil</label>
          <div className="chips">
            {ICONS.map((i) => (
              <button
                key={i}
                className="chip"
                style={{ fontSize: 19, minWidth: 48 }}
                aria-pressed={icon === i}
                onClick={() => setIcon(i)}
              >
                {i}
              </button>
            ))}
          </div>
        </div>
        <button className="btn btn--gold btn--full" onClick={save} disabled={!name.trim()}>
          Begin the ritual ✨
        </button>
      </Sheet>
    </div>
  );
}

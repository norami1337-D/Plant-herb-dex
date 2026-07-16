import { useState } from "react";
import { useStore } from "../store/store";
import { requestNotifications } from "../store/reminders";
import { streakFrom } from "../lib/dates";
import { ACHIEVEMENTS, UNLOCKS, levelInfo } from "../lib/magic";

export function GrimoirePage() {
  const { state, dispatch } = useStore();
  const lvl = levelInfo(state.progress.xp);
  const streak = streakFrom(state.progress.activityDates);
  const unlockedCount = Object.keys(state.progress.achievements).length;
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleReminders = async () => {
    if (state.settings.remindersOn) {
      dispatch({ type: "setSettings", patch: { remindersOn: false } });
      return;
    }
    await requestNotifications();
    // In-app nudges work even without OS notification permission
    dispatch({ type: "setSettings", patch: { remindersOn: true } });
  };

  return (
    <div className="page">
      <header>
        <h1 className="page-title">The Grimoire</h1>
        <p className="page-sub">Your deeds, written in starlight.</p>
      </header>

      {/* Level card */}
      <div className="card card--glow" style={{ marginTop: 16 }}>
        <div className="row row--between">
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--gold)" }}>
              {lvl.title}
            </div>
            <div className="muted" style={{ fontSize: 13 }}>
              Level {lvl.level} · {state.progress.xp} XP total
            </div>
          </div>
          <div style={{ fontSize: 34 }} aria-hidden>🧙</div>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="xp-bar">
            <div className="xp-fill" style={{ width: `${lvl.pct * 100}%` }} />
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 6, textAlign: "right" }}>
            {lvl.intoLevel} / {lvl.needed} XP to level {lvl.level + 1}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="row" style={{ marginTop: 12 }}>
        {[
          { v: state.progress.tasksCompleted, l: "tasks done", c: "var(--gold)" },
          { v: streak, l: "day streak", c: "var(--ember)" },
          { v: unlockedCount, l: "achievements", c: "var(--violet)" }
        ].map((s) => (
          <div key={s.l} className="card" style={{ flex: 1, textAlign: "center", padding: 12 }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: s.c }}>{s.v}</div>
            <div className="muted" style={{ fontSize: 11 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Collection */}
      <div className="section-label">Enchanted Collection</div>
      <div className="stack">
        {UNLOCKS.map((u) => {
          const unlocked = lvl.level >= u.level;
          return (
            <div key={u.name} className={`card unlock-row${unlocked ? "" : " unlock-row--locked"}`} style={{ padding: 12 }}>
              <div className="unlock-icon">{unlocked ? u.icon : "🔒"}</div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  {u.name}
                  <span className="pill pill--recur" style={{ marginLeft: 8 }}>
                    {unlocked ? u.kind : `Lv ${u.level}`}
                  </span>
                </div>
                <div className="muted" style={{ fontSize: 13 }}>
                  {unlocked ? u.desc : "Keep going to reveal this."}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievements */}
      <div className="section-label">Achievements</div>
      <div className="stack">
        {ACHIEVEMENTS.map((a) => {
          const at = state.progress.achievements[a.id];
          return (
            <div key={a.id} className={`card unlock-row${at ? "" : " unlock-row--locked"}`} style={{ padding: 12 }}>
              <div className="unlock-icon">{at ? a.icon : "✧"}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15 }}>{a.name}</div>
                <div className="muted" style={{ fontSize: 13 }}>{a.desc}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Settings */}
      <div className="section-label">Enchantments</div>
      <div className="card stack">
        <button className="row row--between" style={{ minHeight: 48, textAlign: "left" }} onClick={toggleReminders}>
          <div>
            <div style={{ fontWeight: 800 }}>Gentle reminders</div>
            <div className="muted" style={{ fontSize: 13 }}>
              Soft nudges for timed tasks — never shame, only candlelight.
            </div>
          </div>
          <span
            className="chip"
            aria-hidden
            style={{
              minHeight: 32,
              background: state.settings.remindersOn ? "rgba(127,214,164,0.16)" : undefined,
              borderColor: state.settings.remindersOn ? "var(--potion)" : undefined,
              color: state.settings.remindersOn ? "var(--potion)" : undefined
            }}
          >
            {state.settings.remindersOn ? "On" : "Off"}
          </span>
        </button>
        <div className="divider" style={{ margin: "2px 0" }} />
        <div>
          <div style={{ fontWeight: 800 }}>Rest length</div>
          <div className="chips" style={{ marginTop: 8 }}>
            {[3, 5, 10, 15].map((m) => (
              <button
                key={m}
                className="chip"
                aria-pressed={state.settings.breakMin === m}
                onClick={() => dispatch({ type: "setSettings", patch: { breakMin: m } })}
              >
                {m} min
              </button>
            ))}
          </div>
        </div>
        <div className="divider" style={{ margin: "2px 0" }} />
        <button
          className="btn btn--ghost btn--danger btn--full"
          onClick={() => {
            if (!confirmReset) {
              setConfirmReset(true);
              return;
            }
            dispatch({ type: "resetAll" });
            setConfirmReset(false);
          }}
        >
          {confirmReset ? "This erases everything — tap again to confirm" : "Reset all data"}
        </button>
      </div>

      <p className="muted" style={{ fontSize: 12, textAlign: "center", marginTop: 22 }}>
        Everything lives on this device only. Your grimoire is yours alone. 🕯️
      </p>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store/store";
import { todayKey } from "../lib/dates";
import { ProgressRing } from "../components/ProgressRing";

type Phase = "idle" | "focus" | "break";

export function FocusPage() {
  const { state, dispatch } = useStore();
  const { focusMin, breakMin } = state.settings;
  const [phase, setPhase] = useState<Phase>("idle");
  const [secondsLeft, setSecondsLeft] = useState(focusMin * 60);
  const [running, setRunning] = useState(false);
  const endRef = useRef<number>(0);

  const total = (phase === "break" ? breakMin : focusMin) * 60;

  useEffect(() => {
    if (phase === "idle") setSecondsLeft(focusMin * 60);
  }, [focusMin, phase]);

  useEffect(() => {
    if (!running) return;
    endRef.current = Date.now() + secondsLeft * 1000;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        window.clearInterval(id);
        setRunning(false);
        if (phase === "focus") {
          dispatch({ type: "focusDone", minutes: focusMin });
          setPhase("break");
          setSecondsLeft(breakMin * 60);
        } else {
          setPhase("idle");
          setSecondsLeft(focusMin * 60);
        }
      }
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, phase]);

  const start = () => {
    if (phase === "idle") {
      setPhase("focus");
      setSecondsLeft(focusMin * 60);
    }
    setRunning(true);
  };

  const reset = () => {
    setRunning(false);
    setPhase("idle");
    setSecondsLeft(focusMin * 60);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const progress = phase === "idle" ? 0 : 1 - secondsLeft / total;
  const todaySessions = state.progress.focusByDate[todayKey()] ?? 0;

  const setLength = (min: number) => {
    if (running) return;
    dispatch({ type: "setSettings", patch: { focusMin: min } });
    if (phase !== "break") {
      setPhase("idle");
      setSecondsLeft(min * 60);
    }
  };

  return (
    <div className="page">
      <header>
        <h1 className="page-title">Focus Brew</h1>
        <p className="page-sub">
          {phase === "break"
            ? "The potion rests. So should you."
            : phase === "focus"
              ? "The cauldron is brewing — stay with it."
              : "One task. One brew. Nothing else exists."}
        </p>
      </header>

      <div className="cauldron-wrap">
        <div style={{ position: "relative", margin: "18px 0 6px" }}>
          <ProgressRing
            value={progress}
            size={240}
            stroke={10}
            color={phase === "break" ? "var(--potion)" : "var(--gold)"}
          >
            <div className="timer-digits">
              {mm}:{ss}
            </div>
            <div
              style={{
                fontSize: 12, letterSpacing: "0.24em", fontWeight: 800,
                color: phase === "break" ? "var(--potion)" : "var(--gold)",
                marginTop: 6, textTransform: "uppercase"
              }}
            >
              {phase === "break" ? "Resting" : phase === "focus" ? "Brewing" : "Ready"}
            </div>
            <motion.div
              style={{ fontSize: 30, marginTop: 4 }}
              animate={
                running
                  ? { y: [0, -5, 0], rotate: [0, -4, 4, 0] }
                  : { y: 0, rotate: 0 }
              }
              transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
              aria-hidden
            >
              {phase === "break" ? "🍵" : "⚗️"}
            </motion.div>
          </ProgressRing>
        </div>

        <div className="row" style={{ marginTop: 18, width: "100%", maxWidth: 320 }}>
          {running ? (
            <button className="btn btn--full" onClick={() => setRunning(false)}>
              ⏸ Pause
            </button>
          ) : (
            <button className="btn btn--gold btn--full" onClick={start}>
              {phase === "idle" ? "🕯️ Begin brewing" : "▶ Resume"}
            </button>
          )}
          {phase !== "idle" && (
            <button className="btn btn--ghost" onClick={reset}>
              Reset
            </button>
          )}
        </div>

        {phase === "idle" && (
          <div className="chips" style={{ marginTop: 18, justifyContent: "center" }} role="group" aria-label="Focus length">
            {[15, 25, 45, 60].map((m) => (
              <button key={m} className="chip" aria-pressed={focusMin === m} onClick={() => setLength(m)}>
                {m} min
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="section-label">Today's Brews</div>
      <div className="card row" style={{ justifyContent: "space-around", textAlign: "center" }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 30, color: "var(--gold)" }}>
            {todaySessions}
          </div>
          <div className="muted" style={{ fontSize: 12 }}>sessions today</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 30, color: "var(--potion)" }}>
            {state.progress.focusSessions}
          </div>
          <div className="muted" style={{ fontSize: 12 }}>all time</div>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 30, color: "var(--violet)" }}>
            {Math.round(state.progress.focusMinutes / 60 * 10) / 10}h
          </div>
          <div className="muted" style={{ fontSize: 12 }}>deep focus</div>
        </div>
      </div>

      <p className="muted" style={{ fontSize: 13, textAlign: "center", marginTop: 18, padding: "0 20px" }}>
        Each finished brew earns 15 XP. Getting distracted doesn't undo anything —
        just return to the cauldron. 🜛
      </p>
    </div>
  );
}

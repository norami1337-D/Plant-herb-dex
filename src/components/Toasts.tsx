import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store/store";

/** Celebration + reminder toasts. Auto-dismiss concurrently, tap to dismiss early. */
export function Toasts() {
  const { celebrations, dismissCelebration } = useStore();
  const timers = useRef<Map<number, number>>(new Map());

  useEffect(() => {
    for (const c of celebrations) {
      if (timers.current.has(c.id)) continue;
      const ttl = c.kind === "levelup" || c.kind === "achievement" ? 4600 : 2400;
      timers.current.set(
        c.id,
        window.setTimeout(() => {
          timers.current.delete(c.id);
          dismissCelebration(c.id);
        }, ttl)
      );
    }
  }, [celebrations, dismissCelebration]);

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <div className="toasts" role="status" aria-live="polite">
      <AnimatePresence>
        {celebrations.map((c) => (
          <motion.button
            key={c.id}
            className={`toast${c.kind === "levelup" ? " toast--levelup" : ""}`}
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 320 }}
            onClick={() => dismissCelebration(c.id)}
          >
            <span className="toast-icon">{c.icon ?? "✨"}</span>
            <span style={{ textAlign: "left" }}>
              <span className="toast-text">{c.text}</span>
              {c.sub && <div className="toast-sub">{c.sub}</div>}
            </span>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}

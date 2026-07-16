import { useState } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { StoreProvider } from "./store/store";
import { useReminders } from "./store/reminders";
import { CandleField } from "./components/CandleField";
import { Dock } from "./components/Dock";
import { Toasts } from "./components/Toasts";
import { BrainDumpSheet } from "./components/BrainDumpSheet";
import { WandIcon } from "./components/Icons";
import { TodayPage } from "./pages/TodayPage";
import { PlanPage } from "./pages/PlanPage";
import { FocusPage } from "./pages/FocusPage";
import { HabitsPage } from "./pages/HabitsPage";
import { GrimoirePage } from "./pages/GrimoirePage";

function Shell() {
  const [dumpOpen, setDumpOpen] = useState(false);
  const [nudge, setNudge] = useState<string | null>(null);
  useReminders((text) => {
    setNudge(text);
    window.setTimeout(() => setNudge(null), 8000);
  });

  return (
    <>
      <CandleField />
      <Toasts />
      {nudge && (
        <div className="toasts" style={{ top: "auto", bottom: "calc(var(--safe-bottom) + 170px)" }}>
          <button className="toast" onClick={() => setNudge(null)}>
            <span className="toast-icon">🕯️</span>
            <span className="toast-text" style={{ textAlign: "left" }}>{nudge}</span>
          </button>
        </div>
      )}
      <Routes>
        <Route path="/" element={<TodayPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/focus" element={<FocusPage />} />
        <Route path="/habits" element={<HabitsPage />} />
        <Route path="/grimoire" element={<GrimoirePage />} />
        <Route path="*" element={<TodayPage />} />
      </Routes>
      <button className="fab" aria-label="Brain dump — capture a thought" onClick={() => setDumpOpen(true)}>
        <WandIcon size={26} />
      </button>
      <BrainDumpSheet open={dumpOpen} onClose={() => setDumpOpen(false)} />
      <Dock />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </StoreProvider>
  );
}

import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ParticleField } from "./components/ParticleField";
import { BottomNav } from "./components/BottomNav";
import { HomePage } from "./pages/HomePage";
import { DetailPage } from "./pages/DetailPage";
import { FavoritesPage } from "./pages/FavoritesPage";

const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.28, ease: [0.3, 0.9, 0.4, 1] as const }
};

export default function App() {
  const location = useLocation();
  const isDetail = location.pathname.startsWith("/herb/");

  return (
    <div className="app-shell">
      <ParticleField />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={location.pathname} {...pageTransition}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/herb/:id" element={<DetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      {!isDetail && <BottomNav />}
    </div>
  );
}

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { HERBS } from "../data/herbs";
import { HerbCard } from "../components/HerbCard";
import { useDiscovered, useFavorites } from "../hooks/collection";

export function FavoritesPage() {
  const { favorites } = useFavorites();
  const { discovered } = useDiscovered();
  const navigate = useNavigate();

  const favoriteHerbs = HERBS.filter((h) => favorites.has(h.id));

  return (
    <div className="page">
      <header className="dex-header">
        <div className="dex-header__kicker">Your Collection</div>
        <h1 className="dex-header__title">Favorites</h1>
        <p className="dex-header__sub">
          Herbs pressed between the pages of your own herbal
        </p>
        <div className="gold-rule">
          <span className="gold-rule__glyph">❦</span>
        </div>
      </header>

      {favoriteHerbs.length > 0 ? (
        <div className="herb-grid">
          {favoriteHerbs.map((herb, i) => (
            <HerbCard
              key={herb.id}
              herb={herb}
              index={i}
              discovered={discovered.has(herb.id)}
              favorite
            />
          ))}
        </div>
      ) : (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-state__glyph">❦</div>
          <div className="empty-state__title">No favorites yet</div>
          <p className="empty-state__hint">
            Open any herb and touch the seal to press it here.
          </p>
          <p className="empty-state__hint">
            <button
              type="button"
              onClick={() => navigate("/")}
              style={{ color: "var(--gold)", marginTop: 8 }}
            >
              Browse the Herbal Dex →
            </button>
          </p>
        </motion.div>
      )}

      <div className="page-pad-bottom" />
    </div>
  );
}

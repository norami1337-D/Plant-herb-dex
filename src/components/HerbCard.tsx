import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import type { Herb } from "../data/types";
import { PLANETS } from "../data/planets";
import { formatDexNumber } from "../data/herbs";
import { HerbArt } from "../art/HerbArt";

interface HerbCardProps {
  herb: Herb;
  discovered: boolean;
  favorite: boolean;
  index?: number;
}

export function HerbCard({ herb, discovered, favorite, index = 0 }: HerbCardProps) {
  const navigate = useNavigate();
  const theme = PLANETS[herb.planet];

  return (
    <motion.button
      type="button"
      className={`herb-card${discovered ? "" : " herb-card--hidden"}`}
      style={
        {
          "--card-gradient": theme.gradient,
          "--card-glow": theme.glow,
          "--card-accent": theme.accent,
          "--card-accent-faint": `${theme.accent}44`
        } as React.CSSProperties
      }
      initial={{ opacity: 0, y: 26, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: Math.min(index * 0.045, 0.5),
        duration: 0.45,
        ease: [0.22, 1.2, 0.36, 1]
      }}
      whileTap={{ scale: 0.96 }}
      onClick={() => navigate(`/herb/${herb.id}`)}
      aria-label={`Open entry for ${herb.commonName}`}
    >
      <span className="herb-card__number">{formatDexNumber(herb.dexNumber)}</span>
      {favorite && (
        <span className="herb-card__fav" aria-label="Favorited">
          ❦
        </span>
      )}
      <span className="herb-card__halo">
        <HerbArt herbId={herb.id} planet={herb.planet} className="herb-card__art" />
        {!discovered && <span className="herb-card__mystery">?</span>}
        {herb.poisonous && discovered && (
          <span className="herb-card__poison" title="Poisonous">
            ☠
          </span>
        )}
        <span className="herb-card__planet" title={theme.name}>
          {theme.glyph}
        </span>
      </span>
      <span className="herb-card__body">
        <span className="herb-card__name">
          {discovered ? herb.commonName : "???"}
        </span>
        <span className="herb-card__latin">
          {discovered ? herb.latinName : "Undiscovered herb"}
        </span>
      </span>
    </motion.button>
  );
}

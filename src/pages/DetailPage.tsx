import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { getHerb, formatDexNumber } from "../data/herbs";
import { PLANETS } from "../data/planets";
import { HerbArt } from "../art/HerbArt";
import { useDiscovered, useFavorites } from "../hooks/collection";

const sectionAnim = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, ease: [0.22, 1.2, 0.36, 1] as const }
};

interface SectionProps {
  icon: string;
  title: string;
  variant?: "warning" | "danger";
  children: React.ReactNode;
}

function Section({ icon, title, variant, children }: SectionProps) {
  return (
    <motion.section
      className={`section${variant ? ` section--${variant}` : ""}`}
      {...sectionAnim}
    >
      <div className="section__head">
        <span className="section__icon" aria-hidden="true">
          {icon}
        </span>
        <h2 className="section__title">{title}</h2>
      </div>
      <div className="section__body">{children}</div>
    </motion.section>
  );
}

export function DetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const herb = id ? getHerb(id) : undefined;
  const { favorites, toggleFavorite } = useFavorites();
  const { markDiscovered } = useDiscovered();

  useEffect(() => {
    if (herb) markDiscovered(herb.id);
    window.scrollTo(0, 0);
  }, [herb, markDiscovered]);

  if (!herb) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-state__glyph">❧</div>
          <div className="empty-state__title">No such herb in the Herbal</div>
          <p className="empty-state__hint">
            <button type="button" onClick={() => navigate("/")}>
              ← Return to the Dex
            </button>
          </p>
        </div>
      </div>
    );
  }

  const theme = PLANETS[herb.planet];
  const isFavorite = favorites.has(herb.id);
  const relatedHerbs = herb.relatedHerbs
    .map((relId) => getHerb(relId))
    .filter((h): h is NonNullable<typeof h> => Boolean(h));

  return (
    <div
      className="page detail"
      style={
        {
          "--herb-accent": theme.accent,
          "--herb-accent-soft": theme.accentSoft,
          "--herb-accent-faint": `${theme.accent}3d`,
          "--herb-deep": theme.deep,
          "--herb-glow": theme.glow
        } as React.CSSProperties
      }
    >
      <div className="detail__topbar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          ←
        </button>
        <button
          type="button"
          className={`icon-btn icon-btn--fav${isFavorite ? " is-fav" : ""}`}
          onClick={() => toggleFavorite(herb.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "❦" : "❧"}
        </button>
      </div>

      <div className="detail__hero">
        <div className="detail__hero-halo" />
        <div className="detail__hero-ring" />
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1.2, 0.36, 1] }}
        >
          <HerbArt
            herbId={herb.id}
            planet={herb.planet}
            label={herb.latinName}
            className="detail__art"
          />
        </motion.div>

        <motion.div
          className="detail__nameplate"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1.2, 0.36, 1] }}
        >
          <div className="detail__number">{formatDexNumber(herb.dexNumber)}</div>
          <h1 className="detail__name">{herb.commonName}</h1>
          <div className="detail__latin">{herb.latinName}</div>
          <div className="planet-emblem">
            <span className="planet-emblem__glyph">{theme.glyph}</span>
            <span className="planet-emblem__name">{theme.name}</span>
            <span className="planet-emblem__epithet">— {theme.epithet}</span>
          </div>
          <div className="tag-row">
            {herb.properties.map((prop) => (
              <span key={prop} className="tag">
                {prop}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {herb.poisonous && (
        <motion.div
          className="poison-banner"
          role="alert"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span aria-hidden="true">☠</span>
          Poisonous plant — recorded for history and study, never for use.
        </motion.div>
      )}

      <Section icon="✒" title="Description">
        <p>{herb.description}</p>
      </Section>

      <Section icon="⚕" title="Traditional Uses">
        <ul>
          {herb.uses.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>
      </Section>

      <Section icon="⚗" title="Remedies & Preparations">
        {herb.remedies.map((remedy) => (
          <div key={remedy} className="remedy">
            {remedy}
          </div>
        ))}
      </Section>

      <Section icon="✧" title="Historical Notes">
        <p>{herb.history}</p>
      </Section>

      <Section
        icon="⚠"
        title="Warnings & Cautions"
        variant={herb.poisonous ? "danger" : "warning"}
      >
        <ul>
          {herb.warnings.map((warning) => (
            <li key={warning}>{warning}</li>
          ))}
        </ul>
      </Section>

      {relatedHerbs.length > 0 && (
        <Section icon="❀" title="Related Herbs">
          <div className="related-row">
            {relatedHerbs.map((rel) => (
              <button
                key={rel.id}
                type="button"
                className="related-card"
                onClick={() => navigate(`/herb/${rel.id}`)}
              >
                <HerbArt
                  herbId={rel.id}
                  planet={rel.planet}
                  className="related-card__art"
                />
                <div className="related-card__name">{rel.commonName}</div>
              </button>
            ))}
          </div>
        </Section>
      )}

      <p className="herbal-note">
        A modern retelling of the classic materia medica of seventeenth-century
        herbalism. Historical lore for study and delight — not a substitute for
        modern medical advice.
      </p>

      <div className="page-pad-bottom" />
    </div>
  );
}

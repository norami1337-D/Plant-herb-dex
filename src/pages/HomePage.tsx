import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Herb, Planet } from "../data/types";
import { HERBS } from "../data/herbs";
import { PLANETS, PLANET_ORDER } from "../data/planets";
import { HerbCard } from "../components/HerbCard";
import { useDiscovered, useFavorites } from "../hooks/collection";

function matchesQuery(herb: Herb, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (herb.commonName.toLowerCase().includes(q)) return true;
  if (herb.latinName.toLowerCase().includes(q)) return true;
  if (herb.ailments.some((a) => a.toLowerCase().includes(q))) return true;
  if (herb.properties.some((p) => p.toLowerCase().includes(q))) return true;
  if (PLANETS[herb.planet].name.toLowerCase().includes(q)) return true;
  return false;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function HomePage() {
  const [query, setQuery] = useState("");
  const [planet, setPlanet] = useState<Planet | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const { discovered } = useDiscovered();
  const { favorites } = useFavorites();

  const availableLetters = useMemo(
    () => new Set(HERBS.map((h) => h.commonName[0].toUpperCase())),
    []
  );

  const results = useMemo(() => {
    return HERBS.filter((herb) => {
      if (planet && herb.planet !== planet) return false;
      if (letter && herb.commonName[0].toUpperCase() !== letter) return false;
      return matchesQuery(herb, query);
    });
  }, [query, planet, letter]);

  const discoveredCount = HERBS.filter((h) => discovered.has(h.id)).length;

  return (
    <div className="page">
      <header className="dex-header">
        <div className="dex-header__kicker">The Illustrated Materia Medica</div>
        <h1 className="dex-header__title">Herbal Dex</h1>
        <p className="dex-header__sub">
          A living encyclopedia of physick &amp; garden lore
        </p>
        <div className="gold-rule">
          <span className="gold-rule__glyph">❧</span>
        </div>
      </header>

      <section className="collection-meter" aria-label="Collection progress">
        <div className="collection-meter__row">
          <span>Herbs Discovered</span>
          <span className="collection-meter__count">
            {discoveredCount} / {HERBS.length}
          </span>
        </div>
        <div className="collection-meter__track">
          <div
            className="collection-meter__fill"
            style={{ width: `${(discoveredCount / HERBS.length) * 100}%` }}
          />
        </div>
      </section>

      <div className="search-block">
        <div className="search-bar">
          <span className="search-bar__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11L15 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search herb, ailment, or property…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search herbs"
          />
          {query && (
            <button
              type="button"
              className="search-bar__clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="filter-row" role="group" aria-label="Filter by ruling planet">
        <button
          type="button"
          className={`chip${planet === null ? " chip--active" : ""}`}
          style={
            planet === null
              ? { background: "linear-gradient(120deg, #d9b96a, #f0dba0)" }
              : undefined
          }
          onClick={() => setPlanet(null)}
        >
          ✦ All
        </button>
        {PLANET_ORDER.map((p) => {
          const theme = PLANETS[p];
          const active = planet === p;
          return (
            <button
              key={p}
              type="button"
              className={`chip${active ? " chip--active" : ""}`}
              style={
                active
                  ? { background: theme.gradient, boxShadow: `0 0 14px ${theme.glow}` }
                  : { color: theme.accent, borderColor: `${theme.accent}33` }
              }
              onClick={() => setPlanet(active ? null : p)}
            >
              <span className="chip__glyph">{theme.glyph}</span>
              {theme.name}
            </button>
          );
        })}
      </div>

      <div className="alpha-rail" role="group" aria-label="Browse alphabetically">
        {ALPHABET.map((l) => {
          const enabled = availableLetters.has(l);
          const active = letter === l;
          return (
            <button
              key={l}
              type="button"
              className={`alpha-rail__letter${active ? " alpha-rail__letter--on" : ""}`}
              disabled={!enabled}
              onClick={() => setLetter(active ? null : l)}
            >
              {l}
            </button>
          );
        })}
      </div>

      <div className="results-count" aria-live="polite">
        {results.length} {results.length === 1 ? "entry" : "entries"}
      </div>

      {results.length > 0 ? (
        <div className="herb-grid">
          {results.map((herb, i) => (
            <HerbCard
              key={herb.id}
              herb={herb}
              index={i}
              discovered={discovered.has(herb.id)}
              favorite={favorites.has(herb.id)}
            />
          ))}
        </div>
      ) : (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="empty-state__glyph">❧</div>
          <div className="empty-state__title">No herbs found</div>
          <p className="empty-state__hint">
            Try another name, an ailment like “headache”,
            <br />
            or a property like “calming”.
          </p>
        </motion.div>
      )}

      <div className="page-pad-bottom" />
    </div>
  );
}

import { memo } from "react";
import type { Planet } from "../data/types";
import { PLANETS } from "../data/planets";
import { Sparkle } from "./shapes";
import { PLANTS_A } from "./plants-a";
import { PLANTS_B } from "./plants-b";
import { PLANTS_C } from "./plants-c";
import { PLANTS_D } from "./plants-d";

const REGISTRY: Record<string, () => JSX.Element> = {
  ...PLANTS_A,
  ...PLANTS_B,
  ...PLANTS_C,
  ...PLANTS_D
};

interface HerbArtProps {
  herbId: string;
  planet: Planet;
  /** Draw the cream specimen plate behind the plant. */
  withHalo?: boolean;
  /** Optional folio inscription (e.g. the Latin name) written on the plate. */
  label?: string;
  className?: string;
}

/**
 * Renders a herb's illustration as a botanical folio plate: the plant,
 * ink-outlined and softly cel-shaded, on a cream parchment disc with
 * sepia plate rings, a drop shadow, and sparkle accents.
 */
function HerbArtInner({
  herbId,
  planet,
  withHalo = true,
  label,
  className
}: HerbArtProps) {
  const Plant = REGISTRY[herbId];
  const theme = PLANETS[planet];
  const plateId = `plate-${herbId}`;
  const tintId = `tint-${herbId}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`Illustration of ${herbId.replace(/-/g, " ")}`}
    >
      <defs>
        <radialGradient id={plateId} cx="50%" cy="44%" r="62%">
          <stop offset="0%" stopColor="#faf3e0" />
          <stop offset="62%" stopColor="#f2e6c9" />
          <stop offset="100%" stopColor="#e4d2a6" />
        </radialGradient>
        {/* Vintage watercolor tint: desaturate, then warm slightly. */}
        <filter id={tintId} x="-10%" y="-10%" width="120%" height="120%">
          <feColorMatrix type="saturate" values="0.62" />
          <feColorMatrix
            type="matrix"
            values="1.05 0 0 0 0.015
                    0 1.00 0 0 0.010
                    0 0 0.90 0 0
                    0 0 0 1 0"
          />
        </filter>
      </defs>

      {withHalo && (
        <>
          {/* planet-accent outer ring keeps the type system readable */}
          <circle
            cx={100}
            cy={102}
            r={95}
            fill="none"
            stroke={theme.accent}
            strokeOpacity={0.5}
            strokeWidth={1.6}
          />
          {/* parchment plate */}
          <circle cx={100} cy={102} r={90} fill={`url(#${plateId})`} />
          {/* aged-paper blotches */}
          <ellipse cx={64} cy={70} rx={20} ry={12} fill="#cdb488" opacity={0.14} />
          <ellipse cx={142} cy={130} rx={16} ry={22} fill="#cdb488" opacity={0.12} />
          <ellipse cx={118} cy={52} rx={12} ry={8} fill="#cdb488" opacity={0.1} />
          {/* folio plate rings */}
          <circle
            cx={100}
            cy={102}
            r={90}
            fill="none"
            stroke="#8a6f4d"
            strokeOpacity={0.55}
            strokeWidth={1.4}
          />
          <circle
            cx={100}
            cy={102}
            r={85}
            fill="none"
            stroke="#8a6f4d"
            strokeOpacity={0.35}
            strokeWidth={0.7}
          />
          {/* soft shadow beneath the specimen */}
          <ellipse cx={102} cy={186} rx={44} ry={7} fill="#8a6f4d" opacity={0.18} />
        </>
      )}

      {Plant ? (
        <g filter={`url(#${tintId})`}>
          <Plant />
        </g>
      ) : (
        <text x={100} y={110} textAnchor="middle" fontSize={60} fill="#8a6f4d">
          ?
        </text>
      )}

      {label && (
        <text
          x={100}
          y={34}
          textAnchor="middle"
          fontFamily='"Cormorant Garamond", "Times New Roman", serif'
          fontStyle="italic"
          fontSize={13}
          fill="#6b5335"
          opacity={0.9}
        >
          {label}
        </text>
      )}

      {/* sparkle accents — soft blue-white with one gold, per the references */}
      <Sparkle cx={40} cy={58} r={5} fill="#dcebff" opacity={0.9} />
      <Sparkle cx={162} cy={82} r={3.6} fill="#dcebff" opacity={0.75} />
      <Sparkle cx={150} cy={40} r={2.6} fill="#e8d9a8" opacity={0.8} />
      <Sparkle cx={52} cy={140} r={2.2} fill="#dcebff" opacity={0.6} />
    </svg>
  );
}

export const HerbArt = memo(HerbArtInner);

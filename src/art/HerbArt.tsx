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
  /** Draw the tinted halo disc behind the plant (detail hero already has one in CSS). */
  withHalo?: boolean;
  className?: string;
}

/**
 * Renders a herb's illustration inside a 200×200 SVG, with an optional
 * planet-tinted halo disc and sparkle accents.
 */
function HerbArtInner({ herbId, planet, withHalo = true, className }: HerbArtProps) {
  const Plant = REGISTRY[herbId];
  const theme = PLANETS[planet];
  const haloId = `halo-${herbId}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`Illustration of ${herbId.replace(/-/g, " ")}`}
    >
      {withHalo && (
        <>
          <defs>
            <radialGradient id={haloId} cx="50%" cy="52%" r="50%">
              <stop offset="0%" stopColor={theme.accent} stopOpacity={0.34} />
              <stop offset="62%" stopColor={theme.accent} stopOpacity={0.12} />
              <stop offset="100%" stopColor={theme.accent} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={100} cy={104} r={92} fill={`url(#${haloId})`} />
          <circle
            cx={100}
            cy={104}
            r={80}
            fill="none"
            stroke={theme.accent}
            strokeOpacity={0.22}
            strokeWidth={1}
          />
        </>
      )}
      {Plant ? (
        <Plant />
      ) : (
        <text x={100} y={110} textAnchor="middle" fontSize={60} fill={theme.accent}>
          ?
        </text>
      )}
      <Sparkle cx={44} cy={52} r={5} fill={theme.accentSoft} opacity={0.85} />
      <Sparkle cx={160} cy={78} r={3.6} fill={theme.accentSoft} opacity={0.7} />
      <Sparkle cx={148} cy={38} r={2.6} fill={theme.accentSoft} opacity={0.55} />
    </svg>
  );
}

export const HerbArt = memo(HerbArtInner);

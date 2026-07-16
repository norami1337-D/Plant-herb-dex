import { memo, useMemo } from "react";

interface Candle {
  left: number;
  top: number;
  scale: number;
  delay: number;
  drift: number;
}

/** Floating candles + drifting sparks, fixed behind the app content. */
export const CandleField = memo(function CandleField() {
  const candles = useMemo<Candle[]>(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        left: [8, 84, 22, 68, 45, 92, 5][i],
        top: [6, 10, 22, 4, 14, 30, 38][i],
        scale: 0.5 + ((i * 37) % 50) / 100,
        delay: i * 1.4,
        drift: 6 + ((i * 13) % 8)
      })),
    []
  );

  const sparks = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: (i * 41) % 100,
        top: (i * 29) % 100,
        delay: (i * 0.9) % 6,
        size: 1.5 + (i % 3)
      })),
    []
  );

  return (
    <div className="candle-field" aria-hidden>
      {candles.map((c, i) => (
        <div
          key={`c${i}`}
          className="candle"
          style={{
            left: `${c.left}%`,
            top: `${c.top}%`,
            transform: `scale(${c.scale})`,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.drift}s`
          }}
        >
          <div className="candle-flame" style={{ animationDelay: `${c.delay * 0.3}s` }} />
          <div className="candle-body" />
        </div>
      ))}
      {sparks.map((s, i) => (
        <div
          key={`s${i}`}
          className="spark"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`
          }}
        />
      ))}
    </div>
  );
});

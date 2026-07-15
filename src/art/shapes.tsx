/**
 * Shared botanical shape primitives for the herb illustrations.
 * All drawings live in a 200×200 viewBox; plants grow upward from y≈185.
 */

interface LeafProps {
  x: number;
  y: number;
  len: number;
  width: number;
  angle: number;
  fill: string;
  /** 0..1 — how jagged the leaf edge looks (0 = smooth). */
  vein?: string;
}

/** A pointed leaf drawn with quadratic curves, rotated about its base. */
export function Leaf({ x, y, len, width, angle, fill, vein }: LeafProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M0 0 Q ${width} ${-len * 0.4} 0 ${-len} Q ${-width} ${-len * 0.4} 0 0 Z`}
        fill={fill}
      />
      {vein && (
        <path
          d={`M0 ${-len * 0.08} L0 ${-len * 0.9}`}
          stroke={vein}
          strokeWidth={1}
          opacity={0.5}
          fill="none"
        />
      )}
    </g>
  );
}

interface ToothLeafProps extends LeafProps {
  teeth?: number;
}

/** A toothed / jagged leaf (nettle, dandelion, betony). */
export function ToothLeaf({ x, y, len, width, angle, fill, vein, teeth = 5 }: ToothLeafProps) {
  const pts: string[] = [`M0 0`];
  for (let i = 1; i <= teeth; i++) {
    const t = i / teeth;
    const w = width * Math.sin(Math.PI * Math.min(t * 1.15, 1));
    const yy = -len * t;
    const notch = w * 0.55;
    pts.push(`L ${w} ${yy + len / teeth / 2.4}`);
    pts.push(`L ${notch} ${yy}`);
  }
  pts.push(`L 0 ${-len}`);
  for (let i = teeth; i >= 1; i--) {
    const t = i / teeth;
    const w = width * Math.sin(Math.PI * Math.min(t * 1.15, 1));
    const yy = -len * t;
    const notch = w * 0.55;
    pts.push(`L ${-notch} ${yy}`);
    pts.push(`L ${-w} ${yy + len / teeth / 2.4}`);
  }
  pts.push("Z");
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={pts.join(" ")} fill={fill} />
      {vein && (
        <path
          d={`M0 ${-len * 0.06} L0 ${-len * 0.92}`}
          stroke={vein}
          strokeWidth={1}
          opacity={0.5}
          fill="none"
        />
      )}
    </g>
  );
}

interface FrondProps {
  x: number;
  y: number;
  len: number;
  angle: number;
  stroke: string;
  pairs?: number;
  wisp?: number;
}

/** A feathery frond of fine strokes (fennel, dill, yarrow, chamomile foliage). */
export function Frond({ x, y, len, angle, stroke, pairs = 5, wisp = 9 }: FrondProps) {
  const lines = [];
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 1);
    const yy = -len * t;
    const w = wisp * Math.sin(Math.PI * t) + 3;
    lines.push(
      <path key={`l${i}`} d={`M0 ${yy} Q ${-w * 0.7} ${yy - 2} ${-w} ${yy - 6}`} />,
      <path key={`r${i}`} d={`M0 ${yy} Q ${w * 0.7} ${yy - 2} ${w} ${yy - 6}`} />
    );
  }
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={stroke}
      strokeWidth={1.6}
      strokeLinecap="round"
      fill="none"
    >
      <path d={`M0 0 L0 ${-len}`} />
      {lines}
    </g>
  );
}

interface StemProps {
  x: number;
  y: number;
  len: number;
  curve?: number;
  stroke: string;
  width?: number;
}

/** A gently curved stem rising from (x, y). */
export function Stem({ x, y, len, curve = 0, stroke, width = 3 }: StemProps) {
  return (
    <path
      d={`M${x} ${y} Q ${x + curve} ${y - len * 0.55} ${x + curve * 0.6} ${y - len}`}
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
    />
  );
}

interface DaisyProps {
  cx: number;
  cy: number;
  r: number;
  petals: number;
  petalFill: string;
  centerFill: string;
  petalRatio?: number;
  rotate?: number;
}

/** A ray flower — daisy, chamomile, feverfew, marigold. */
export function Daisy({
  cx,
  cy,
  r,
  petals,
  petalFill,
  centerFill,
  petalRatio = 0.38,
  rotate = 0
}: DaisyProps) {
  const items = [];
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * 360 + rotate;
    items.push(
      <ellipse
        key={i}
        cx={0}
        cy={-r * 0.62}
        rx={r * petalRatio}
        ry={r * 0.62}
        fill={petalFill}
        transform={`rotate(${a})`}
      />
    );
  }
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {items}
      <circle r={r * 0.34} fill={centerFill} />
    </g>
  );
}

interface StarFlowerProps {
  cx: number;
  cy: number;
  r: number;
  petals?: number;
  fill: string;
  centerFill: string;
  pointy?: boolean;
  rotate?: number;
}

/** A five-petalled star flower (borage, St John's wort, marshmallow). */
export function StarFlower({
  cx,
  cy,
  r,
  petals = 5,
  fill,
  centerFill,
  pointy = false,
  rotate = 0
}: StarFlowerProps) {
  const items = [];
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * 360 + rotate;
    items.push(
      pointy ? (
        <path
          key={i}
          d={`M0 0 Q ${r * 0.34} ${-r * 0.42} 0 ${-r} Q ${-r * 0.34} ${-r * 0.42} 0 0 Z`}
          fill={fill}
          transform={`rotate(${a})`}
        />
      ) : (
        <ellipse
          key={i}
          cx={0}
          cy={-r * 0.55}
          rx={r * 0.42}
          ry={r * 0.55}
          fill={fill}
          transform={`rotate(${a})`}
        />
      )
    );
  }
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {items}
      <circle r={r * 0.22} fill={centerFill} />
    </g>
  );
}

interface SpikeProps {
  x: number;
  y: number;
  height: number;
  fill: string;
  buds?: number;
  budR?: number;
  taper?: number;
  angle?: number;
}

/** A vertical flower spike of stacked buds (lavender, betony, foxglove-ish). */
export function Spike({
  x,
  y,
  height,
  fill,
  buds = 8,
  budR = 4,
  taper = 0.5,
  angle = 0
}: SpikeProps) {
  const items = [];
  for (let i = 0; i < buds; i++) {
    const t = i / (buds - 1 || 1);
    const rr = budR * (1 - t * taper);
    items.push(
      <ellipse
        key={i}
        cx={i % 2 === 0 ? -rr * 0.5 : rr * 0.5}
        cy={-t * height}
        rx={rr * 1.15}
        ry={rr}
        fill={fill}
        opacity={0.92}
      />
    );
  }
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>{items}</g>;
}

interface UmbelProps {
  cx: number;
  cy: number;
  spread: number;
  spokes?: number;
  stroke: string;
  dotFill: string;
  dotR?: number;
}

/** An umbrella flower cluster (fennel, dill, angelica, elder). */
export function Umbel({
  cx,
  cy,
  spread,
  spokes = 7,
  stroke,
  dotFill,
  dotR = 3
}: UmbelProps) {
  const items = [];
  for (let i = 0; i < spokes; i++) {
    const a = Math.PI * (0.15 + (0.7 * i) / (spokes - 1)) + Math.PI;
    const ex = Math.cos(a) * spread;
    const ey = Math.sin(a) * spread * 0.72;
    items.push(
      <g key={i}>
        <path
          d={`M0 0 Q ${ex * 0.5} ${ey * 0.8} ${ex} ${ey}`}
          stroke={stroke}
          strokeWidth={1.4}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={dotR} fill={dotFill} />
        <circle cx={ex * 0.92 - 4} cy={ey - 3} r={dotR * 0.7} fill={dotFill} opacity={0.85} />
        <circle cx={ex * 0.92 + 4} cy={ey - 3} r={dotR * 0.7} fill={dotFill} opacity={0.85} />
      </g>
    );
  }
  return <g transform={`translate(${cx} ${cy})`}>{items}</g>;
}

interface BellProps {
  cx: number;
  cy: number;
  w: number;
  h: number;
  fill: string;
  angle?: number;
  lip?: string;
}

/** A drooping bell flower (comfrey, foxglove, henbane-ish). */
export function Bell({ cx, cy, w, h, fill, angle = 0, lip }: BellProps) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${angle})`}>
      <path
        d={`M${-w * 0.35} 0 Q ${-w * 0.6} ${h * 0.55} ${-w * 0.5} ${h}
           L ${w * 0.5} ${h} Q ${w * 0.6} ${h * 0.55} ${w * 0.35} 0 Z`}
        fill={fill}
      />
      {lip && (
        <ellipse cx={0} cy={h} rx={w * 0.52} ry={h * 0.16} fill={lip} />
      )}
    </g>
  );
}

interface BerryClusterProps {
  cx: number;
  cy: number;
  r: number;
  berries?: number;
  fill: string;
  shine?: string;
}

/** A hanging cluster of round berries (elder, hawthorn haws). */
export function BerryCluster({
  cx,
  cy,
  r,
  berries = 7,
  fill,
  shine
}: BerryClusterProps) {
  const items = [];
  const positions = [
    [0, 0],
    [-1.4, 0.8],
    [1.4, 0.8],
    [-0.7, 1.8],
    [0.7, 1.8],
    [0, 2.8],
    [-1.7, 2.2],
    [1.7, 2.2],
    [-0.5, 3.6]
  ];
  for (let i = 0; i < Math.min(berries, positions.length); i++) {
    const [px, py] = positions[i];
    items.push(
      <g key={i}>
        <circle cx={px * r} cy={py * r} r={r} fill={fill} />
        {shine && (
          <circle cx={px * r - r * 0.3} cy={py * r - r * 0.3} r={r * 0.25} fill={shine} opacity={0.8} />
        )}
      </g>
    );
  }
  return <g transform={`translate(${cx} ${cy})`}>{items}</g>;
}

/** Soft mound of earth / grass at the plant's base. */
export function Ground({ fill }: { fill: string }) {
  return (
    <ellipse cx={100} cy={184} rx={52} ry={9} fill={fill} opacity={0.55} />
  );
}

interface SparkleProps {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  opacity?: number;
}

/** A four-point sparkle accent. */
export function Sparkle({ cx, cy, r, fill, opacity = 0.9 }: SparkleProps) {
  return (
    <path
      d={`M${cx} ${cy - r} Q ${cx + r * 0.18} ${cy - r * 0.18} ${cx + r} ${cy}
         Q ${cx + r * 0.18} ${cy + r * 0.18} ${cx} ${cy + r}
         Q ${cx - r * 0.18} ${cy + r * 0.18} ${cx - r} ${cy}
         Q ${cx - r * 0.18} ${cy - r * 0.18} ${cx} ${cy - r} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

import {
  INK,
  Leaf,
  ToothLeaf,
  Frond,
  Stem,
  Daisy,
  StarFlower,
  Spike,
  Ground
} from "./shapes";

/** Illustrations 031–040. */

export function PoppyArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={92} y={184} len={100} curve={-16} stroke="#6d9459" width={2.6} />
      <Stem x={112} y={184} len={78} curve={20} stroke="#6d9459" width={2.4} />
      <ToothLeaf x={88} y={158} len={34} width={11} angle={50} fill="#57854c" teeth={6} vein="#8fbd82" />
      <ToothLeaf x={112} y={150} len={32} width={10} angle={-50} fill="#5f8d53" teeth={6} vein="#8fbd82" />
      {/* open bloom */}
      <g transform="translate(86 74)">
        <ellipse cx={-11} cy={2} rx={15} ry={17} fill="#d8362a" transform="rotate(-18)" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
        <ellipse cx={11} cy={2} rx={15} ry={17} fill="#e64533" transform="rotate(18)" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
        <ellipse cx={-6} cy={-7} rx={13} ry={16} fill="#ef5540" transform="rotate(-8)" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
        <ellipse cx={7} cy={-7} rx={13} ry={16} fill="#f4634d" transform="rotate(10)" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
        <circle r={6} fill="#2c2233" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
        <circle r={2.6} fill="#584a68" />
        <circle cx={-1.6} cy={-1.6} r={1} fill="#ffffff" opacity={0.5} />
      </g>
      {/* nodding bud */}
      <g transform="translate(124 104) rotate(38)">
        <ellipse rx={7} ry={10} fill="#5f8d53" stroke={INK} strokeWidth={0.6} strokeOpacity={0.65} />
        <path d="M-6 -4 Q 0 -12 6 -4" stroke="#7fae6d" strokeWidth={1.6} fill="none" />
      </g>
    </g>
  );
}

export function RosemaryArt() {
  const needles = (x: number, y: number, count: number) => {
    const items = [];
    for (let i = 0; i < count; i++) {
      const yy = y - i * 9;
      items.push(
        <g key={i}>
          <Leaf x={x - 1} y={yy} len={17} width={2.6} angle={58 + (i % 2) * 8} fill="#4f7d54" />
          <Leaf x={x + 1} y={yy - 3} len={17} width={2.6} angle={-56 - (i % 2) * 8} fill="#5b8a60" />
        </g>
      );
    }
    return items;
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={86} y={184} len={98} curve={-10} stroke="#6d6250" width={3} />
      <Stem x={102} y={184} len={114} curve={0} stroke="#6d6250" width={3.2} />
      <Stem x={118} y={184} len={88} curve={12} stroke="#6d6250" width={2.8} />
      {needles(83, 162, 8)}
      {needles(102, 158, 9)}
      {needles(119, 166, 7)}
      <StarFlower cx={84} cy={92} r={6} fill="#7f9fdd" centerFill="#c0d2f2" />
      <StarFlower cx={103} cy={72} r={7} fill="#8caae2" centerFill="#c0d2f2" rotate={14} />
      <StarFlower cx={119} cy={102} r={6} fill="#7f9fdd" centerFill="#c0d2f2" rotate={-10} />
    </g>
  );
}

export function SageArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={104} curve={-4} stroke="#7e8a70" width={3.4} />
      <Leaf x={93} y={162} len={42} width={15} angle={52} fill="#8ba183" vein="#c9d6c0" />
      <Leaf x={107} y={156} len={42} width={15} angle={-54} fill="#94a98c" vein="#c9d6c0" />
      <Leaf x={94} y={130} len={38} width={13} angle={48} fill="#94a98c" vein="#c9d6c0" />
      <Leaf x={106} y={126} len={38} width={13} angle={-50} fill="#9db295" vein="#c9d6c0" />
      <Leaf x={97} y={104} len={30} width={11} angle={42} fill="#9db295" vein="#d4e0cc" />
      <Leaf x={103} y={101} len={30} width={11} angle={-44} fill="#a6bb9e" vein="#d4e0cc" />
      <Spike x={99} y={82} height={38} fill="#7a63c0" buds={9} budR={4.6} taper={0.45} />
      <Spike x={99} y={80} height={34} fill="#9480d4" buds={7} budR={3} taper={0.45} />
    </g>
  );
}

export function StJohnsWortArt() {
  const bloom = (cx: number, cy: number, r: number, rot: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      <StarFlower cx={0} cy={0} r={r} petals={5} fill="#f7ce2e" centerFill="#c98f12" pointy rotate={rot} />
      {[0, 72, 144, 216, 288].map((a) => (
        <line
          key={a}
          x1={0}
          y1={0}
          x2={Math.cos(((a + rot + 90) * Math.PI) / 180) * r * 0.5}
          y2={Math.sin(((a + rot + 90) * Math.PI) / 180) * r * 0.5}
          stroke="#e8b41f"
          strokeWidth={1}
        />
      ))}
    </g>
  );
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={94} y={184} len={102} curve={-8} stroke="#6f9455" width={2.8} />
      <Stem x={108} y={184} len={88} curve={14} stroke="#6f9455" width={2.6} />
      <Leaf x={90} y={158} len={24} width={7} angle={54} fill="#5f8d4c" vein="#9dc78c" />
      <Leaf x={98} y={150} len={24} width={7} angle={-52} fill="#679553" vein="#9dc78c" />
      <Leaf x={92} y={128} len={22} width={6} angle={48} fill="#679553" />
      <Leaf x={112} y={140} len={22} width={6} angle={-48} fill="#6f9d5a" />
      {bloom(88, 84, 17, 0)}
      {bloom(116, 100, 14, 24)}
      {bloom(102, 66, 11, -12)}
      <circle cx={126} cy={82} r={4} fill="#8f5540" />
      <circle cx={133} cy={90} r={3.2} fill="#8f5540" opacity={0.85} />
    </g>
  );
}

export function ThymeArt() {
  const sprig = (x: number, y: number, angle: number, n: number) => {
    const items = [];
    for (let i = 0; i < n; i++) {
      items.push(
        <g key={i}>
          <ellipse cx={-3.5} cy={-i * 6.5} rx={2.8} ry={4.2} fill="#5c8a53" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} transform={`rotate(-24 ${-3.5} ${-i * 6.5})`} />
          <ellipse cx={3.5} cy={-i * 6.5 - 3} rx={2.8} ry={4.2} fill="#679760" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} transform={`rotate(24 ${3.5} ${-i * 6.5 - 3})`} />
        </g>
      );
    }
    return (
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <line x1={0} y1={0} x2={0} y2={-n * 6.5} stroke="#7c6a56" strokeWidth={2} strokeLinecap="round" />
        {items}
      </g>
    );
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      {sprig(74, 182, 14, 9)}
      {sprig(96, 184, 4, 11)}
      {sprig(118, 182, -8, 10)}
      {sprig(134, 180, -20, 8)}
      <ellipse cx={62} cy={116} rx={7} ry={9} fill="#c48bd6" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      <ellipse cx={93} cy={102} rx={8} ry={10} fill="#cd97de" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      <ellipse cx={124} cy={106} rx={7.4} ry={9.4} fill="#c48bd6" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      <ellipse cx={143} cy={122} rx={6.4} ry={8.2} fill="#bb7fce" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      <circle cx={90} cy={98} r={2} fill="#efd9f5" />
      <circle cx={126} cy={102} r={1.8} fill="#efd9f5" />
    </g>
  );
}

export function ValerianArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={120} curve={-2} stroke="#6e9a5e" width={3.2} />
      <Frond x={92} y={160} len={40} angle={48} stroke="#7dab6b" pairs={5} wisp={9} />
      <Frond x={108} y={152} len={40} angle={-50} stroke="#7dab6b" pairs={5} wisp={9} />
      <Frond x={94} y={124} len={34} angle={44} stroke="#8ab877" pairs={4} wisp={8} />
      <Frond x={106} y={120} len={34} angle={-46} stroke="#8ab877" pairs={4} wisp={8} />
      {/* domed cluster of tiny pale-pink flowers */}
      {[
        [100, 56, 6],
        [88, 62, 5],
        [112, 62, 5],
        [80, 70, 4.4],
        [120, 70, 4.4],
        [94, 52, 5],
        [106, 52, 5],
        [100, 66, 5.4],
        [88, 74, 4.4],
        [112, 74, 4.4]
      ].map(([cx, cy, r], i) => (
        <StarFlower key={i} cx={cx} cy={cy} r={r} fill="#f2d7dd" centerFill="#dfa8b8" rotate={i * 17} />
      ))}
    </g>
  );
}

export function VervainArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={112} curve={-2} stroke="#5f8a52" width={2.6} />
      <Stem x={100} y={140} len={64} curve={-34} stroke="#5f8a52" width={2} />
      <Stem x={100} y={140} len={64} curve={34} stroke="#5f8a52" width={2} />
      <ToothLeaf x={94} y={160} len={34} width={11} angle={54} fill="#4f8044" teeth={6} vein="#8bb87e" />
      <ToothLeaf x={106} y={154} len={34} width={11} angle={-56} fill="#578848" teeth={6} vein="#8bb87e" />
      {/* three slim spikes with tiny lilac florets near the tips */}
      {[
        [100, 72, 0],
        [79, 86, -10],
        [121, 86, 10]
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <line x1={0} y1={16} x2={0} y2={-22} stroke="#6f9a5d" strokeWidth={2} strokeLinecap="round" />
          <circle cx={-2.6} cy={-8} r={2.6} fill="#b89ae0" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} />
          <circle cx={2.6} cy={-13} r={2.6} fill="#c3a8e6" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} />
          <circle cx={-2.2} cy={-18} r={2.3} fill="#cdb5eb" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} />
          <circle cx={1.8} cy={-22} r={2} fill="#d8c4f0" stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} />
        </g>
      ))}
    </g>
  );
}

export function WillowArt() {
  const branch = (x: number, y: number, angle: number, n: number) => {
    const leaves = [];
    for (let i = 1; i <= n; i++) {
      leaves.push(
        <g key={i}>
          <Leaf x={0} y={-i * 10} len={20} width={3.4} angle={64} fill="#8fae87" />
          <Leaf x={0} y={-i * 10 - 4} len={20} width={3.4} angle={-62} fill="#b3c9ad" />
        </g>
      );
    }
    return (
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <line x1={0} y1={0} x2={0} y2={-n * 10 - 6} stroke="#7d6a52" strokeWidth={2.4} strokeLinecap="round" />
        {leaves}
      </g>
    );
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <path
        d="M100 184 Q 98 148 92 126 Q 86 104 92 84"
        stroke="#6b5744"
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {branch(92, 88, 26, 6)}
      {branch(95, 116, 58, 6)}
      {branch(90, 100, -18, 7)}
      {branch(99, 140, 74, 5)}
      {/* drooping tips */}
      <path d="M118 44 Q 138 66 142 96" stroke="#8fae87" strokeWidth={1.8} fill="none" />
      <path d="M64 58 Q 52 84 54 108" stroke="#8fae87" strokeWidth={1.8} fill="none" />
    </g>
  );
}

export function WormwoodArt() {
  return (
    <g>
      <Ground fill="#2f3122" />
      <Stem x={100} y={184} len={116} curve={-4} stroke="#9aa48c" width={3.2} />
      <Frond x={92} y={160} len={42} angle={50} stroke="#aab598" pairs={5} wisp={10} />
      <Frond x={108} y={152} len={42} angle={-52} stroke="#b2bda1" pairs={5} wisp={10} />
      <Frond x={94} y={126} len={36} angle={46} stroke="#b2bda1" pairs={4} wisp={9} />
      <Frond x={106} y={122} len={36} angle={-48} stroke="#bac4aa" pairs={4} wisp={9} />
      {/* strings of tiny dull-gold bead flowers */}
      {[
        [96, 96, -6],
        [104, 92, 8],
        [100, 78, 0]
      ].map(([x, y, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          {[0, 1, 2, 3, 4].map((j) => (
            <circle key={j} cx={j % 2 ? 2.4 : -2.4} cy={-j * 6} r={2.6} fill="#cfb64a" opacity={0.9} stroke={INK} strokeWidth={0.4} strokeOpacity={0.55} />
          ))}
        </g>
      ))}
    </g>
  );
}

export function YarrowArt() {
  const flatHead = (cx: number, cy: number, spread: number, n: number) => {
    const florets = [];
    for (let i = 0; i < n; i++) {
      const fx = cx - spread / 2 + (spread * i) / (n - 1);
      const fy = cy + Math.sin((i / (n - 1)) * Math.PI) * -3;
      florets.push(
        <g key={i}>
          <Daisy cx={fx} cy={fy} r={5.4} petals={6} petalFill="#f6f2e6" centerFill="#e3d59e" petalRatio={0.5} rotate={i * 10} />
        </g>
      );
    }
    return florets;
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={92} y={184} len={104} curve={-8} stroke="#6f9a5d" width={2.8} />
      <Stem x={112} y={184} len={90} curve={12} stroke="#6f9a5d" width={2.6} />
      <Frond x={86} y={158} len={38} angle={44} stroke="#84af71" pairs={7} wisp={6} />
      <Frond x={116} y={150} len={36} angle={-46} stroke="#84af71" pairs={7} wisp={6} />
      <Frond x={90} y={126} len={32} angle={40} stroke="#90bb7c" pairs={6} wisp={5} />
      {/* spoke stems up to the flat heads */}
      <path d="M89 82 L 76 92 M89 82 L 84 94 M89 82 L 94 94 M89 82 L 100 92" stroke="#84af71" strokeWidth={1.4} fill="none" />
      <path d="M117 96 L 106 106 M117 96 L 114 108 M117 96 L 124 106" stroke="#84af71" strokeWidth={1.4} fill="none" />
      {flatHead(88, 76, 34, 5)}
      {flatHead(117, 92, 26, 4)}
    </g>
  );
}

export const PLANTS_D: Record<string, () => JSX.Element> = {
  poppy: PoppyArt,
  rosemary: RosemaryArt,
  sage: SageArt,
  "st-johns-wort": StJohnsWortArt,
  thyme: ThymeArt,
  valerian: ValerianArt,
  vervain: VervainArt,
  willow: WillowArt,
  wormwood: WormwoodArt,
  yarrow: YarrowArt
};

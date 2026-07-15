import {
  INK,
  Leaf,
  ToothLeaf,
  Frond,
  Stem,
  Daisy,
  StarFlower,
  Umbel,
  Bell,
  BerryCluster,
  Ground
} from "./shapes";

/** Illustrations 011–020. */

export function DandelionArt() {
  const clock = (cx: number, cy: number, r: number) => {
    const seeds = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      seeds.push(
        <g key={i}>
          <line
            x1={cx}
            y1={cy}
            x2={cx + Math.cos(a) * r}
            y2={cy + Math.sin(a) * r}
            stroke="#e9e6da"
            strokeWidth={0.9}
            opacity={0.85}
          />
          <circle cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={1.7} fill="#f4f2ea" />
        </g>
      );
    }
    return (
      <g>
        {seeds}
        <circle cx={cx} cy={cy} r={3.4} fill="#cbc7b4" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      </g>
    );
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <ToothLeaf x={80} y={186} len={54} width={13} angle={24} fill="#3f7a36" teeth={7} vein="#7cb26d" />
      <ToothLeaf x={120} y={186} len={54} width={13} angle={-24} fill="#468243" teeth={7} vein="#7cb26d" />
      <ToothLeaf x={97} y={188} len={62} width={14} angle={5} fill="#4c8c48" teeth={7} vein="#7cb26d" />
      <Stem x={90} y={182} len={92} curve={-8} stroke="#7fae62" width={3} />
      <Stem x={116} y={182} len={104} curve={10} stroke="#7fae62" width={3} />
      <Daisy cx={85} cy={82} r={19} petals={16} petalFill="#ffd23f" centerFill="#eaa215" petalRatio={0.24} />
      {clock(122, 68, 18)}
    </g>
  );
}

export function DillArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={116} curve={4} stroke="#79ad64" width={3} />
      <Frond x={94} y={158} len={44} angle={44} stroke="#8fc276" pairs={5} wisp={10} />
      <Frond x={106} y={148} len={44} angle={-46} stroke="#8fc276" pairs={5} wisp={10} />
      <Frond x={96} y={122} len={36} angle={38} stroke="#9ccd84" pairs={4} wisp={8} />
      <Frond x={104} y={116} len={36} angle={-40} stroke="#9ccd84" pairs={4} wisp={8} />
      <Umbel cx={102} cy={68} spread={36} spokes={9} stroke="#a2ce7f" dotFill="#f2d858" dotR={2.8} />
      <Umbel cx={76} cy={96} spread={20} spokes={6} stroke="#a2ce7f" dotFill="#eecf4b" dotR={2.2} />
    </g>
  );
}

export function ElderArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={102} curve={-8} stroke="#6d5f4c" width={5} />
      <Stem x={98} y={130} len={52} curve={-30} stroke="#6d5f4c" width={3.4} />
      <Stem x={99} y={120} len={48} curve={28} stroke="#6d5f4c" width={3.4} />
      <Leaf x={88} y={150} len={42} width={13} angle={54} fill="#43703c" vein="#77a86c" />
      <Leaf x={112} y={144} len={42} width={13} angle={-54} fill="#4b7a42" vein="#77a86c" />
      <Leaf x={92} y={112} len={36} width={11} angle={48} fill="#4b7a42" vein="#77a86c" />
      <Umbel cx={80} cy={72} spread={30} spokes={8} stroke="#9cb884" dotFill="#f7f3e2" dotR={3} />
      <Umbel cx={124} cy={64} spread={28} spokes={7} stroke="#9cb884" dotFill="#fdfbf0" dotR={3} />
      <BerryCluster cx={134} cy={112} r={4.2} berries={8} fill="#31283f" shine="#7d6f9c" />
    </g>
  );
}

export function EyebrightArt() {
  const eyeflower = (cx: number, cy: number, r: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      <StarFlower cx={0} cy={0} r={r} petals={5} fill="#f8f6ee" centerFill="#f3c93a" />
      <path d={`M${-r * 0.4} ${-r * 0.3} L${-r * 0.15} ${-r * 0.05}`} stroke="#8b5fb0" strokeWidth={1.2} />
      <path d={`M${r * 0.4} ${-r * 0.3} L${r * 0.15} ${-r * 0.05}`} stroke="#8b5fb0" strokeWidth={1.2} />
      <path d={`M0 ${r * 0.45} L0 ${r * 0.15}`} stroke="#8b5fb0" strokeWidth={1.2} />
    </g>
  );
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={92} y={184} len={82} curve={-10} stroke="#5f8f50" width={2.4} />
      <Stem x={108} y={184} len={92} curve={12} stroke="#5f8f50" width={2.4} />
      <ToothLeaf x={86} y={158} len={18} width={7} angle={52} fill="#4f8544" teeth={4} />
      <ToothLeaf x={114} y={150} len={18} width={7} angle={-52} fill="#578e4b" teeth={4} />
      <ToothLeaf x={90} y={132} len={16} width={6} angle={44} fill="#578e4b" teeth={4} />
      <ToothLeaf x={112} y={124} len={16} width={6} angle={-44} fill="#5f984f" teeth={4} />
      {eyeflower(86, 104, 13)}
      {eyeflower(112, 84, 15)}
      {eyeflower(98, 126, 10)}
    </g>
  );
}

export function FennelArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={122} curve={-2} stroke="#7cab5f" width={3.4} />
      <Frond x={92} y={164} len={52} angle={48} stroke="#94c977" pairs={6} wisp={12} />
      <Frond x={108} y={156} len={52} angle={-50} stroke="#94c977" pairs={6} wisp={12} />
      <Frond x={94} y={126} len={44} angle={42} stroke="#a1d383" pairs={5} wisp={10} />
      <Frond x={106} y={120} len={44} angle={-44} stroke="#a1d383" pairs={5} wisp={10} />
      <Frond x={98} y={96} len={34} angle={30} stroke="#aedd90" pairs={4} wisp={8} />
      <Umbel cx={100} cy={60} spread={38} spokes={10} stroke="#abd383" dotFill="#e9c840" dotR={2.7} />
    </g>
  );
}

export function FeverfewArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={94} y={184} len={90} curve={-12} stroke="#6a9a58" width={3} />
      <Stem x={106} y={184} len={100} curve={12} stroke="#6a9a58" width={3} />
      <Stem x={100} y={184} len={70} curve={-30} stroke="#6a9a58" width={2.6} />
      <ToothLeaf x={88} y={160} len={30} width={13} angle={48} fill="#7fb84f" teeth={4} vein="#b7dfa0" />
      <ToothLeaf x={112} y={152} len={30} width={13} angle={-48} fill="#88c157" teeth={4} vein="#b7dfa0" />
      <ToothLeaf x={94} y={132} len={26} width={11} angle={40} fill="#88c157" teeth={4} />
      <Daisy cx={80} cy={94} r={13} petals={9} petalFill="#fbf9f0" centerFill="#f2c235" petalRatio={0.45} />
      <Daisy cx={104} cy={72} r={15} petals={10} petalFill="#ffffff" centerFill="#f5c93f" petalRatio={0.45} rotate={14} />
      <Daisy cx={126} cy={98} r={12} petals={9} petalFill="#fbf9f0" centerFill="#eab829" petalRatio={0.45} rotate={-10} />
      <Daisy cx={68} cy={120} r={10} petals={8} petalFill="#f6f3e8" centerFill="#eab829" petalRatio={0.45} />
    </g>
  );
}

export function FoxgloveArt() {
  // Each bell hangs off the central spike, drooping down and outward.
  const bellData: Array<[number, number, number]> = [
    [152, 1, 1],
    [138, -1, 0.95],
    [124, 1, 0.88],
    [111, -1, 0.8],
    [99, 1, 0.72],
    [88, -1, 0.62],
    [78, 1, 0.5],
    [70, -1, 0.38]
  ];
  const bells = bellData.map(([y, side, scale], i) => (
    <g key={i} transform={`translate(100 ${y}) rotate(${side * 52}) scale(${scale})`}>
      <Bell cx={0} cy={0} w={17} h={24} fill={i % 2 ? "#c26bb4" : "#b055a5"} lip="#ecc4e4" />
      <circle cx={-2.5} cy={16} r={1.5} fill="#7d3a72" />
      <circle cx={2.5} cy={19} r={1.3} fill="#7d3a72" />
    </g>
  ));
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Leaf x={76} y={186} len={46} width={16} angle={34} fill="#456e3e" vein="#79a56d" />
      <Leaf x={124} y={186} len={46} width={16} angle={-34} fill="#4c7644" vein="#79a56d" />
      <Leaf x={95} y={188} len={54} width={18} angle={8} fill="#538050" vein="#79a56d" />
      <Stem x={100} y={182} len={126} curve={2} stroke="#5d8a4e" width={4} />
      {bells}
      {/* budding tip */}
      <ellipse cx={100} cy={58} rx={4} ry={6} fill="#9a4a90" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
      <ellipse cx={101} cy={48} rx={3} ry={4.6} fill="#844080" stroke={INK} strokeWidth={0.5} strokeOpacity={0.6} />
    </g>
  );
}

export function GarlicArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      {/* bulb */}
      <path
        d="M100 182 Q 74 176 76 152 Q 78 132 100 128 Q 122 132 124 152 Q 126 176 100 182 Z"
        fill="#efe8dc"
        stroke={INK}
        strokeWidth={0.9}
        strokeOpacity={0.7}
      />
      <path d="M100 130 Q 96 152 96 180" stroke="#cfc2ae" strokeWidth={1.6} fill="none" />
      <path d="M100 130 Q 108 152 108 180" stroke="#cfc2ae" strokeWidth={1.6} fill="none" />
      <path d="M100 130 Q 86 150 88 176" stroke="#d8ccba" strokeWidth={1.4} fill="none" />
      <path d="M100 130 Q 116 150 116 174" stroke="#d8ccba" strokeWidth={1.4} fill="none" />
      <path d="M97 128 Q 100 118 103 128 L 101 134 L 99 134 Z" fill="#cabfa9" />
      {/* leaves */}
      <path d="M100 126 Q 92 84 78 52" stroke="#5f9b52" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d="M100 126 Q 102 78 100 44" stroke="#6ba85d" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d="M100 126 Q 110 86 124 58" stroke="#578f4b" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d="M100 126 Q 96 92 88 70" stroke="#77b368" strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M100 126 Q 106 94 114 74" stroke="#77b368" strokeWidth={4} strokeLinecap="round" fill="none" />
    </g>
  );
}

export function HawthornArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <path
        d="M100 184 Q 96 150 86 128 Q 74 106 80 88"
        stroke="#6b5744"
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M96 148 Q 112 128 124 120"
        stroke="#6b5744"
        strokeWidth={3.6}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M88 122 L 96 114" stroke="#6b5744" strokeWidth={2} strokeLinecap="round" />
      {/* thorn */}
      <path d="M104 138 L 112 142" stroke="#8a7154" strokeWidth={2} strokeLinecap="round" />
      <Leaf x={84} y={104} len={26} width={13} angle={30} fill="#4a7d3e" vein="#7fb268" />
      <Leaf x={122} y={118} len={24} width={12} angle={-40} fill="#528548" vein="#7fb268" />
      <Leaf x={132} y={124} len={20} width={10} angle={-70} fill="#5a8d50" vein="#7fb268" />
      <StarFlower cx={72} cy={78} r={11} fill="#faf7ee" centerFill="#e8b7c2" />
      <StarFlower cx={92} cy={68} r={12} fill="#ffffff" centerFill="#e8b7c2" rotate={20} />
      <StarFlower cx={82} cy={92} r={9} fill="#faf7ee" centerFill="#e8b7c2" rotate={-12} />
      <BerryCluster cx={128} cy={98} r={4.6} berries={5} fill="#c0392f" shine="#e88a80" />
    </g>
  );
}

export function HenbaneArt() {
  const flower = (cx: number, cy: number, r: number, rot: number) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <StarFlower cx={0} cy={0} r={r} petals={5} fill="#ded3a8" centerFill="#3a2b3f" />
      <path d={`M${-r * 0.4} ${-r * 0.35} Q 0 0 ${-r * 0.1} ${r * 0.35}`} stroke="#6a4a72" strokeWidth={1} fill="none" opacity={0.8} />
      <path d={`M${r * 0.4} ${-r * 0.35} Q 0 0 ${r * 0.1} ${r * 0.35}`} stroke="#6a4a72" strokeWidth={1} fill="none" opacity={0.8} />
      <path d={`M0 ${-r * 0.5} Q 0 0 0 ${r * 0.4}`} stroke="#6a4a72" strokeWidth={1} fill="none" opacity={0.8} />
    </g>
  );
  return (
    <g>
      <Ground fill="#2f3122" />
      <Stem x={100} y={184} len={96} curve={-6} stroke="#7a825c" width={4} />
      <ToothLeaf x={92} y={162} len={44} width={17} angle={52} fill="#6e7d4a" teeth={4} vein="#a3ad7c" />
      <ToothLeaf x={108} y={154} len={44} width={17} angle={-52} fill="#75834f" teeth={4} vein="#a3ad7c" />
      <ToothLeaf x={94} y={128} len={36} width={14} angle={46} fill="#7c8a55" teeth={4} vein="#a3ad7c" />
      {flower(112, 100, 15, 10)}
      {flower(88, 84, 13, -12)}
      {flower(104, 70, 11, 4)}
    </g>
  );
}

export const PLANTS_B: Record<string, () => JSX.Element> = {
  dandelion: DandelionArt,
  dill: DillArt,
  elder: ElderArt,
  eyebright: EyebrightArt,
  fennel: FennelArt,
  feverfew: FeverfewArt,
  foxglove: FoxgloveArt,
  garlic: GarlicArt,
  hawthorn: HawthornArt,
  henbane: HenbaneArt
};

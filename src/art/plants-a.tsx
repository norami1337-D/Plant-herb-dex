import {
  INK,
  Leaf,
  ToothLeaf,
  Frond,
  Stem,
  Daisy,
  StarFlower,
  Spike,
  Umbel,
  Bell,
  Ground
} from "./shapes";

/** Illustrations 001–010. Each drawing lives in the 200×200 viewBox. */

export function AngelicaArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={120} curve={2} stroke="#5c8a4a" width={5} />
      <Stem x={100} y={160} len={70} curve={-30} stroke="#5c8a4a" width={3} />
      <Stem x={100} y={150} len={66} curve={32} stroke="#5c8a4a" width={3} />
      <Leaf x={92} y={168} len={44} width={17} angle={54} fill="#4d7c3c" vein="#7fb268" />
      <Leaf x={108} y={162} len={46} width={17} angle={-56} fill="#568a43" vein="#7fb268" />
      <Leaf x={90} y={140} len={38} width={14} angle={66} fill="#4d7c3c" vein="#7fb268" />
      <Leaf x={110} y={134} len={38} width={14} angle={-64} fill="#568a43" vein="#7fb268" />
      <Umbel cx={101} cy={66} spread={40} spokes={9} stroke="#7cae5e" dotFill="#eaf5d8" dotR={3.4} />
      <Umbel cx={72} cy={94} spread={24} spokes={6} stroke="#7cae5e" dotFill="#e2f0cc" dotR={2.6} />
      <Umbel cx={130} cy={88} spread={24} spokes={6} stroke="#7cae5e" dotFill="#e2f0cc" dotR={2.6} />
    </g>
  );
}

export function BasilArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={102} curve={3} stroke="#4e8544" width={4} />
      <Leaf x={98} y={166} len={52} width={24} angle={48} fill="#3f8a3a" vein="#8ed184" />
      <Leaf x={102} y={162} len={54} width={25} angle={-50} fill="#48a03f" vein="#8ed184" />
      <Leaf x={98} y={132} len={46} width={21} angle={44} fill="#48a03f" vein="#8ed184" />
      <Leaf x={102} y={128} len={47} width={22} angle={-46} fill="#54b04a" vein="#8ed184" />
      <Leaf x={99} y={104} len={38} width={17} angle={38} fill="#54b04a" vein="#a4dd9a" />
      <Leaf x={101} y={101} len={38} width={17} angle={-40} fill="#5cbb52" vein="#a4dd9a" />
      <Spike x={101} y={84} height={26} fill="#f2ebf7" buds={6} budR={3.4} taper={0.45} />
    </g>
  );
}

export function BetonyArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <ToothLeaf x={72} y={184} len={40} width={13} angle={30} fill="#3e6d38" teeth={6} vein="#77a86c" />
      <ToothLeaf x={128} y={184} len={40} width={13} angle={-30} fill="#44763d" teeth={6} vein="#77a86c" />
      <ToothLeaf x={84} y={186} len={46} width={14} angle={14} fill="#4a8040" teeth={6} vein="#77a86c" />
      <ToothLeaf x={116} y={186} len={46} width={14} angle={-14} fill="#4a8040" teeth={6} vein="#77a86c" />
      <Stem x={100} y={182} len={112} curve={-3} stroke="#557a45" width={3.5} />
      <ToothLeaf x={98} y={128} len={30} width={9} angle={58} fill="#44763d" teeth={5} />
      <ToothLeaf x={102} y={124} len={30} width={9} angle={-58} fill="#4a8040" teeth={5} />
      <Spike x={99} y={72} height={38} fill="#b0517e" buds={9} budR={5.4} taper={0.4} />
      <Spike x={99} y={70} height={34} fill="#cb6c96" buds={7} budR={3.6} taper={0.4} />
    </g>
  );
}

export function BorageArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={92} curve={-12} stroke="#5a7f52" width={4.5} />
      <Stem x={96} y={130} len={44} curve={-26} stroke="#5a7f52" width={3} />
      <Stem x={98} y={116} len={40} curve={22} stroke="#5a7f52" width={3} />
      <Leaf x={102} y={172} len={54} width={23} angle={-46} fill="#4c7a45" vein="#83ad78" />
      <Leaf x={96} y={166} len={50} width={22} angle={50} fill="#557f4c" vein="#83ad78" />
      <Leaf x={100} y={134} len={40} width={16} angle={-52} fill="#557f4c" vein="#83ad78" />
      <StarFlower cx={78} cy={82} r={16} fill="#5b8fe8" centerFill="#1f2333" pointy />
      <StarFlower cx={116} cy={72} r={18} fill="#6d9ff2" centerFill="#1f2333" pointy rotate={22} />
      <StarFlower cx={97} cy={100} r={13} fill="#4f80d8" centerFill="#1f2333" pointy rotate={-16} />
      <circle cx={78} cy={82} r={2.4} fill="#e8edf8" />
      <circle cx={116} cy={72} r={2.6} fill="#e8edf8" />
      <circle cx={97} cy={100} r={2} fill="#e8edf8" />
    </g>
  );
}

export function BurdockArt() {
  const bur = (cx: number, cy: number, r: number, fill: string) => {
    const spikes = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      spikes.push(
        <line
          key={i}
          x1={cx + Math.cos(a) * r * 0.7}
          y1={cy + Math.sin(a) * r * 0.7}
          x2={cx + Math.cos(a) * r * 1.35}
          y2={cy + Math.sin(a) * r * 1.35}
          stroke={fill}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      );
    }
    return (
      <g>
        {spikes}
        <circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth={0.6} strokeOpacity={0.65} />
        <circle cx={cx} cy={cy - r * 0.34} r={r * 0.5} fill="#b56ad0" opacity={0.9} stroke={INK} strokeWidth={0.4} strokeOpacity={0.5} />
      </g>
    );
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Leaf x={70} y={186} len={62} width={30} angle={26} fill="#3c6b39" vein="#6f9c66" />
      <Leaf x={130} y={186} len={62} width={30} angle={-26} fill="#437442" vein="#6f9c66" />
      <Leaf x={94} y={188} len={70} width={33} angle={7} fill="#4a8047" vein="#6f9c66" />
      <Stem x={104} y={180} len={100} curve={10} stroke="#7c5a63" width={4} />
      <Stem x={104} y={140} len={54} curve={-26} stroke="#7c5a63" width={3} />
      {bur(112, 72, 10, "#5f8752")}
      {bur(86, 96, 8, "#578049")}
      {bur(122, 108, 7, "#578049")}
    </g>
  );
}

export function CelandineArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={96} y={184} len={92} curve={-10} stroke="#6f9a5d" width={3.5} />
      <Stem x={104} y={184} len={76} curve={22} stroke="#6f9a5d" width={3} />
      <Leaf x={88} y={168} len={40} width={19} angle={44} fill="#5e8f57" vein="#9cc48f" />
      <Leaf x={112} y={162} len={40} width={19} angle={-46} fill="#67995f" vein="#9cc48f" />
      <Leaf x={90} y={134} len={34} width={16} angle={52} fill="#67995f" vein="#9cc48f" />
      <StarFlower cx={90} cy={82} r={17} petals={4} fill="#f5c832" centerFill="#e09a18" rotate={45} />
      <StarFlower cx={122} cy={102} r={14} petals={4} fill="#ffd94f" centerFill="#e09a18" rotate={20} />
      <circle cx={112} cy={72} r={5} fill="#c8dd7a" />
      <circle cx={70} cy={104} r={3.4} fill="#e8890f" opacity={0.85} />
      <circle cx={76} cy={112} r={2.4} fill="#e8890f" opacity={0.65} />
    </g>
  );
}

export function ChamomileArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={92} y={184} len={94} curve={-12} stroke="#6a9a58" width={2.6} />
      <Stem x={104} y={184} len={106} curve={10} stroke="#6a9a58" width={2.6} />
      <Stem x={112} y={184} len={72} curve={26} stroke="#6a9a58" width={2.4} />
      <Frond x={94} y={160} len={34} angle={40} stroke="#7fae6b" pairs={4} wisp={7} />
      <Frond x={106} y={150} len={34} angle={-42} stroke="#7fae6b" pairs={4} wisp={7} />
      <Frond x={100} y={178} len={30} angle={70} stroke="#7fae6b" pairs={4} wisp={7} />
      <Daisy cx={85} cy={84} r={20} petals={13} petalFill="#f6f3e8" centerFill="#f0b429" />
      <Daisy cx={109} cy={70} r={23} petals={14} petalFill="#fdfaf2" centerFill="#f5bd33" rotate={12} />
      <Daisy cx={130} cy={106} r={15} petals={12} petalFill="#f6f3e8" centerFill="#eaa81f" rotate={-8} />
    </g>
  );
}

export function ChickweedArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={58} curve={-32} stroke="#71a862" width={2.4} />
      <Stem x={100} y={184} len={64} curve={30} stroke="#71a862" width={2.4} />
      <Stem x={100} y={184} len={78} curve={-4} stroke="#71a862" width={2.6} />
      <Leaf x={82} y={158} len={22} width={11} angle={64} fill="#5fa354" vein="#a5d89a" />
      <Leaf x={120} y={154} len={22} width={11} angle={-62} fill="#68ad5c" vein="#a5d89a" />
      <Leaf x={94} y={140} len={20} width={10} angle={40} fill="#68ad5c" vein="#a5d89a" />
      <Leaf x={106} y={136} len={20} width={10} angle={-40} fill="#72b866" vein="#a5d89a" />
      <StarFlower cx={72} cy={128} r={10} petals={10} fill="#fbfaf4" centerFill="#c8d96a" pointy />
      <StarFlower cx={100} cy={98} r={12} petals={10} fill="#ffffff" centerFill="#c8d96a" pointy rotate={16} />
      <StarFlower cx={128} cy={122} r={9} petals={10} fill="#fbfaf4" centerFill="#c8d96a" pointy rotate={-10} />
    </g>
  );
}

export function CleaversArt() {
  const whorl = (cx: number, cy: number, r: number, n: number, fill: string) => {
    const leaves = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      leaves.push(
        <ellipse
          key={i}
          cx={0}
          cy={-r}
          rx={2.6}
          ry={r}
          fill={fill}
          stroke={INK}
          strokeWidth={0.45}
          strokeOpacity={0.55}
          transform={`rotate(${a})`}
        />
      );
    }
    return <g transform={`translate(${cx} ${cy})`}>{leaves}</g>;
  };
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={116} curve={-14} stroke="#679a58" width={2.6} />
      <Stem x={100} y={170} len={70} curve={34} stroke="#679a58" width={2.2} />
      {whorl(96, 150, 15, 7, "#5f9b52")}
      {whorl(92, 112, 14, 7, "#68a75a")}
      {whorl(90, 76, 12, 6, "#72b263")}
      {whorl(124, 128, 12, 6, "#68a75a")}
      {whorl(130, 100, 10, 6, "#72b263")}
      <circle cx={90} cy={58} r={3} fill="#eef4dc" />
      <circle cx={97} cy={54} r={2.4} fill="#eef4dc" />
      <circle cx={130} cy={86} r={2.6} fill="#eef4dc" />
    </g>
  );
}

export function ComfreyArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Leaf x={74} y={186} len={58} width={17} angle={28} fill="#3c6b39" vein="#6f9c66" />
      <Leaf x={126} y={186} len={58} width={17} angle={-28} fill="#437442" vein="#6f9c66" />
      <Leaf x={90} y={188} len={72} width={20} angle={10} fill="#4a8047" vein="#6f9c66" />
      <Leaf x={110} y={188} len={72} width={20} angle={-10} fill="#528a4e" vein="#6f9c66" />
      <Stem x={100} y={180} len={96} curve={16} stroke="#5b8250" width={4} />
      <path
        d="M110 86 Q 128 82 138 92"
        stroke="#5b8250"
        strokeWidth={2.6}
        fill="none"
      />
      <Bell cx={124} cy={92} w={12} h={16} fill="#b7a1d8" angle={12} lip="#cebde6" />
      <Bell cx={134} cy={95} w={11} h={15} fill="#a88fd0" angle={26} lip="#cebde6" />
      <Bell cx={114} cy={92} w={11} h={15} fill="#c2addf" angle={-4} lip="#d8cbeb" />
      <Bell cx={104} cy={88} w={10} h={13} fill="#b7a1d8" angle={-18} lip="#d8cbeb" />
    </g>
  );
}

export const PLANTS_A: Record<string, () => JSX.Element> = {
  angelica: AngelicaArt,
  basil: BasilArt,
  betony: BetonyArt,
  borage: BorageArt,
  burdock: BurdockArt,
  celandine: CelandineArt,
  chamomile: ChamomileArt,
  chickweed: ChickweedArt,
  cleavers: CleaversArt,
  comfrey: ComfreyArt
};

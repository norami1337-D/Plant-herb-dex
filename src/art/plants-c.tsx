import {
  INK,
  Leaf,
  ToothLeaf,
  Stem,
  Daisy,
  StarFlower,
  Spike,
  Ground
} from "./shapes";

/** Illustrations 021–030. */

export function HorehoundArt() {
  const whorl = (cx: number, cy: number, r: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={Math.cos((a * Math.PI) / 180) * r}
          cy={Math.sin((a * Math.PI) / 180) * r * 0.55}
          r={3}
          fill="#f2efe4"
          stroke={INK}
          strokeWidth={0.5}
          strokeOpacity={0.6}
        />
      ))}
    </g>
  );
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={104} curve={-4} stroke="#8a9a7c" width={4} />
      <Leaf x={94} y={162} len={34} width={19} angle={50} fill="#8aa27a" vein="#c2d1b4" />
      <Leaf x={106} y={156} len={34} width={19} angle={-52} fill="#93aa82" vein="#c2d1b4" />
      <Leaf x={95} y={126} len={30} width={17} angle={46} fill="#93aa82" vein="#c2d1b4" />
      <Leaf x={105} y={122} len={30} width={17} angle={-48} fill="#9cb28a" vein="#c2d1b4" />
      {whorl(100, 138, 12)}
      {whorl(100, 106, 11)}
      <Leaf x={97} y={96} len={24} width={13} angle={40} fill="#9cb28a" vein="#c2d1b4" />
      <Leaf x={103} y={93} len={24} width={13} angle={-42} fill="#a5ba93" vein="#c2d1b4" />
      {whorl(100, 82, 10)}
    </g>
  );
}

export function HyssopArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={88} y={184} len={100} curve={-8} stroke="#5c8a50" width={2.8} />
      <Stem x={100} y={184} len={112} curve={0} stroke="#5c8a50" width={3} />
      <Stem x={112} y={184} len={96} curve={10} stroke="#5c8a50" width={2.8} />
      {[150, 132, 114].map((y, i) => (
        <g key={i}>
          <Leaf x={86} y={y} len={20} width={4.5} angle={62} fill="#4f8544" />
          <Leaf x={90} y={y - 4} len={20} width={4.5} angle={-58} fill="#578e4b" />
          <Leaf x={98} y={y - 8} len={20} width={4.5} angle={58} fill="#578e4b" />
          <Leaf x={102} y={y - 12} len={20} width={4.5} angle={-60} fill="#5f984f" />
          <Leaf x={110} y={y - 2} len={20} width={4.5} angle={60} fill="#4f8544" />
          <Leaf x={114} y={y - 6} len={20} width={4.5} angle={-56} fill="#578e4b" />
        </g>
      ))}
      <Spike x={85} y={94} height={36} fill="#3e5fc4" buds={8} budR={4} taper={0.45} />
      <Spike x={100} y={80} height={40} fill="#4a6cd4" buds={9} budR={4.4} taper={0.45} />
      <Spike x={113} y={96} height={34} fill="#3e5fc4" buds={8} budR={3.8} taper={0.45} />
    </g>
  );
}

export function LavenderArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      {[
        [78, -14, 96],
        [90, -6, 110],
        [102, 2, 118],
        [114, 10, 104],
        [124, 18, 88]
      ].map(([x, curve, len], i) => (
        <Stem key={i} x={x} y={184} len={len} curve={curve} stroke="#7d9471" width={2.2} />
      ))}
      {[
        [70, 100],
        [86, 88],
        [102, 78],
        [118, 92],
        [132, 108]
      ].map(([x, y], i) => (
        <Spike key={i} x={x} y={y} height={30 - (i === 2 ? 0 : 4)} fill="#8a6fd0" buds={8} budR={3.6} taper={0.4} />
      ))}
      {[
        [70, 66],
        [86, 52],
        [102, 42],
        [118, 56],
        [132, 72]
      ].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={3} ry={6} fill="#a58ce0" stroke={INK} strokeWidth={0.45} strokeOpacity={0.55} />
      ))}
      <Leaf x={84} y={168} len={26} width={4} angle={50} fill="#8fa584" />
      <Leaf x={96} y={162} len={26} width={4} angle={-46} fill="#98ad8d" />
      <Leaf x={108} y={166} len={26} width={4} angle={44} fill="#8fa584" />
      <Leaf x={118} y={170} len={24} width={4} angle={-50} fill="#98ad8d" />
    </g>
  );
}

export function LemonBalmArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={98} curve={-4} stroke="#5da04c" width={3.4} />
      <ToothLeaf x={95} y={164} len={42} width={20} angle={52} fill="#63b551" teeth={6} vein="#a8e29a" />
      <ToothLeaf x={105} y={158} len={44} width={21} angle={-54} fill="#6cbf59" teeth={6} vein="#a8e29a" />
      <ToothLeaf x={96} y={130} len={38} width={18} angle={48} fill="#6cbf59" teeth={6} vein="#a8e29a" />
      <ToothLeaf x={104} y={126} len={38} width={18} angle={-50} fill="#76c962" teeth={6} vein="#a8e29a" />
      <ToothLeaf x={98} y={102} len={32} width={15} angle={42} fill="#76c962" teeth={5} vein="#b6eaa8" />
      <ToothLeaf x={102} y={99} len={32} width={15} angle={-44} fill="#80d26b" teeth={5} vein="#b6eaa8" />
      <StarFlower cx={92} cy={112} r={6} fill="#fbfaf0" centerFill="#e4ecb8" />
      <StarFlower cx={110} cy={104} r={6} fill="#fbfaf0" centerFill="#e4ecb8" rotate={16} />
      <StarFlower cx={100} cy={80} r={7} fill="#ffffff" centerFill="#e4ecb8" rotate={-8} />
    </g>
  );
}

export function MarigoldArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={92} y={184} len={92} curve={-10} stroke="#69965a" width={3.4} />
      <Stem x={110} y={184} len={74} curve={16} stroke="#69965a" width={3} />
      <Leaf x={88} y={160} len={38} width={11} angle={48} fill="#5c8f50" vein="#93bd87" />
      <Leaf x={112} y={152} len={36} width={11} angle={-48} fill="#649757" vein="#93bd87" />
      <Leaf x={92} y={130} len={32} width={10} angle={42} fill="#649757" vein="#93bd87" />
      <Daisy cx={86} cy={76} r={25} petals={18} petalFill="#f79822" centerFill="#c96a10" petalRatio={0.28} />
      <Daisy cx={86} cy={76} r={17} petals={14} petalFill="#ffb545" centerFill="#c96a10" petalRatio={0.3} rotate={10} />
      <Daisy cx={122} cy={102} r={17} petals={16} petalFill="#ffaa2e" centerFill="#d0740f" petalRatio={0.28} rotate={-8} />
      <Daisy cx={122} cy={102} r={11} petals={12} petalFill="#ffc866" centerFill="#d0740f" petalRatio={0.3} />
    </g>
  );
}

export function MarshmallowArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={112} curve={-4} stroke="#84a17c" width={4} />
      <Leaf x={94} y={160} len={42} width={22} angle={50} fill="#8fac86" vein="#c5d8bd" />
      <Leaf x={106} y={154} len={42} width={22} angle={-52} fill="#98b48e" vein="#c5d8bd" />
      <Leaf x={95} y={124} len={36} width={19} angle={46} fill="#98b48e" vein="#c5d8bd" />
      <Leaf x={105} y={120} len={36} width={19} angle={-48} fill="#a2bd97" vein="#c5d8bd" />
      <StarFlower cx={88} cy={98} r={15} fill="#f4c7d8" centerFill="#d98cae" />
      <StarFlower cx={114} cy={82} r={17} fill="#f9d4e2" centerFill="#d98cae" rotate={18} />
      <StarFlower cx={100} cy={64} r={13} fill="#f4c7d8" centerFill="#e19cba" rotate={-10} />
    </g>
  );
}

export function MugwortArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={120} curve={-2} stroke="#7a5d63" width={3.6} />
      <ToothLeaf x={92} y={160} len={44} width={16} angle={54} fill="#4e6d47" teeth={5} vein="#c3cfc0" />
      <ToothLeaf x={108} y={152} len={44} width={16} angle={-56} fill="#556e4b" teeth={5} vein="#c3cfc0" />
      <ToothLeaf x={94} y={124} len={38} width={13} angle={48} fill="#5c7550" teeth={5} vein="#c3cfc0" />
      <ToothLeaf x={106} y={120} len={38} width={13} angle={-50} fill="#637c56" teeth={5} vein="#c3cfc0" />
      <Spike x={99} y={96} height={44} fill="#a3746a" buds={11} budR={3.4} taper={0.4} />
      <Spike x={88} y={104} height={30} fill="#96685f" buds={8} budR={2.8} taper={0.4} angle={12} />
      <Spike x={110} y={102} height={30} fill="#96685f" buds={8} budR={2.8} taper={0.4} angle={-12} />
    </g>
  );
}

export function MulleinArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Leaf x={70} y={186} len={52} width={20} angle={38} fill="#93a887" vein="#cdddc2" />
      <Leaf x={130} y={186} len={52} width={20} angle={-38} fill="#9bb08e" vein="#cdddc2" />
      <Leaf x={84} y={188} len={62} width={23} angle={16} fill="#a3b795" vein="#cdddc2" />
      <Leaf x={116} y={188} len={62} width={23} angle={-16} fill="#abbf9d" vein="#cdddc2" />
      <Stem x={100} y={180} len={126} curve={0} stroke="#9aad8b" width={7} />
      <Spike x={100} y={126} height={68} fill="#e9c93e" buds={15} budR={6} taper={0.35} />
      <circle cx={97} cy={96} r={3} fill="#f7dd6d" stroke={INK} strokeWidth={0.45} strokeOpacity={0.55} />
      <circle cx={104} cy={80} r={2.6} fill="#f7dd6d" stroke={INK} strokeWidth={0.45} strokeOpacity={0.55} />
      <circle cx={98} cy={64} r={2.2} fill="#f7dd6d" stroke={INK} strokeWidth={0.45} strokeOpacity={0.55} />
    </g>
  );
}

export function NettleArt() {
  const catkin = (x: number, y: number, angle: number) => (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={i * 1.2} cy={i * 5} r={2.2 - i * 0.15} fill="#9db56e" />
      ))}
    </g>
  );
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Stem x={100} y={184} len={116} curve={-2} stroke="#47713f" width={3.6} />
      <ToothLeaf x={93} y={158} len={44} width={17} angle={56} fill="#3d6e36" teeth={7} vein="#77a86c" />
      <ToothLeaf x={107} y={150} len={44} width={17} angle={-58} fill="#44763b" teeth={7} vein="#77a86c" />
      <ToothLeaf x={94} y={120} len={38} width={15} angle={50} fill="#44763b" teeth={7} vein="#77a86c" />
      <ToothLeaf x={106} y={116} len={38} width={15} angle={-52} fill="#4b7e41" teeth={7} vein="#77a86c" />
      <ToothLeaf x={96} y={92} len={32} width={12} angle={46} fill="#4b7e41" teeth={6} vein="#84b578" />
      <ToothLeaf x={104} y={89} len={32} width={12} angle={-48} fill="#528647" teeth={6} vein="#84b578" />
      {catkin(90, 128, 30)}
      {catkin(110, 122, -34)}
      {catkin(92, 98, 36)}
      {catkin(108, 94, -38)}
      <ToothLeaf x={100} y={72} len={24} width={9} angle={0} fill="#588e4c" teeth={6} />
    </g>
  );
}

export function PlantainArt() {
  return (
    <g>
      <Ground fill="#2c4a26" />
      <Leaf x={72} y={186} len={54} width={19} angle={36} fill="#3f7a3c" vein="#82b878" />
      <Leaf x={128} y={186} len={54} width={19} angle={-36} fill="#468243" vein="#82b878" />
      <Leaf x={85} y={188} len={64} width={22} angle={16} fill="#4c8c48" vein="#82b878" />
      <Leaf x={115} y={188} len={64} width={22} angle={-16} fill="#53944e" vein="#82b878" />
      <Leaf x={100} y={190} len={70} width={24} angle={0} fill="#5a9c54" vein="#8fc584" />
      <Stem x={88} y={182} len={98} curve={-10} stroke="#7cab6a" width={2.8} />
      <Stem x={112} y={182} len={108} curve={10} stroke="#7cab6a" width={2.8} />
      <ellipse cx={83} cy={72} rx={5} ry={20} fill="#8d7d5c" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
      <ellipse cx={83} cy={64} rx={6.4} ry={10} fill="#b0a17c" opacity={0.85} stroke={INK} strokeWidth={0.5} strokeOpacity={0.55} />
      <ellipse cx={118} cy={62} rx={5} ry={22} fill="#8d7d5c" stroke={INK} strokeWidth={0.6} strokeOpacity={0.6} />
      <ellipse cx={118} cy={52} rx={6.4} ry={11} fill="#b0a17c" opacity={0.85} stroke={INK} strokeWidth={0.5} strokeOpacity={0.55} />
    </g>
  );
}

export const PLANTS_C: Record<string, () => JSX.Element> = {
  horehound: HorehoundArt,
  hyssop: HyssopArt,
  lavender: LavenderArt,
  "lemon-balm": LemonBalmArt,
  marigold: MarigoldArt,
  marshmallow: MarshmallowArt,
  mugwort: MugwortArt,
  mullein: MulleinArt,
  nettle: NettleArt,
  plantain: PlantainArt
};

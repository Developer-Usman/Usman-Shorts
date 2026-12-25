import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Baby, BigArm, Bricks, Card, INK, ink, Lamp, Lights, Mala, P2, Person, Plait, Plate, Scissors, Steam, Tea, Trunk, Tumbler, Who } from "./Art";
import mouths from "./mouth.json";

const ez = (f: number, a: number, b: number, x: number, y: number, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
type Cam = [number, number, number];
/** Painted place behind, inked people in front. The camera glides from one framing to the next; `push` = frames in which it moves. */
const Shot: React.FC<{ bg: string; from: Cam; to: Cam; push?: [number, number]; bz?: number; bx?: number; by?: number; blur?: number; night?: [number, number, number]; children: React.ReactNode }> = ({ bg, from, to, push, bz = 1, bx = 0, by = 0, blur = 1.5, night, children }) => {
  const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig();
  const k = push ? ez(f, push[0], push[1], 0, 0.86) + 0.14 * (f / n) : f / n, v = from.map((a, i) => a + (to[i] - a) * k);
  const d = 0.55, z = 1 + (v[2] - 1) * d, fl = 1 + Math.sin(f * 0.9) * 0.025 + Math.sin(f * 2.3) * 0.015;
  return <AbsoluteFill style={{ backgroundColor: "#2b1a12", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z}) translate(${-v[0] * d}px, ${-v[1] * d}px)` }}><Img src={staticFile(`bg-${bg}.webp`)} style={{ position: "absolute", left: -210, top: -290, width: 1500, height: 2500, maxWidth: "none", transform: `translate(${bx}px, ${by}px) scale(${bz})` }} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${v[2].toFixed(4)}) translate(${(-540 - v[0]).toFixed(2)} ${(-960 - v[1]).toFixed(2)})`}>{children}</g></svg>
    {night ? <><AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(circle ${night[2] * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, #fff3dc 0, #f4d6ae 26%, #d9b492 52%, #b2917a 78%, #99806e 100%)` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle ${night[2] * 0.42 * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, rgba(255,190,110,.6), rgba(255,155,80,.18) 45%, transparent)` }} /></> : null}
  </AbsoluteFill>;
};
type S = React.FC<{ start: number }>;
const M = mouths as number[];
const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const out = Easing.out(Easing.cubic);
const wave = (f: number, k = 0.12, o = 0) => Math.sin(f * k + o);
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;

/** Shop counter: top edge at y, brass boiler on the left, glasses in a row. */
const Counter: React.FC<{ f: number; y: number }> = ({ f, y }) => <g><path d={`M150 ${y} H930 V${y + 620} H150Z`} fill="#8a4f30" {...ink(9)} /><path d={`M118 ${y - 34} H962 V${y + 22} H118Z`} fill="#b57d4c" {...ink(8)} />{[280, 410, 540, 670, 800].map((x) => <path key={x} d={`M${x} ${y + 26} V${y + 616}`} {...ink(5)} opacity=".5" />)}<path d={`M150 ${y + 24} H930 V${y + 80} H150Z`} fill={INK} opacity=".25" />
  <g transform={`translate(262 ${y - 34})`}><path d="M-84 0 V-180 Q-84 -236 0 -240 Q84 -236 84 -180 V0Z" fill="#c08a3e" {...ink(8)} /><path d="M-80 -4 V-180 Q-78 -226 -30 -236 Q-52 -120 -44 -4Z" fill="#7d5522" opacity=".7" /><path d="M-84 -150 H84 M-84 -40 H84" {...ink(5)} /><path d="M50 -170 V-60" stroke="#ecd193" strokeWidth="9" strokeLinecap="round" /><path d="M-30 -240 Q0 -276 30 -240" fill="#c08a3e" {...ink(7)} /><path d="M84 -70 H124 V-44" fill="none" {...ink(15)} /><g transform="translate(0 -262)"><Steam f={f} s={0.5} o={0.45} /></g></g>
  {[600, 690, 780, 870].map((x) => <g key={x} transform={`translate(${x} ${y - 34}) scale(.82)`}><Tea /></g>)}</g>;
/** A customer with a glass: drinks, lowers it, nods. */
const Guest: React.FC<{ who: Who; x: number; y: number; s: number; flip?: boolean; f: number; o: number }> = ({ who, x, y, s, flip, f, o }) => { const d = Math.max(0, Math.sin(f * 0.13 + o)), h: P2 = [96 + d * 8, -560 - d * 150]; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Person who={who} lid={lid(f, 8 + Math.round(o * 9), 0.2 + d * 0.35)} look={0.7} mood={o % 2 < 1 ? "smile" : "calm"} mouth={d < 0.1 ? Math.max(0, Math.sin(f * 0.7 + o)) * 0.4 : 0} nod={3 - d * 9} lean={2} near={h} nearTurn={-10} prop={<g transform={`rotate(${flip ? 0 : 0}) translate(34 34)`}><g transform="rotate(62)"><Tea full={0.8} /></g></g>} /></g>; };

/** 1. Everybody's Master: he pulls the tea in a long arc, the men drink. */
export const Master: S = () => {
  const f = useCurrentFrame(), p = 0.5 - 0.5 * Math.cos(f * 0.21 + 1.1), n: P2 = [138 + p * 22, -690 - p * 215], q: P2 = [250, -530 + p * 40];
  const a: P2 = [n[0] + 78, n[1] - 6], b: P2 = [q[0] + 42, q[1] - 70];
  return <Shot bg="teashop" from={[0, 40, 1]} to={[10, -30, 1.24]}>
    <Guest who="g5" x={90} y={1620} s={0.86} f={f} o={2.6} /><Guest who="g3" x={985} y={1620} s={0.86} flip f={f} o={0.4} /><Guest who="g6" x={262} y={1600} s={0.86} f={f} o={4.2} />
    <g transform="translate(500 1850) scale(1.16)">
      <Person who="master" lid={lid(f, 30, 0.22)} look={0.6} lookY={0.35 - p * 0.5} mood="smile" nod={2 - p * 5} near={n} nearHand="fist" nearTurn={-6} far={q} farHand="fist" />
      <g transform="scale(.95)"><path d={`M${a[0]} ${a[1]} Q${a[0] + 26} ${(a[1] + b[1]) / 2 - 60} ${b[0]} ${b[1] + 60}`} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} Q${a[0] + 26} ${(a[1] + b[1]) / 2 - 60} ${b[0]} ${b[1] + 60}`} fill="none" stroke="#c98a52" strokeWidth="12" strokeLinecap="round" /><g transform={`translate(${a[0] - 6} ${a[1] - 4}) rotate(${104 + p * 10})`}><Tumbler /></g><g transform={`translate(${b[0]} ${b[1] + 96}) scale(1.05)`}><Tea full={0.35 + 0.6 * Math.min(1, f / 50)} /></g></g>
    </g>
    <Counter f={f} y={1430} />
    <Guest who="g1" x={40} y={1900} s={1.02} f={f} o={0.9} /><Guest who="g4" x={1050} y={1900} s={1.04} flip f={f} o={4.4} />
  </Shot>;
};
/** 2. A careful glance: nobody must know. */
export const Glance: S = () => {
  const f = useCurrentFrame(), g = ez(f, 5, 13, 0, 1) - ez(f, 27, 36, 0, 1);
  return <Shot bg="teashop" bz={1.5} bx={-60} by={160} blur={6} from={[-10, 20, 1]} to={[16, -40, 1.22]}>
    <g style={{ filter: "blur(4px)" }}><Guest who="g2" x={960} y={1980} s={1.25} flip f={f} o={1.8} /><Guest who="g1" x={70} y={2000} s={1.25} f={f} o={0.2} /></g>
    <g transform="translate(520 2760) scale(2.5)"><Person who="master" lid={lid(f, 22, 0.24 + g * 0.1)} look={0.7 - g * 1.6} lookY={0.1} brow={g > 0.4 ? "worry" : "calm"} mood={g > 0.4 ? "calm" : "smile"} nod={3 + g * 4 + breathe(f)} lean={g * -2} near={[-6 + g * 22, -520 - g * 96]} nearHand="fist" nearTurn={-16} /></g>
  </Shot>;
};
/** 3. The shadow on the wall tells the truth: a woman with a baby. */
export const Shadow: S = () => {
  const f = useCurrentFrame(), k = ez(f, 0, 9, 0.25, 1), r = Math.sin(f * 0.2) * 4;
  return <Shot bg="wall" from={[20, -20, 1]} to={[-24, 10, 1.17]} night={[830, 1230, 1650]}>
    <g opacity={k * 0.74} style={{ filter: "brightness(0) blur(5px)" }} transform={`translate(${330 - r * 2} ${1700 - f}) scale(1.42)`}><Person who="ma" noShadow lid={0.7} mood="smile" nod={12 + r * 0.5} near={[190, -500 + r]} nearHand="flat" far={[230, -540]} /><g transform={`translate(262 ${-592 + r * 2}) rotate(${-14 + r}) scale(.92)`}><Baby up={0.5 + Math.sin(f * 0.3) * 0.5} /></g></g>
    <g transform="translate(868 1800) scale(-.86 .86)"><Person who="master" lid={0.55} look={0.4} lookY={0.7} mood="smile" nod={10 + r * 0.5} near={[150, -520 + r]} nearHand="flat" far={[180, -560]} farHand="flat" /></g>
    <g transform="translate(596 1640) scale(1.15)"><path d="M-110 14 H110 V300 H-110Z" fill="#6b4028" {...ink(8)} /><path d="M-134 8 H134 V44 H-134Z" fill="#8f5a38" {...ink(7)} /><Lamp f={f} /></g>
  </Shot>;
};

/** 4. "Master! One more tea!" */
export const OneMore: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), u = ez(f, 0, 9, 0, 1, out), s = wave(f, 0.5) * 14 * u;
  return <Shot bg="teashop" bz={1.12} from={[0, 30, 1]} to={[-10, -10, 1.17]}>
    <g transform="translate(270 1830) scale(1.02)"><Person who="master" lid={lid(f, 30)} look={0.8} mood="smile" brow={f > 12 ? "up" : "calm"} nod={-4 * u} near={[60, -560]} far={[150, -500]} farHand="open" /></g>
    <Guest who="g6" x={560} y={1800} s={0.94} flip f={f} o={3.4} />
    <path d="M-200 1500 H560 V2200 H-200Z" fill="#8a4f30" {...ink(9)} /><path d="M-200 1462 H596 V1520 H-200Z" fill="#b57d4c" {...ink(8)} />{[60, 160, 440].map((x) => <g key={x} transform={`translate(${x} 1464)`}><Tea /></g>)}
    <g transform="translate(850 2290) scale(-1.6 1.6)"><Person who="g4" lid={0.12} look={0.8} brow="up" mood="smile" mouth={Math.max(m, 0.02)} nod={-6 - m * 5} lean={3} near={[-30, -440]} far={[170 + s, -640 - u * 285]} farTurn={-14} farProp={<g transform="translate(34 30) rotate(70) scale(1.1)"><Tea full={0} /></g>} /></g>
  </Shot>;
};
/** 5. Thirty-six years earlier: a village lit for a wedding. */
export const Village: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="village" from={[-70, 60, 1.08]} to={[70, 20, 1.2]} night={[540, 900, 1750]}>
    {(["aurat", "g3", "w1", "jawan", "g1"] as Who[]).map((w, i) => <g key={i} transform={`translate(${120 + i * 215 + f * 1.5} ${1500 + (i % 2) * 26}) scale(.72)`}><Person who={w} walk={f * 0.28 + i * 1.7} mood="smile" lid={0.25} /></g>)}
    <g transform={`translate(${180 + f * 3.4} 1800) scale(1.05)`}><Person who="bacha" pose="run" walk={f * 0.5} mood="smile" mouth={0.3} /></g><g transform={`translate(${-60 + f * 3.4} 1770) scale(1.05)`}><Person who="beti" pose="run" walk={f * 0.5 + 2} mood="smile" mouth={0.4} /></g>
    <Lights a={[-200, 300]} b={[1300, 260]} sag={150} f={f} n={13} /><Lights a={[-200, 480]} b={[1300, 520]} sag={95} f={f + 5} n={15} />
  </Shot>;
};
/** 6. A bride of twenty. */
export const Bride: S = () => {
  const f = useCurrentFrame(), u = ez(f, 6, 18, 0, 1);
  return <Shot bg="village" bz={1.6} by={140} blur={6} from={[0, 10, 1]} to={[10, -40, 1.18]} night={[420, 620, 1700]}>
    <Lights a={[-200, 260]} b={[1300, 230]} sag={90} f={f} n={9} />
    <g style={{ filter: "blur(2px)" }} transform="translate(900 2750) scale(-2.2 2.2)"><Person who="dulha" lid={0.4} look={0.5} lookY={0.2} mood="smile" nod={3 + breathe(f)} /></g>
    <g transform="translate(400 2700) scale(2.45)"><Person who="dulhan" lid={lid(f, 30, 0.75 - u * 0.55)} look={u * 0.8} lookY={0.8 - u} mood="smile" nod={13 - u * 14} near={[64, -520 - u * 40]} nearHand="flat" nearTurn={-24} /></g>
  </Shot>;
};
/** 7. The garland withers. */
export const Garland: S = () => {
  const f = useCurrentFrame(), k = ez(f, 6, 40, 0, 1);
  return <Shot bg="wall" from={[0, -40, 1]} to={[0, 30, 1.2]} night={[640, 900, 1500 - k * 420]}>
    <path d="M540 470 L520 430" {...ink(12)} /><g style={{ filter: "brightness(0) blur(9px)" }} opacity=".3" transform="translate(500 520) scale(1.18)"><Mala /></g><g transform={`translate(540 480) rotate(${wave(f, 0.17) * 3.4}) scale(1.18)`}><Mala fade={k} /></g>
    {Array.from({ length: 9 }, (_, i) => { const t = f - 3 - i * 4; return t > 0 ? <path key={i} transform={`translate(${430 + ((i * 97) % 230) + Math.sin(t * 0.22 + i) * 34} ${880 + t * 21}) rotate(${t * 11 + i * 40})`} d="M-26 0 Q0 -24 26 0 Q0 22 -26 0Z" fill={i % 2 ? "#d98a2e" : "#e9d9b2"} {...ink(4)} /> : null; })}
  </Shot>;
};
/** 8. His heart stops. */
export const Heart: S = () => {
  const f = useCurrentFrame(), k = ez(f, 2, 14, 0, 1), d = ez(f, 16, 25, 0, 1, Easing.in(Easing.quad)), down = f >= 20, r = ez(f, 12, 30, 0, 1);
  return <Shot bg="home" from={[0, 40, 1]} to={[20, 130, 1.24]}>
    <g transform={`translate(${170 + r * 70} 1740) scale(1.1)`}><Person who="dulhan" walk={f < 30 ? f * 0.4 : 1.4} lid={0.05} look={0.8} lookY={d * 0.6} brow="worry" mood="sad" mouth={0.2 + r * 0.45} lean={r * 10} near={[60 + r * 130, -520 - r * 90]} nearHand="open" far={[90 + r * 130, -500 - r * 60]} farHand="open" /></g>
    <g transform={`translate(${700 - ez(f, 12, 21, 0, 110)} ${1760 + (down ? 0 : d * 60)}) scale(1.14)`}><Person who="pati" pose={down ? "kneel" : "stand"} lid={down ? 0.95 : 0.1 + k * 0.5} brow="worry" mood="sad" mouth={0.3 * k} lean={down ? 6 + ez(f, 20, 34, 0, 10) : k * 8} nod={down ? ez(f, 20, 36, 6, 24) : k * 9} near={[-60 + k * 90, -430 - k * 168]} nearTurn={-20 * k} far={[120, -470 - k * 60]} farHand="open" /></g>
    <g transform={`translate(${890 + f * 1.2} ${Math.min(1740, 1380 + Math.max(0, f - 10) ** 2 * 1.9)}) rotate(${Math.min(96, Math.max(0, f - 10) * 8)}) scale(.9)`}><Tumbler /></g>
  </Shot>;
};
/** 9. She is carrying his child. */
export const Carrying: S = () => {
  const f = useCurrentFrame(), h = ez(f, 3, 14, 0, 1);
  return <Shot bg="hut" bz={1.1} by={40} from={[0, 60, 1]} to={[-20, 10, 1.22]} night={[800, 1330, 1450]}>
    <g transform="translate(440 1800) scale(1.45)"><Person who="wid" belly={1} lid={lid(f, 26, 0.45)} look={0.5} lookY={0.9} brow="worry" mood="sad" tear={f > 12 ? Math.min(0.99, (f - 12) / 30) : 0} nod={8 + h * 7} near={[20 + h * 62, -450 - h * 78]} nearHand="flat" nearTurn={34} far={[104, -440]} farHand="flat" farTurn={-10} /></g>
    <g transform="translate(850 1540) scale(1.2)"><path d="M-110 14 H110 V340 H-110Z" fill="#6b4028" {...ink(8)} /><path d="M-134 8 H134 V44 H-134Z" fill="#8f5a38" {...ink(7)} /><Lamp f={f} /></g>
  </Shot>;
};
/** 10. "I will not marry again." */
export const NotAgain: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), u = ez(f, 0, 7, 0, 1, out), sh = wave(f, 0.42) * 4 * ez(f, 8, 14, 0, 1);
  return <Shot bg="home" bz={1.2} bx={-40} by={60} from={[20, 30, 1]} to={[-16, -10, 1.2]}>
    <g transform="translate(20 1900) scale(1.2)"><Person who="w1" lid={0.25} look={0.8} brow="worry" nod={4 + breathe(f)} arms="chest" /></g><g transform={`translate(${250 - u * 26} 1950) scale(1.28)`}><Person who="g6" lid={lid(f, 26, 0.2)} look={0.8} brow={f > 10 ? "up" : "stern"} lean={-u * 4} near={[130 - u * 40, -540 + u * 30]} nearHand="open" far={[170 - u * 50, -520]} farHand="open" /></g>
    <g transform="translate(790 2140) scale(-1.56 1.56)"><Person who="wid" lid={lid(f, 34, 0.16)} look={0.7} brow="stern" mouth={m} nod={-2 + sh + m * 3} near={[60 + u * 110, -560 - u * 160]} nearHand="open" nearTurn={-44} far={[60, -520]} /></g>
  </Shot>;
};
/** 11. She goes to work, the baby on her arm. */
export const Goes: S = () => {
  const f = useCurrentFrame(), w = f * 0.3;
  return <Shot bg="road" from={[-40, 70, 1.04]} to={[50, 40, 1.22]}>
    <g transform={`translate(${380 + f * 4.4} 1800) scale(1.22)`}><Person who="wid" walk={w} lid={0.25} look={0.6} nod={2} lean={3} near={[104, -520]} nearHand="flat" far={[150, -500]} /><g transform={`translate(190 ${-548 + Math.sin(w * 2) * 5}) rotate(-12) scale(.62)`}><Baby up={0.4} /></g></g>
  </Shot>;
};
/** 12. Building sites. */
export const Sites: S = () => {
  const f = useCurrentFrame(), w = f * 0.32, b = Math.abs(Math.sin(w)) * 7;
  return <Shot bg="site" from={[-20, 30, 1]} to={[30, 10, 1.16]}>
    <g transform={`translate(${900 - f * 3} 1560) scale(-.86 .86)`}><Person who="g1" walk={w} lid={0.3} near={[-20, -1040]} nearBend={-1} /><g transform="translate(0 -1008) scale(.8)"><Bricks /></g></g>
    <g transform={`translate(${380 + f * 5} 1860) scale(1.32)`}><Person who="wid" walk={w} lid={0.4} brow="worry" nod={-2} near={[-80, -1000]} nearBend={-1} nearHand="flat" nearTurn={60} far={[110, -430]} /><g transform={`translate(-22 ${-978 + b}) scale(1.05)`}><Bricks /></g></g>
  </Shot>;
};
/** 13. Hotels: scrubbing a brass pot. */
export const Hotels: S = () => {
  const f = useCurrentFrame(), a = f * 0.75;
  return <Shot bg="table" from={[0, 0, 1]} to={[20, 20, 1.2]} blur={2}>
    <ellipse cx="560" cy="1090" rx="440" ry="430" fill="#1f0f08" opacity=".35" /><circle cx="540" cy="1050" r="420" fill="#c08a3e" {...ink(12)} /><circle cx="540" cy="1050" r="350" fill="#8a5f28" {...ink(8)} /><path d="M260 900 A320 320 0 0 1 560 740" fill="none" stroke="#ecd193" strokeWidth="18" strokeLinecap="round" />
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={540 + Math.cos(i * 2.1 + a * 0.2) * (70 + (i * 37) % 220)} cy={1080 + Math.sin(i * 2.1 + a * 0.2) * (60 + (i * 53) % 210)} r={14 + (i * 7) % 26} fill="#f1e9d6" opacity=".72" {...ink(3)} />)}
    <g transform={`translate(${650 + Math.cos(a) * 110} ${1080 + Math.sin(a) * 84}) rotate(38) scale(1.35)`}><path d="M-120 10 Q0 -40 120 10 L104 96 Q0 130 -104 96Z" fill="#a8472f" {...ink(8)} /><BigArm who="wid" /></g><g transform="translate(196 1120) rotate(-52) scale(1.25)"><BigArm who="wid" /></g>
  </Shot>;
};
/** 14. Tea shops: a tray of glasses. */
export const TeaShops: S = () => {
  const f = useCurrentFrame(), w = f * 0.32;
  return <Shot bg="teashop" from={[30, 60, 1.05]} to={[-30, 40, 1.2]}>
    <Guest who="g3" x={170} y={1690} s={0.95} f={f} o={1} /><Guest who="g2" x={20} y={1720} s={0.95} f={f} o={3} />
    <g transform={`translate(${800 - f * 5} 1880) scale(-1.36 1.36)`}><Person who="wid" walk={w} lid={0.5} lookY={0.8} look={0.4} nod={8} near={[130, -560]} nearHand="flat" far={[210, -560]} farHand="flat" /><g transform="translate(200 -574)">{[-80, 0, 80].map((x) => <g key={x} transform={`translate(${x} -6) scale(.86)`}><Tea /></g>)}<path d="M-150 -10 H150 L128 16 H-128Z" fill="#a9a08d" {...ink(6)} /></g></g>
  </Shot>;
};
/** 15. Men's shadows close in on her. Nothing more is shown. */
export const Harass: S = () => {
  const f = useCurrentFrame(), k = ez(f, 0, 44, 0, 1), sh = (w: Who, x: number, s: number, flip: number, n: P2) => <g transform={`translate(${x} 1730) scale(${s * flip} ${s})`}><Person who={w} noShadow lean={6 + k * 6} nod={8} near={n} nearHand="open" /></g>;
  return <Shot bg="lane" bz={1.1} from={[0, 40, 1]} to={[0, 110, 1.3]} night={[540, 1420, 1600 - k * 150]}>
    <g opacity={0.5 + k * 0.2} style={{ filter: "brightness(0) blur(6px)" }}>{sh("g1", -30 + k * 120, 1.3, 1, [150 + k * 60, -600])}{sh("g5", 1110 - k * 120, 1.34, -1, [140 + k * 70, -640])}</g>
    <g transform={`translate(540 1800) scale(${0.98 - k * 0.03})`}><Person who="wid" lid={0.15 + k * 0.2} look={wave(f, 0.3) * 0.9} brow="worry" mood="sad" nod={5 + k * 8} lean={-k * 4} near={[20 + k * 30, -540 - k * 90]} nearTurn={-20} far={[60 + k * 30, -520 - k * 60]} /></g>
  </Shot>;
};
/** 16. If she stays home. */
export const StaysHome: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="hut" from={[0, 200, 1.15]} to={[10, 170, 1.32]} night={[300, 1430, 1350]}>
    <g transform="translate(1130 1730) scale(1.2)"><Person who="beti" pose="lie" lid={1} mood="sad" /></g>
    <g transform="translate(300 1650) scale(1.2)"><Person who="wid" pose="floor" lid={lid(f, 18, 0.4)} look={0.7} lookY={ez(f, 4, 14, 0.8, -0.2)} brow="worry" mood="sad" nod={ez(f, 4, 16, 15, 2)} arms="think" /></g>
    <g transform="translate(110 1500) scale(.9)"><path d="M-90 14 H90 V190 H-90Z" fill="#6b4028" {...ink(8)} /><Lamp f={f} /></g>
  </Shot>;
};
/** 17. Who feeds her little girl? */
export const EmptyPlate: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 9, 0, 1, out);
  return <Shot bg="hut" bz={1.5} by={120} blur={5} from={[0, 30, 1]} to={[10, -30, 1.2]} night={[260, 900, 1500]}>
    <g transform="translate(430 2470) scale(3.3)"><Person who="beti" lid={lid(f, 22, 0.05)} look={0.5} lookY={-0.6} brow="worry" mood="sad" nod={-8 + breathe(f)} near={[70 + u * 60, -480 - u * 30]} nearHand="flat" nearTurn={-10} far={[170 + u * 40, -480 - u * 30]} farHand="flat" /></g>
    <g transform={`translate(${690 + u * 40} ${1650 - u * 96}) rotate(${wave(f, 0.2) * 3}) scale(1.5)`}><Plate /></g>
  </Shot>;
};
/** Waves that run up the sand. */
const Surf: React.FC<{ f: number; y: number }> = ({ f, y }) => <g>{[0, 1, 2].map((i) => { const k = wave(f, 0.07, i * 1.9) * 34; return <path key={i} d={`M-300 ${y - i * 74 + k} Q0 ${y - 44 - i * 74 + k} ${430 - i * 20} ${y - 22 - i * 74 + k * 0.5}`} fill="none" stroke="#f6ead0" strokeWidth={20 - i * 5} strokeLinecap="round" opacity={0.8 - i * 0.2} />; })}</g>;
/** 18. The temple by the sea. */
export const TempleSea: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="temple" from={[0, -60, 1]} to={[60, 60, 1.24]}>
    <Surf f={f} y={1330} /><g transform={`translate(${190 + f * 4.4} 1640) scale(.7)`}><Person who="wid" walk={f * 0.27} lid={0.2} look={0.7} lookY={-0.5} nod={-5} near={[70, -560]} /></g>
  </Shot>;
};
/** 19. The plait falls. */
export const Cuts: S = () => {
  const f = useCurrentFrame(), o = f < 9 ? 1 - ez(f, 2, 9, 0, 0.45) : ez(f, 9, 13, 0.55, 0, Easing.in(Easing.quad)), t = Math.max(0, f - 12);
  return <Shot bg="temple" bz={2.1} bx={-420} by={-220} blur={7} from={[0, 0, 1.02]} to={[0, 40, 1.17]}>
    <path d="M250 -200 Q230 260 410 360 Q540 420 670 360 Q850 260 830 -200Z" fill="#2b1e19" {...ink(10)} /><path d="M370 -100 Q360 200 480 340 M700 -100 Q720 200 600 340" fill="none" stroke="#7d6a5c" strokeWidth="8" strokeLinecap="round" /><g transform="translate(540 380) scale(1.25)"><Plait n={4} /></g>
    <g transform={`translate(${540 + t * 5} ${762 + t * t * 2.6}) rotate(${t * 2.4}) scale(1.25)`}><Plait n={6} ribbon /></g>
    <g transform={`translate(${800 + (1 - o) * 10} 830) rotate(-84) scale(.86)`}><Scissors open={o} /></g><g transform="translate(1010 850) rotate(74) scale(1.35)"><BigArm who="wid" /></g>
    {t > 0 && t < 18 ? Array.from({ length: 12 }, (_, i) => <path key={i} transform={`translate(${470 + i * 13 + Math.sin(i * 5) * t * 5} ${800 + t * (9 + (i * 5) % 11)}) rotate(${i * 37 + t * 9})`} d="M0 -26 Q12 0 0 26" fill="none" {...ink(6)} />) : null}
  </Shot>;
};
/** 20. A shirt and a lungi. */
export const Shirt: S = () => {
  const f = useCurrentFrame(), k = (f % 14) / 14, step = Math.floor(f / 14), y = -655 + step * 66 + ez(k, 0.6, 1, 0, 1) * 66;
  return <Shot bg="temple" bz={1.35} bx={-130} by={60} blur={3.5} from={[0, 60, 1.08]} to={[0, 0, 1.02]}>
    <g transform="translate(500 2200) scale(1.72)"><Person who="mid" lid={0.5} look={0.3} lookY={0.9} nod={12 - ez(f, 28, 40, 0, 12)} brow={f > 30 ? "stern" : "calm"} near={[24 + wave(f, 0.9) * 7, y]} nearTurn={-20} far={[108 - wave(f, 0.9) * 7, y + 8]} farBend={1} /></g>
  </Shot>;
};
/** 21. A new face in the water. */
export const Water: S = () => {
  const f = useCurrentFrame(), r = Math.exp(-f / 13);
  return <Shot bg="sea" from={[0, 0, 1]} to={[0, -30, 1.18]}>
    <rect x="-300" y="-300" width="1700" height="2600" fill="#4d6b66" /><ellipse cx="540" cy="800" rx="620" ry="760" fill="#d9b173" opacity=".42" />
    <g opacity=".84" style={{ filter: `blur(${1 + r * 5}px)` }} transform={`translate(${520 + wave(f, 0.8) * 26 * r} 2560) skewX(${wave(f, 0.55) * 6 * r + wave(f, 0.14) * 0.9}) scale(${2.35 + wave(f, 0.5) * 0.07 * r} 2.35)`}><Person who="mid" noShadow lid={lid(f, 22, 0.14)} look={0.2} lookY={0.2} brow="stern" /></g>
    {[0, 1, 2, 3, 4].map((i) => { const q = ((f + i * 14) % 70) / 70; return <ellipse key={i} cx="540" cy="1050" rx={90 + q * 760} ry={34 + q * 330} fill="none" stroke="#e9dcb8" strokeWidth={13 * (1 - q)} opacity={0.6 * (1 - q)} />; })}
    <path d="M-300 1700 Q200 1610 540 1690 T1400 1650 V2400 H-300Z" fill="#7d6040" {...ink(10)} /><path d="M-300 1760 Q200 1690 540 1760 T1400 1720" fill="none" {...ink(5)} opacity=".4" />
  </Shot>;
};
/** 22. Muthu. */
export const Muthu: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 9, 0, 1, out);
  return <Shot bg="temple" bz={1.4} bx={260} by={150} blur={6} from={[0, 40, 1]} to={[0, -30, 1.17]}>
    <g transform="translate(470 2720) scale(2.55)"><Person who="mid" lid={0.42 - u * 0.26} look={0.7} lookY={0.4 - u * 0.5} brow="stern" nod={12 - u * 17} lean={-u * 2} arms="belt" /></g>
  </Shot>;
};
/** 23. On the men's side of the bus. */
export const BusRide: S = () => {
  const f = useCurrentFrame(), j = (o: number) => Math.sin(f * 0.75 + o) * 6 + Math.sin(f * 1.6 + o) * 3, look = ez(f, 12, 18, 0.6, -0.8) + ez(f, 30, 36, 0, 1.4);
  const seat = (x: number, y: number) => <g><path d={`M${x - 190} ${y - 560} Q${x - 206} ${y - 610} ${x - 150} ${y - 610} H${x - 120} V${y - 200} H${x - 190}Z`} fill="#7d3440" {...ink(8)} /><path d={`M${x - 190} ${y - 250} H${x + 130} V${y - 170} H${x - 190}Z`} fill="#8d3a2f" {...ink(8)} /><path d={`M${x - 150} ${y - 170} V${y + 10} M${x + 100} ${y - 170} V${y + 10}`} {...ink(16)} /></g>;
  return <Shot bg="bus" from={[-10, 30, 1.04]} to={[20, 70, 1.24]}><g transform={`translate(0 ${j(0) * 0.5})`}>
    {(["g2", "g3", "g5"] as Who[]).map((w, i) => <g key={w}>{seat(110 + i * 400, 1560)}<g transform={`translate(${110 + i * 400} ${1560 + j(i) * 0.8}) scale(.9)`}><Person who={w} pose="sit" lid={i === 1 ? 1 : 0.25} nod={i === 1 ? 12 + j(1) * 0.5 : 3} near={[120, -470]} /></g></g>)}
    {(["g1", "mid", "g4"] as Who[]).map((w, i) => { const me = i === 1; return <g key={w}>{seat(120 + i * 400, 1900)}<g transform={`translate(${120 + i * 400} ${1900 + j(i + 3)}) scale(1.12)`}><Person who={w} pose="sit" lid={me ? lid(f, 26, 0.2) : 0.3} look={me ? look : 0.6} brow={me && f > 12 && f < 32 ? "worry" : "calm"} nod={me ? 4 + look * -4 : j(i) * 0.4} near={me ? [96, -500] : [130, -450]} far={me ? [150, -470] : [160, -440]} mouth={i === 2 ? Math.max(0, wave(f, 0.7)) * 0.4 : 0} mood={i === 2 ? "smile" : "calm"} /></g></g>; })}
    <path d={`M${-200 + ((f * 62) % 1700)} -300 h120 L${100 + ((f * 62) % 1700)} 2300 h-220Z`} fill="#fff0c8" opacity=".13" /></g>
  </Shot>;
};
/** 24. She paints walls. */
export const Paints: S = () => {
  const f = useCurrentFrame(), y = 800 + Math.cos(f * 0.3) * 230, px = 300 + f * 5, x = px + 270;
  return <Shot bg="wall" from={[0, 40, 1]} to={[30, 10, 1.17]}>
    <path d={`M-300 480 H${x - 130} L${x - 118} 760 L${x - 134} 1120 H-300Z`} fill="#5f8790" /><path d={`M${x - 140} ${Math.min(y, 540)} H${x + 10} V${y} H${x - 140}Z`} fill="#6b969f" />{[40, 170, 300].map((q) => <path key={q} d={`M${q} 510 V1100`} stroke="#7ea4aa" strokeWidth="10" opacity=".5" />)}
    <g transform={`translate(${px} 1860) scale(1.28)`}><Person who="mid" walk={f * 0.12} lid={0.25} look={0.7} lookY={(y - 800) / 400} nod={(y - 800) / 30} near={[135, (y + 165 - 1860) / 1.216]} far={[130, -480]} /></g>
    <path d={`M${x - 110} ${y + 290} L${x - 66} ${y + 40}`} {...ink(24)} /><path d={`M${x - 110} ${y + 290} L${x - 66} ${y + 40}`} stroke="#8f5a38" strokeWidth="13" /><rect x={x - 150} y={y - 40} width="170" height="84" rx="20" fill="#7ea4aa" {...ink(8)} />
    <g transform="translate(880 1800)"><path d="M-90 -170 H90 L72 20 H-72Z" fill="#a9a08d" {...ink(9)} /><ellipse cy="-170" rx="90" ry="24" fill="#6b969f" {...ink(7)} /></g>
  </Shot>;
};
/** 25. She pours tea. */
export const Pours: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 20, 0, 1), top = 640 - u * 110;
  return <Shot bg="teashop" bz={1.8} bx={120} by={60} blur={7} from={[0, 20, 1]} to={[0, 60, 1.2]}>
    <path d={`M604 ${top + 40} C640 ${top + 200} 566 ${top + 380} 548 1310`} fill="none" stroke={INK} strokeWidth="50" strokeLinecap="round" /><path d={`M604 ${top + 40} C640 ${top + 200} 566 ${top + 380} 548 1310`} fill="none" stroke="#c98a52" strokeWidth="33" strokeLinecap="round" /><path d={`M596 ${top + 60} C628 ${top + 210} 556 ${top + 390} 540 1290`} fill="none" stroke="#e6c598" strokeWidth="8" strokeDasharray="90 60" strokeDashoffset={-f * 40} strokeLinecap="round" />
    <g transform={`translate(590 ${top}) rotate(${112 + u * 6}) scale(2.5)`}><Tumbler /></g><g transform={`translate(330 ${top - 110}) rotate(-64) scale(1.3)`}><BigArm who="mid" /></g>
    <g transform="translate(548 1590) scale(3.1)"><Tea full={0.25 + 0.7 * u} /></g><g transform="translate(800 1560) rotate(66) scale(1.3)"><BigArm who="mid" /></g>
    <path d="M-300 1592 H1400 V2300 H-300Z" fill="#8a4f30" {...ink(10)} />
  </Shot>;
};
/** 26. Parotta dough. */
export const Dough: S = () => {
  const f = useCurrentFrame(), k = Math.max(0, Math.sin(f * 0.52)), h = Math.max(0, Math.sin(f * 0.52 + 3.14)), z = 1 + ez(f, 0, 36, 0, 0.42);
  return <Shot bg="table" from={[0, 20, 1]} to={[0, 40, 1.2]} blur={2}>
    <ellipse cx="540" cy="1060" rx="520" ry="440" fill="#b9ad94" {...ink(12)} /><ellipse cx="540" cy="1040" rx="470" ry="392" fill="#cfc4a8" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={540 + Math.cos(i * 1.7) * (250 + (i * 31) % 190)} cy={1040 + Math.sin(i * 1.7) * (210 + (i * 23) % 150)} r={4 + (i % 4) * 3} fill="#f6eedb" />)}
    <g transform={`translate(540 ${1050 - k * 60}) scale(${z * (1 + (1 - k) * 0.07)} ${z * (0.8 - k * 0.1)})`}><path d="M-250 10 Q-270 -190 -40 -224 Q230 -240 262 -20 Q270 200 30 226 Q-230 230 -250 10Z" fill="#ecdcb6" {...ink(9)} /><path d="M-180 -20 Q-150 -140 0 -150 M-120 90 Q20 160 160 60 M-40 -40 Q60 -80 130 -10" fill="none" stroke="#c7ae7c" strokeWidth="12" strokeLinecap="round" /></g>
    <g transform={`translate(300 ${1010 - k * 250}) rotate(-30) scale(1.5)`}><BigArm who="mid" /></g><g transform={`translate(790 ${1040 - h * 230}) rotate(32) scale(1.5)`}><BigArm who="mid" /></g>
    {Array.from({ length: 10 }, (_, i) => { const t = (f + 4) % 12; return <circle key={i} cx={540 + Math.cos(i * 0.63 * 3) * (200 + t * 26)} cy={960 + Math.sin(i * 1.9) * (120 + t * 14) - t * 9} r={13 - t} fill="#fbf3e0" opacity={t < 11 ? 0.8 - t * 0.07 : 0} />; })}
  </Shot>;
};
/** 27. Everybody calls her Muthu Master. */
export const Crowd: S = () => {
  const f = useCurrentFrame(), man = (w: Who, x: number, y: number, s: number, flip: number, i: number) => { const u = ez(f, 2 + i * 2, 12 + i * 2, 0, 1, out), b = Math.abs(wave(f, 0.24, i)) * 16; return <g key={i} transform={`translate(${x} ${y - b * u}) scale(${s * flip} ${s})`}><Person who={w} lid={lid(f, 20 + i * 4, 0.2)} look={0.8} mood="smile" mouth={u * (0.3 + 0.35 * Math.abs(wave(f, 0.6, i)))} nod={-6 * u} near={[90 + wave(f, 0.4, i) * 14, -560 - u * 390]} nearTurn={-16} prop={<g transform="translate(34 30) rotate(74)"><Tea full={0.7} /></g>} /></g>; };
  return <Shot bg="teashop" from={[0, 70, 1.12]} to={[0, 20, 1]}>
    {man("g5", 120, 1560, 0.84, 1, 0)}{man("g3", 960, 1560, 0.84, -1, 1)}{man("g2", 300, 1590, 0.84, 1, 2)}{man("jawan", 790, 1590, 0.84, -1, 3)}
    <g transform="translate(540 1770) scale(1.16)"><Person who="mid" lid={0.35} look={0.4} mood="smile" nod={ez(f, 10, 24, 0, 8)} near={[34, -480 - ez(f, 8, 20, 0, 118)]} nearHand="flat" nearTurn={-10} far={[110, -470]} /></g>
    <path d="M250 1430 H840 V2300 H250Z" fill="#8a4f30" {...ink(9)} /><path d="M220 1396 H870 V1450 H220Z" fill="#b57d4c" {...ink(8)} />{[330, 430, 660, 760].map((x) => <g key={x} transform={`translate(${x} 1397)`}><Tea /></g>)}
    {man("g1", 60, 1900, 1.06, 1, 4)}{man("g4", 1030, 1900, 1.06, -1, 5)}{man("g6", 290, 1980, 1.06, 1, 6)}{man("sipahi", 800, 1990, 1.06, -1, 7)}
  </Shot>;
};
/** 28-30. Ten years, twenty, thirty: the same stove, another head of hair. */
const Years: React.FC<{ who: Who; i: number }> = ({ who, i }) => {
  const f = useCurrentFrame(), p = 0.5 - 0.5 * Math.cos(f * 0.3), arm: [P2, P2] = i === 0 ? [[150, -560 - p * 60], [210, -520]] : i === 1 ? [[60 + p * 60, -500], [190, -560 - p * 40]] : [[110, -590 - p * 70], [190, -470]];
  return <Shot bg="teashop" bz={1.15} bx={-30} from={[i * 14, 20 - i * 26, 1.05 + i * 0.13]} to={[i * 14 + 14, -6 - i * 26, 1.18 + i * 0.13]}>
    <g transform="translate(430 2030) scale(1.5)"><Person who={who} lid={lid(f, 12, 0.24 + i * 0.1)} look={0.6} lookY={0.6} mood={i < 2 ? "smile" : "calm"} nod={3 + i * 4 + p * 3} lean={i * 3} near={arm[0]} far={arm[1]} /></g>
    <path d="M-300 1470 H1400 V2400 H-300Z" fill="#8a4f30" {...ink(10)} /><path d="M-300 1430 H1400 V1494 H-300Z" fill="#b57d4c" {...ink(9)} />
    <g transform="translate(790 1432)"><path d="M-150 0 L-170 -210 H170 L150 0Z" fill="#6d675c" {...ink(9)} /><ellipse cy="-210" rx="170" ry="42" fill="#b0703c" {...ink(8)} /><path d="M-164 -150 H164" {...ink(5)} opacity=".6" /><g transform="translate(0 -230)"><Steam f={f + i * 20} s={1.7} o={0.62} /></g></g>
  </Shot>;
};
export const Ten: S = () => <Years who="mid" i={0} />;
export const Twenty: S = () => <Years who="mid2" i={1} />;
export const Thirty: S = () => <Years who="master" i={2} />;
/** 31. One slip. */
export const Slip: S = () => {
  const f = useCurrentFrame(), t = Math.max(0, f - 2), y = 760 + t * t * 3.1;
  return <Shot bg="teashop" bz={1.9} bx={60} by={-240} blur={7} from={[0, -20, 1]} to={[0, 70, 1.16]}>
    <g transform={`translate(540 ${y}) rotate(${t * 9}) scale(3)`}><Tea full={0.7} /></g>{t > 1 ? Array.from({ length: 7 }, (_, i) => <path key={i} transform={`translate(${540 + (i - 3) * (26 + t * 2)} ${y - 230 - ((i * 5) % 7) * (12 + t * 2)}) rotate(${(i - 3) * 14})`} d="M0 -30 Q22 6 0 20 Q-22 6 0 -30Z" fill="#b0703c" {...ink(5)} />) : null}
    <g transform={`translate(${690 + t * 5} ${640 - t * 6}) rotate(${40 - t * 1.6}) scale(1.5)`}><BigArm who="mid2" /></g>
  </Shot>;
};
/** 32. And they would all know. */
export const Stares: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 8, 0, 1, out), man = (w: Who, x: number, y: number, s: number, flip: number, i: number) => <g key={w} transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}><Person who={w} lid={0.02} look={0.9} brow="stern" lean={u * 9} nod={-4 + u * 7} arms={i % 2 ? "belt" : "chest"} /></g>;
  return <Shot bg="teashop" from={[0, 10, 1]} to={[0, 40, 1.24]} night={[540, 1050, 1350]}>
    {man("g5", 60, 1640, 1, 1, 0)}{man("g3", 1010, 1640, 1, -1, 1)}
    <g transform="translate(530 1800) scale(1.02)"><Person who="mid2" lid={0.02} look={wave(f, 0.35) * 0.9} brow="worry" mood="sad" nod={6 + u * 4} lean={-u * 5} near={[70, -560 - u * 60]} nearHand="open" nearTurn={-30} far={[110, -540 - u * 40]} farHand="open" /></g>
    {man("g2", 170, 2060, 1.36, 1, 2)}{man("g4", 920, 2070, 1.36, -1, 3)}{man("g1", -20, 2360, 1.62, 1, 4)}{man("g6", 1100, 2370, 1.62, -1, 5)}
  </Shot>;
};
/** 33. Every coin. */
export const Coin: S = () => {
  const f = useCurrentFrame(), t = Math.max(0, f - 5), y = Math.min(1096, 800 + t * t * 4.5);
  return <Shot bg="table" from={[0, 20, 1]} to={[0, 60, 1.2]} blur={2} night={[540, 1000, 1500]}>
    <path d="M240 1080 H840 L810 1560 H270Z" fill="#4f6b78" {...ink(11)} /><ellipse cx="540" cy="1080" rx="300" ry="86" fill="#24303a" {...ink(10)} /><clipPath id="tin"><path d="M-300 -300 H1400 V1080 H840 A300 86 0 0 1 240 1080 H-300Z" /></clipPath>
    {Array.from({ length: 13 }, (_, i) => <ellipse key={i} cx={360 + ((i * 83) % 360)} cy={1112 + ((i * 29) % 34)} rx="48" ry="19" fill={i % 3 ? "#c79a45" : "#a9a08d"} {...ink(5)} />)}<path d="M252 1120 Q300 1180 540 1172 Q780 1180 828 1120 L810 1560 H270Z" fill="#4f6b78" /><path d="M240 1080 A300 86 0 0 0 840 1080" fill="none" {...ink(10)} /><path d="M270 1300 H812" {...ink(7)} opacity=".6" />
    <g clipPath="url(#tin)"><g transform={`translate(540 ${y}) scale(1 ${y >= 1096 ? 0.36 : 0.35 + 0.65 * Math.abs(Math.cos(f * 0.7))})`}><circle r="66" fill="#d6ad4c" {...ink(8)} /><circle r="44" fill="none" stroke="#8a6526" strokeWidth="7" /></g></g>
    <g transform={`translate(${590 + t * 3} ${690 - t * 5}) rotate(16) scale(1.45)`}><BigArm who="mid2" finger={f < 6} /></g>
  </Shot>;
};
/** 34. For one girl. */
export const OneGirl: S = () => {
  const f = useCurrentFrame(), r = ez(f, 0, 15, 0, 1, Easing.linear), got = f >= 15;
  return <Shot bg="lane" from={[0, 60, 1]} to={[10, 120, 1.2]}>
    <g transform="translate(350 1800) scale(1.26)"><Person who="mid" pose="kneel" lid={got ? 1 : 0.2} look={0.7} mood="smile" arms={got ? "hug" : "give"} nod={got ? 5 : 0} /></g>
    <g transform={`translate(${1130 - r * 500} 1800) scale(-1.36 1.36)`}><Person who="kishori" pose={got ? "stand" : "run"} walk={f * 0.55} lid={got ? 1 : 0.15} mood="smile" {...(got ? { arms: "hug" as const, lean: 6 } : {})} /></g>
  </Shot>;
};
/** 35. The girl keeps the secret. */
export const Secret: S = () => {
  const f = useCurrentFrame(), u = ez(f, 6, 16, 0, 1, out), g = ez(f, 30, 40, 0, 1);
  return <Shot bg="lane" bz={1.5} bx={-40} by={140} blur={5} from={[0, 20, 1]} to={[-20, -40, 1.24]}>
    <g style={{ filter: "blur(3px)" }} transform="translate(900 2280) scale(-1.7 1.7)"><Person who="mid2" lid={0.3} look={0.6} mood="smile" nod={g * 8} arms="belt" /></g>
    <g transform="translate(400 2560) scale(2.75)"><Person who="kishori" lid={lid(f, 24, 0.12)} look={0.7 * (1 - g) + g * 0.95} lookY={-g * 0.3} mood="smile" brow={u > 0.5 ? "up" : "calm"} nod={u * 5 - g * 5} near={[40 + u * 66, -540 - u * 152]} nearHand="point" nearTurn={-62 * u} /></g>
  </Shot>;
};
/** 36. Her daughter is married. */
export const Wedding: S = () => {
  const f = useCurrentFrame(), u = ez(f, 3, 15, 0, 1, out);
  return <Shot bg="village" from={[0, 60, 1.02]} to={[-10, 20, 1.2]} night={[540, 900, 1800]}>
    <Lights a={[-200, 440]} b={[1300, 400]} sag={120} f={f} n={13} /><Lights a={[-200, 640]} b={[1300, 700]} sag={90} f={f + 8} n={13} />
    {(["w1", "g3", "aurat", "g6"] as Who[]).map((w, i) => <g key={w} transform={`translate(${130 + i * 270} 1500) scale(${i > 1 ? -0.74 : 0.74} .74)`}><Person who={w} mood="smile" lid={0.3} nod={breathe(f, i) * 2} arms="pray" /></g>)}
    <g transform="translate(910 1800) scale(-1.14 1.14)"><Person who="dulha" lid={0.4} lookY={0.5} mood="smile" nod={8} arms="pray" /></g><g transform="translate(650 1826) scale(-.98 .98)"><Person who="dulhan2" lid={0.65} lookY={0.8} mood="smile" nod={6 + u * 9} arms="pray" /></g>
    <g transform="translate(280 1830) scale(1.2)"><Person who="mid2" lid={0.45} look={0.7} mood="smile" tear={f > 16 ? Math.min(0.9, (f - 16) / 28) : 0} nod={5} near={[60 + u * 120, -560 - u * 318]} nearHand="flat" nearTurn={26 * u} /></g>
    {Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${380 + ((i * 71) % 420)} ${(((i * 137) % 700) + f * 17) % 1100 + 500}) rotate(${f * 9 + i * 50})`} d="M-17 0 Q0 -16 17 0 Q0 15 -17 0Z" fill={i % 2 ? "#d98a2e" : "#f0e4c6"} {...ink(3)} />)}
  </Shot>;
};
/** 37. The job is done. */
export const Done: S = () => {
  const f = useCurrentFrame(), s = ez(f, 6, 22, 0, 1);
  return <Shot bg="teashop" from={[0, 60, 1]} to={[-14, 120, 1.18]} night={[760, 1000, 1700]}>
    <path d="M230 1560 H820 V1610 H230Z" fill="#8f5a38" {...ink(8)} /><path d="M290 1610 V1840 M760 1610 V1840" {...ink(22)} />
    <g transform="translate(470 1836) scale(1.22)"><Person who="mid2" pose="sit" lid={0.3 + s * 0.6} mood="smile" nod={2 + s * 10} lean={s * 4} near={[130, -440]} nearHand="flat" far={[170, -430]} farHand="flat" /></g>
    <g transform="translate(800 1556) scale(1)"><Tea /></g><g transform="translate(800 1440)"><Steam f={f} s={0.8} o={0.5} /></g>
  </Shot>;
};
const Sari = () => <g><path d="M-250 -240 Q-240 -330 -120 -326 H140 Q246 -330 250 -240 V-200 H-250Z" fill="#a3372c" {...ink(8)} /><path d="M-236 -282 Q0 -306 238 -282 M-244 -256 Q0 -276 246 -256" fill="none" stroke="#d6ad4c" strokeWidth="12" /><path d="M-60 -326 Q-30 -280 -50 -230 M80 -326 Q100 -280 90 -230" fill="none" {...ink(4)} opacity=".5" /></g>;
/** 38. A woman again? The old sari. */
export const Again: S = () => {
  const f = useCurrentFrame(), x = -110 + ez(f, 4, 34, 0, 220);
  return <Shot bg="home" bz={1.5} by={-60} blur={5} from={[0, 40, 1]} to={[0, 10, 1.2]} night={[420, 900, 1600]}>
    <path d="M-300 1500 H1400 V2400 H-300Z" fill="#8f5a38" {...ink(10)} /><g transform="translate(540 1560) scale(1.45)"><Trunk lid={1}><Sari /></Trunk></g><g transform={`translate(${540 + x} ${1050 + wave(f, 0.3) * 8}) rotate(18) scale(1.15)`}><BigArm who="mid2" /></g>
  </Shot>;
};
/** 39. No. */
export const SaysNo: S = () => {
  const f = useCurrentFrame(), c = ez(f, 5, 15, 1, 0, Easing.in(Easing.quad)), sh = f > 15 ? wave(f - 15, 0.55) * 5 : 0;
  return <Shot bg="home" bz={1.25} by={40} blur={3} from={[0, 20, 1]} to={[0, -40, 1.18]} night={[420, 800, 1650]}>
    <g transform="translate(470 2080) scale(1.6)"><Person who="mid2" lid={f < 15 ? 0.6 : 0.22} look={f < 15 ? 0.3 : 0.7} lookY={f < 15 ? 0.9 : 0} brow={f < 15 ? "calm" : "stern"} nod={(f < 15 ? 12 : 1) + sh} near={[150, -640 + (1 - c) * 210]} nearHand="flat" far={[190, -620 + (1 - c) * 200]} farHand="flat" /></g>
    <path d="M-300 1720 H1400 V2400 H-300Z" fill="#8f5a38" {...ink(10)} /><g transform="translate(560 1760) scale(1.25)"><Trunk lid={c > 0.02 ? c : 0}>{c > 0.3 ? <Sari /> : null}</Trunk></g>
  </Shot>;
};
/** 40. "This name kept my daughter safe." */
export const Safe: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), h = ez(f, 18, 30, 0, 1);
  return <Shot bg="home" bz={1.6} bx={-60} by={150} blur={6} from={[0, 30, 1]} to={[-10, -50, 1.24]} night={[820, 760, 1700]}>
    <g transform="translate(470 2700) scale(2.45)"><Person who="master" lid={lid(f, 40, 0.24)} look={0.6} brow={f > 40 ? "calm" : "worry"} mouth={m} nod={-1 + m * 5 + breathe(f)} lean={m * 2} near={[10 + h * 26, -500 - h * 98]} nearHand="flat" nearTurn={-12} /></g>
  </Shot>;
};
/** 41. "I will be Muthu until I die." */
export const UntilIDie: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), u = ez(f, 6, 20, 0, 1);
  return <Shot bg="temple" bz={1.08} from={[0, 40, 1]} to={[10, -10, 1.24]}>
    <Surf f={f} y={1340} /><g transform="translate(400 2080) scale(1.52)"><Person who="master" lid={lid(f, 34, 0.2)} look={0.8} lookY={-0.2} brow="stern" mouth={m} nod={4 - u * 9 + m * 4} lean={-u * 2} near={[-40 + u * 70, -430 - u * 168]} nearTurn={-16} /></g>
  </Shot>;
};
/** 42. Tired at fifty-seven. */
export const Tired: S = () => {
  const f = useCurrentFrame(), r = wave(f, 0.26) * 26, s = ez(f, 36, 60, 0, 1);
  return <Shot bg="hut" from={[-20, 80, 1]} to={[20, 140, 1.32]} night={[830, 1330, 1500]}>
    <path d="M120 1560 H800 V1612 H120Z" fill="#8f5a38" {...ink(8)} /><path d="M180 1612 V1850 M740 1612 V1850" {...ink(22)} />
    <g transform="translate(400 1840) scale(1.3)"><Person who="master" pose="sit" lid={lid(f, 26, 0.5 + s * 0.35)} look={0.4} lookY={0.9} brow="worry" mood="sad" nod={10 + s * 10 + breathe(f)} lean={7 + s * 5} near={[196 + r, -420 + Math.abs(r) * 0.3]} nearHand="flat" nearTurn={20} far={[210 - r * 0.4, -410]} farHand="flat" /></g>
    <g transform="translate(870 1560) scale(1.1)"><path d="M-90 14 H90 V260 H-90Z" fill="#6b4028" {...ink(8)} /><Lamp f={f} /></g>
  </Shot>;
};
/** 43. The queue for the widows' pension. */
export const Queue: S = () => {
  const f = useCurrentFrame(), st = ez(f, 8, 30, 0, 1), go = f > 8 && f < 30, x = st * 110, q: [Who, number][] = [["w2", 40], ["master", 300], ["w1", 560], ["amma", 790]];
  return <Shot bg="office" from={[-20, 60, 1]} to={[20, 90, 1.2]}>
    <g transform="translate(1020 1800) scale(-1.12 1.12)"><Person who="babu" lid={0.3} look={0.6} lookY={0.4} nod={6} arms="belt" /></g>
    <path d="M880 1330 H1400 V2300 H880Z" fill="#6b4028" {...ink(9)} /><path d="M850 1290 H1400 V1350 H850Z" fill="#8f5a38" {...ink(8)} />
    {q.map(([w, p], i) => <g key={w} transform={`translate(${p - 60 + x * 0.8} ${1860 + (i % 2) * 10}) scale(1.16)`}><Person who={w} {...(go ? { walk: f * 0.34 + i } : {})} lid={lid(f, 12 + i * 11, 0.3)} look={w === "master" ? ez(f, 34, 44, 0.6, -0.9) + ez(f, 52, 60, 0, 1.4) : 0.6} brow="worry" mood={w === "master" ? "calm" : "sad"} nod={5 + breathe(f, i) * 2} near={i % 2 ? [60, -500] : [96, -560]} far={[120, -470]} /></g>)}
  </Shot>;
};
/** 44. The clerk's open hand. */
export const NoPaper: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 9, 0, 1, out);
  return <Shot bg="office" bz={1.25} bx={-60} by={60} blur={3} from={[0, 20, 1]} to={[10, -10, 1.17]}>
    <g transform="translate(330 2120) scale(1.62)"><Person who="babu" lid={0.4} look={0.8} brow="up" nod={-2 + wave(f, 0.3) * 2} lean={u * 6} near={[80 + u * 130, -500 - u * 70]} nearHand="open" nearTurn={8} far={[90, -440]} /></g>
    <path d="M-300 1500 H1400 V2400 H-300Z" fill="#6b4028" {...ink(10)} /><path d="M-300 1450 H1400 V1520 H-300Z" fill="#8f5a38" {...ink(9)} />{[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 9} ${1440 - i * 34} h260 v-32 h-260Z`} fill={["#c9b27c", "#a8472f", "#d6cbb2"][i]} {...ink(6)} />)}
  </Shot>;
};
/** 45. Nothing to show. */
export const Nothing: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 12, 0, 1, out), s = ez(f, 18, 34, 0, 1);
  return <Shot bg="office" bz={1.45} bx={80} by={100} blur={5} from={[0, 30, 1]} to={[-10, -20, 1.2]}>
    <g transform="translate(620 2440) scale(-2 2)"><Person who="master" lid={0.25 + s * 0.35} look={0.6 - s * 0.4} lookY={s * 0.9} brow="worry" mood="sad" nod={s * 12} near={[70 + u * 80, -470 - u * 70]} nearHand="open" nearTurn={24} far={[110 + u * 100, -470 - u * 90]} farHand="open" farTurn={16} /></g>
  </Shot>;
};
/** 46-47. Every card says the same. */
const Desk: React.FC<{ n: number; id: number; children?: React.ReactNode }> = ({ n, id, children }) => { const f = useCurrentFrame(), pos: [number, number, number, string][] = [[id ? 470 : 500, id ? 760 : 960, -9, "#c1662a"], [640, 1080, 7, "#5f7f78"], [450, 1370, -5, "#7d3440"]];
  return <Shot bg="table" from={[0, 20, id ? 1 : 1]} to={[0, 50, 1.17]} blur={2}>{pos.slice(0, n).map(([x, y, r, c], i) => { const old = id === 1 && i === 0, u = old ? 1 : ez(f, id ? (i - 1) * 15 : 0, (id ? (i - 1) * 15 : 0) + 10, 0, 1, out); return <g key={i}><g transform={`translate(${x + (1 - u) * 900} ${y + (1 - u) * 260}) rotate(${r + (1 - u) * 24}) scale(${id ? 1.22 : 1.6})`}><Card c={c} /></g>{u < 1 || !id || (id && i === n - 1) ? <g transform={`translate(${x + (id ? 350 : 330 + Math.max(0, wave(f, 0.55)) * 46) + (1 - u) * 900 + (id && u >= 1 ? ez(f, 14, 40, 0, 120) : 0)} ${y + 60 + (1 - u) * 260}) rotate(68) scale(${id ? 1.2 : 1.35})`}><BigArm who="master" finger={!id} /></g> : null}</g>; })}{children}</Shot>; };
export const CardOne: S = () => <Desk n={1} id={0} />;
export const Cards: S = () => <Desk n={3} id={1} />;
/** 48. The face on the card. */
export const Portrait: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="table" from={[0, 0, 1]} to={[0, 10, 1.22]} blur={3}><g transform={`translate(${830 + wave(f, 0.1) * 4} 1010) rotate(-3) scale(2.75)`}><Card c="#c1662a" /></g></Shot>;
};
/** 49. "A man." */
export const AMan: S = () => {
  const f = useCurrentFrame(), u = ez(f, 5, 13, 0, 1);
  return <Shot bg="office" bz={1.5} by={120} blur={5} from={[0, 20, 1]} to={[0, -30, 1.18]}>
    <g transform="translate(430 2560) scale(2.3)"><Person who="babu" lid={0.42 - u * 0.3} look={0.3 + u * 0.6} lookY={0.9 - u} brow={u > 0.5 ? "up" : "stern"} nod={12 - u * 15} near={[110, -500]} far={[150, -470]} prop={<g transform="translate(60 -40) rotate(24) scale(.42)"><Card /></g>} /></g>
  </Shot>;
};
/** 50. The disguise had worked too well: the mother's shadow becomes a man's. */
export const TooWell: S = () => {
  const f = useCurrentFrame(), k = ez(f, 14, 46, 0, 1), r = Math.sin(f * 0.16) * 4;
  return <Shot bg="wall" from={[-24, 10, 1.2]} to={[10, 0, 1.01]} night={[830, 1230, 1650]}>
    <g opacity={(1 - k) * 0.74} style={{ filter: "brightness(0) blur(5px)" }} transform={`translate(${330 - r * 2} 1690) scale(1.42)`}><Person who="ma" noShadow nod={12 + r * 0.5} near={[190, -500 + r]} nearHand="flat" far={[230, -540]} /><g transform={`translate(262 ${-592 + r * 2}) rotate(${-14 + r}) scale(.92)`}><Baby up={0.5 + Math.sin(f * 0.3) * 0.5} /></g></g>
    <g opacity={k * 0.74} style={{ filter: "brightness(0) blur(5px)" }} transform="translate(330 1690) scale(1.42)"><Person who="master" noShadow nod={ez(f, 40, 66, 2, 12)} near={[-112, -388]} /></g>
    <g transform="translate(868 1800) scale(-.86 .86)"><Person who="master" lid={lid(f, 30, 0.35 + ez(f, 50, 70, 0, 0.4))} look={0.6} lookY={ez(f, 40, 60, -0.4, 0.8)} brow="worry" mood={k > 0.6 ? "sad" : "smile"} nod={ez(f, 34, 64, -4, 13)} tear={f > 52 ? Math.min(0.9, (f - 52) / 28) : 0} near={[150 - k * 262, -520 + k * 130]} nearHand={k > 0.5 ? "fist" : "flat"} far={[180 - k * 88, -560 + k * 168]} farHand={k > 0.5 ? "fist" : "flat"} /></g>
    <g transform="translate(596 1640) scale(1.15)"><path d="M-110 14 H110 V300 H-110Z" fill="#6b4028" {...ink(8)} /><path d="M-134 8 H134 V44 H-134Z" fill="#8f5a38" {...ink(7)} /><Lamp f={f} /></g>
  </Shot>;
};

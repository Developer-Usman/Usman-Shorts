import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BigArm, BigPalm, Case, Flame, Hammer, Hands, INK, ink, Key, Lamp, Lock, Person, Shackle, Who } from "./Art";
import mouths from "./mouth.json";

const M = mouths as number[];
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
const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;
const out = Easing.out(Easing.cubic);
const Bag: React.FC = () => <g transform="rotate(-90) translate(-8 44) scale(.8)"><Case /></g>;
/** Warm light that jumps like fire. */
const Glow: React.FC<{ x: number; y: number; r: number; f: number; o?: number }> = ({ x, y, r, f, o = 0.55 }) => <g opacity={o * (0.82 + Math.sin(f * 0.8) * 0.1 + Math.sin(f * 1.9) * 0.08)}><defs><radialGradient id={`gl${x}${y}`}><stop offset="0" stopColor="#ffc25e" stopOpacity=".95" /><stop offset=".45" stopColor="#f08a2c" stopOpacity=".4" /><stop offset="1" stopColor="#f08a2c" stopOpacity="0" /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#gl${x}${y})`} /></g>;
const Wrapped: React.FC<{ children: React.ReactNode }> = ({ children }) => <Hands.Provider value="wrap">{children}</Hands.Provider>;
/** Loose end of Amma's long shawl: hangs from her forearm, x,y = the arm, d = how far it swings away. */
const Hang: React.FC<{ x: number; y: number; l: number; d?: number; f: number }> = ({ x, y, l, d = 0, f }) => { const w = Math.sin(f * 0.2) * 8 + d; return <g><path d={`M${x - 34} ${y} Q${x - 40 + w * 0.4} ${y + l * 0.5} ${x - 44 + w} ${y + l} Q${x + w} ${y + l + 16} ${x + 40 + w} ${y + l - 4} Q${x + 52 + w * 0.4} ${y + l * 0.5} ${x + 74} ${y - 16}Z`} fill="#dccfae" {...ink(7)} /><path d={`M${x - 42 + w} ${y + l - 24} Q${x + w} ${y + l - 8} ${x + 40 + w} ${y + l - 28}`} fill="none" stroke="#7d3440" strokeWidth="8" /><path d={`M${x + 8} ${y + 10} Q${x + 4 + w * 0.4} ${y + l * 0.5} ${x + w} ${y + l - 30}`} fill="none" stroke="#a08f68" strokeWidth="5" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 38 + i * 19 + w} ${y + l + 6} v20`} {...ink(4.5)} />)}</g>; };
const ShelfLamp: React.FC<{ f: number }> = ({ f }) => <g transform="translate(850 640) scale(1.05)"><path d="M-110 12 H120 V40 H-110Z M-70 40 L-40 92 H-20 L-20 40Z M80 40 L50 92 H30 L30 40Z" fill="#55301e" {...ink(6)} /><Lamp f={f} /></g>;

/** 1. Night: she locks the kitchen while the old mother begs behind her. */
export const LockUp: S = () => {
  const f = useCurrentFrame(), h = ez(f, 4, 16, 0, 1);
  return <Shot bg="kdoor" bx={-55} from={[105, 60, 1]} to={[125, 155, 1.25]} night={[790, 820, 1500]}><ShelfLamp f={f} />
    <g transform="translate(905 1790) scale(-1.06 1.06)"><Person who="maa" lid={lid(f, 26, 0.1)} look={0.8} brow="worry" mood="sad" nod={breathe(f)} lean={3 + h * 4} arms="pray" /></g>
    <g transform="translate(420 1080) scale(.42)"><Lock shut={0} /></g>
    <g transform="translate(622 1790) scale(-1.06 1.06)"><Person who="bahu" lid={lid(f, 18, 0.35)} look={ez(f, 12, 20, 0.7, -0.9)} lookY={0.3} brow="stern" nod={5 + breathe(f, 1)} lean={2} near={[150 + h * 12, -640 - h * 14]} far={[150 + h * 24, -676]} /></g>
  </Shot>;
};
/** 2. The lock snaps shut. */
export const LockShut: S = () => {
  const f = useCurrentFrame(), s = ez(f, 7, 10, 0, 1, Easing.in(Easing.quad)), k = ez(f, 20, 32, 0, 1), i = ez(f, 10, 17, 0, 1), ky = 1010 - s * 14;
  return <Shot bg="kdoor" bz={2.5} bx={300} by={-330} blur={3} from={[0, 40, 1]} to={[10, 70, 1.2]} night={[620, 900, 1300]}>
    <path d="M250 640 H830 V730 H250Z" fill="#6d675c" {...ink(9)} /><circle cx="300" cy="685" r="17" fill="#3f3b35" {...ink(5)} /><circle cx="780" cy="685" r="17" fill="#3f3b35" {...ink(5)} />
    <g transform={`translate(540 ${ky}) rotate(${Math.sin(f * 0.5) * (f > 9 ? 3 * Math.exp(-(f - 9) / 8) : 0)}) scale(1.9)`}><Lock shut={s} /></g>
    <g transform={`translate(330 ${1190 - s * 14}) rotate(-128) scale(-.92 .92)`}><BigArm who="bahu" /></g>
    <clipPath id="hole"><rect x="540" y="0" width="1200" height="2400" /></clipPath>
    <g clipPath="url(#hole)"><g transform={`translate(${900 - i * 170} ${ky}) scale(-1 ${Math.cos(k * 2.6)})`}><Key /></g></g>
    <g transform={`translate(${925 - i * 170} ${ky + 22}) rotate(${104 + k * 22}) scale(.85)`}><BigArm who="bahu" /></g>
  </Shot>;
};
/** 3. The old hand knocks. */
export const Knock: S = () => {
  const f = useCurrentFrame(), k = Math.max(0, Math.sin(f * 0.62)) ** 2;
  return <Shot bg="kdoor" bz={1.25} from={[40, 40, 1]} to={[10, 10, 1.13]} night={[860, 760, 1450]}>
    <g transform="translate(330 1130) scale(.55)"><g transform={`rotate(${k * 5})`}><Lock /></g></g>
    <g transform="translate(850 2220) scale(-1.62 1.62)"><Person who="maa" lid={lid(f, 20, 0.3)} look={0.7} brow="worry" mood="sad" mouth={0.16} nod={4 - k * 3} lean={5 + k * 4} near={[70, -560]} nearHand="flat" nearTurn={-30} far={[215 + k * 62, -770]} /></g>
  </Shot>;
};
/** 4. "Daughter, I am hungry." */
export const Hungry: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start);
  return <Shot bg="kdoor" bz={1.7} bx={-40} by={120} blur={4} from={[0, 0, 1]} to={[-20, -50, 1.16]} night={[250, 900, 1450]}>
    <g transform="translate(650 2650) scale(-2.5 2.5)"><Person who="maa" lid={lid(f, 30, 0.22)} look={0.7} lookY={-0.2} brow="worry" mood="sad" mouth={m} tear={f > 22 ? ((f - 22) / 38) % 1 : 0} nod={-3 + m * 3 + breathe(f)} lean={2} near={[60 + ez(f, 8, 22, 0, 40), -560]} nearHand="open" nearTurn={-50} /></g>
  </Shot>;
};
/** 5. She closes her fist on the key and says nothing. */
export const Silent: S = () => {
  const f = useCurrentFrame(), c = 1;
  return <Shot bg="hut" bz={1.35} bx={-40} by={160} blur={3} from={[0, -20, 1.06]} to={[0, -90, 1.24]} night={[860, 940, 1450]}>
    <g transform="translate(480 2440) scale(2.05)"><Person who="bahu" lid={ez(f, 14, 22, 0.35, 0.72)} look={ez(f, 4, 13, 0.7, -0.7)} lookY={0.4} brow="worry" mood="sad" nod={4 + ez(f, 8, 26, 0, 8)} near={[70 - c * 22, -520 - c * 40]} nearTurn={-14 - c * 10} nearHand={c > 0.5 ? "fist" : "open"} prop={<g transform="translate(30 4) rotate(-62) scale(.62)"><Key /></g>} /></g>
  </Shot>;
};
const Talkers: React.FC<{ f: number; side: 1 | -1; who: Who[]; x: number; back?: boolean }> = ({ f, side, who, x, back }) => <g>{who.map((w, i) => { const near = i === who.length - 1 && !back, p = ez(f, 5, 15, 0, 1); return <g key={i} transform={`translate(${x + i * 138 * side} ${(back ? 1530 : 1650) + (i % 2 ? 24 : 0)}) scale(${(back ? 0.9 : 1) * side} ${back ? 0.9 : 1})`}><Person who={w} lid={lid(f, 12 + i * 9, 0.15)} look={0.8} brow="stern" mouth={Math.max(0, Math.sin(f * 0.7 + i * 2)) * 0.45} nod={breathe(f, i) * 2} lean={near ? p * 5 : 0} {...(near ? { near: [-40 + p * 196, -440 - p * 205] as [number, number], nearTurn: p * 14, nearHand: p > 0.4 ? "point" as const : "fist" as const } : { arms: i % 2 ? "think" as const : "belt" as const })} /></g>; })}</g>;
/** 6. The whole street has judged her. */
export const Street: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="village" from={[0, 60, 1]} to={[10, 90, 1.23]}>
    <Talkers back f={f + 4} side={1} who={["jawan", "buzurg", "kisan"]} x={0} /><Talkers back f={f + 14} side={-1} who={["kisan", "tajir", "jawan"]} x={1080} />
    <Talkers f={f} side={1} who={["kisan", "aurat"]} x={-20} /><Talkers f={f + 3} side={-1} who={["amma", "tajir"]} x={1100} />
    <g transform={`translate(${540 + Math.sin(f * 0.05) * 6} ${1790 + f * 1.2}) scale(${1.1 + f * 0.0016})`}><Person who="bahu" walk={f * 0.2} lid={lid(f, 22, 0.5)} lookY={0.9} brow="worry" mood="sad" nod={12} near={[50, -520]} far={[86, -530]} /></g>
  </Shot>;
};
/** 7. The son comes home; a neighbour is at his ear at once. */
export const Return: S = () => {
  const f = useCurrentFrame(), w = f * 0.3;
  return <Shot bg="road" from={[-40, 40, 1]} to={[50, 10, 1.18]}>
    <g transform={`translate(${250 + f * 2} 1790) scale(1.08)`}><Person who="tajir" walk={w + 1} lid={0.2} look={0.9} brow="stern" mouth={Math.max(0, Math.sin(f * 0.8)) * 0.5} lean={8} nod={3} near={[150, -690 + Math.sin(f * 0.4) * 14]} nearHand="point" /></g>
    <g transform={`translate(${660 + f * 2} 1810) scale(1.16)`}><Person who="beta" walk={w} lid={lid(f, 18, 0.2)} look={ez(f, 18, 26, 0.6, -0.8)} brow={f > 22 ? "stern" : "calm"} mood={f > 22 ? "sad" : "smile"} nod={-3 + ez(f, 20, 30, 0, 7)} near={[-80, -376]} nearBend={1} prop={<Bag />} /></g>
  </Shot>;
};
/** 8. He lifts the hammer. */
export const Raise: S = () => {
  const f = useCurrentFrame(), u = ez(f, 1, 16, 0, 1, out);
  return <Shot bg="kdoor" bz={1.3} blur={2.5} from={[0, 60, 1]} to={[10, -20, 1.1]} night={[860, 760, 1500]}>
    <g transform="translate(270 1090) scale(.6)"><Lock /></g>
    <g transform="translate(640 2330) scale(-1.5 1.5)"><Person who="beta" lid={0.12} look={0.8} brow="stern" mood="sad" mouth={u * 0.3} lean={-2 - u * 7} nod={-3} near={[-130 + u * 40, -500 - u * 410]} nearBend={-1} nearTurn={u * 20} far={[170, -560]} farHand="open" prop={<g transform={`rotate(${-28 - (1 - u) * 85}) scale(.82)`}><Hammer /></g>} /></g>
  </Shot>;
};
/** 9. The lock bursts. */
export const Smash: S = () => {
  const f = useCurrentFrame(), H = 9, t = Math.max(0, f - H), hit = f >= H, a = f < H ? ez(f, 1, H, 74, 0, Easing.in(Easing.cubic)) : ez(f, H, H + 12, 0, 16), j = hit ? Math.exp(-t / 4) * 20 : 0;
  return <Shot bg="kdoor" bz={2.5} bx={300} by={-330} blur={3} from={[0, 20, 1]} to={[0, 90, 1.2]} night={[540, 900, 1400]}><g transform={`translate(${Math.sin(f * 2.4) * j} ${Math.cos(f * 3.1) * j})`}>
    <path d="M250 640 H830 V730 H250Z" fill="#6d675c" {...ink(9)} />
    <g transform={`translate(${540 - t * 5} ${1000 - t * 4 + t * t * 0.5}) rotate(${-t * 5}) scale(1.9)`}><Shackle up={hit ? 20 : 0} /></g>
    <g transform={`translate(${540 + t * 3} ${1000 + t * 5 + t * t * 1.7}) rotate(${t * 5}) scale(1.9)`}><Lock bare /></g>
    <g transform={`translate(1080 1330) rotate(${a})`}><g transform="rotate(207) scale(1.62)"><Hammer /></g><g transform="rotate(130) scale(1.1)"><BigArm who="beta" /></g></g>
    {hit && t < 15 ? Array.from({ length: 16 }, (_, i) => { const q = random("sp" + i) * 6.28, r = 90 + t * (16 + random("r" + i) * 34); return <path key={i} transform={`translate(${560 + Math.cos(q) * r} ${900 + Math.sin(q) * r + t * t * 0.9}) rotate(${q * 57.3 + t * 14})`} d={i % 3 ? "M-26 0 L0 -6 L26 0 L0 6Z" : "M-14 -12 L16 -8 L8 14Z"} fill={i % 3 ? "#ffd27a" : "#6d675c"} opacity={1 - t / 16} />; }) : null}</g>
  </Shot>;
};
/** 10. "At dawn, out of my house!" */
export const Shout: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), p = ez(f, 0, 8, 0, 1, out);
  return <Shot bg="door" bx={60} by={40} from={[0, 40, 1]} to={[24, -10, 1.13]} night={[330, 900, 1600]}>
    <g transform="translate(215 1960) scale(1.2)"><Person who="bahu" lid={lid(f, 18, 0.55)} lookY={0.8} look={0.4} brow="worry" mood="sad" nod={9 + p * 4} lean={-p * 3} arms="belt" /></g>
    <g transform="translate(560 1980) scale(-1.24 1.24)"><Person who="beta" lid={0.05} look={0.9} brow="stern" mouth={Math.max(0.15, m)} nod={-2 + m * 5} lean={2 + p * 4} near={[-150 - p * 136, -420 - p * 250]} nearBend={-1} nearHand="point" nearTurn={-48} far={[90, -430]} /></g>
  </Shot>;
};
/** 11. She says nothing. */
export const Tear: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="door" bz={1.6} bx={-120} by={160} blur={5} from={[0, 0, 1]} to={[10, -40, 1.18]} night={[330, 900, 1500]}>
    <g transform="translate(430 2680) scale(2.45)"><Person who="bahu" lid={f > 20 ? 0.6 : lid(f, 9, 0.28)} look={ez(f, 10, 20, 0.7, 0)} lookY={ez(f, 10, 20, 0, 0.9)} brow="worry" mood="sad" tear={Math.min(0.99, 0.05 + f / 34)} nod={ez(f, 8, 26, 0, 9)} /></g>
  </Shot>;
};
/** 12. The key, laid on his palm. */
export const KeyGiven: S = () => {
  const f = useCurrentFrame(), d = ez(f, 0, 14, 0, 1), up = ez(f, 19, 34, 0, 1);
  return <Shot bg="door" bz={1.8} bx={120} by={-260} blur={6} from={[0, 30, 1]} to={[-10, 60, 1.2]} night={[640, 900, 1250]}>
    <g transform={`translate(330 ${1180 + d * 8}) rotate(-6) scale(1.35)`}><BigPalm who="beta" /></g>
    <g transform={`translate(${560 + (1 - d) * 150} ${1150 - (1 - d) * 420}) rotate(${14 - (1 - d) * 30})`}><Key /></g>
    <g transform={`translate(${640 + (1 - d) * 150 + up * 190} ${1080 - (1 - d) * 420 - up * 430}) rotate(24) scale(1.12)`}><BigArm who="bahu" /></g>
  </Shot>;
};
/** 13. Midnight. His eyes open. */
export const Awake: S = () => {
  const f = useCurrentFrame(), o = f < 13 ? 1 : f < 16 ? 0.5 : 0.08;
  return <Shot bg="hut" bz={1.25} bx={40} by={150} blur={3} from={[0, 0, 1]} to={[-30, 20, 1.18]} night={[1000, 1000, 1500]}>
    <path d="M-300 1500 H1400 V2400 H-300Z" fill="#6b4028" {...ink(9)} /><path d="M-300 1400 Q500 1370 1400 1400 V1530 Q500 1560 -300 1530Z" fill="#4f6b62" {...ink(8)} /><path d="M40 1420 Q20 1270 160 1262 H520 Q640 1290 610 1420 Q320 1450 40 1420Z" fill="#d8cdb4" {...ink(8)} />
    <g transform="translate(1870 1400) scale(1.66)"><Person who="beta" pose="lie" noShadow lid={o} look={ez(f, 17, 24, 0, 0.9)} brow={f > 15 ? "up" : "calm"} nod={ez(f, 17, 28, 0, 9)} /></g>
    <path d={`M900 ${1130 + breathe(f) * 4} Q1100 1060 1400 1090 V1480 H870 Q850 1250 900 ${1130 + breathe(f) * 4}Z`} fill="#7d3440" {...ink(8)} /><path d="M930 1180 Q1100 1130 1400 1160 M900 1300 Q1100 1260 1400 1290" fill="none" stroke="#c79a45" strokeWidth="8" opacity=".7" />
    <Glow x={1080} y={900} r={900} f={f} o={ez(f, 12, 26, 0, 0.5)} />
  </Shot>;
};
/** 14. A light in the kitchen that should be dark. */
export const LightThere: S = () => {
  const f = useCurrentFrame(), fl = Math.sin(f * 0.9) * 8;
  return <Shot bg="kdoor" from={[-10, 0, 1]} to={[-30, 40, 1.17]} night={[420, 1640, 1900]}>
    <defs><linearGradient id="hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c96a26" /><stop offset=".7" stopColor="#ffbe5a" /><stop offset="1" stopColor="#ffe2a0" /></linearGradient></defs>
    <path d="M118 1512 V420 H722 V1512Z" fill="#4b2b1b" {...ink(8)} /><path d="M180 1512 V482 H660 V1512Z" fill="url(#hot)" {...ink(7)} />
    <g style={{ filter: "brightness(0) sepia(1) blur(5px)", opacity: 0.8 }} transform={`translate(${450 + fl} 1530) scale(-.92 .92)`}><Person who="maa" noShadow lean={5} near={[150, -560 + fl]} /></g>
    <path d="M180 482 L70 420 V1590 L180 1512Z" fill="#7d4a2c" {...ink(8)} /><path d="M660 482 L770 420 V1590 L660 1512Z" fill="#5e3820" {...ink(8)} />
    <path d={`M180 1512 H660 L${900 + fl * 3} 2300 H${-100 - fl * 3}Z`} fill="#ffb350" opacity=".34" /><Glow x={420} y={1640} r={620} f={f} o={0.5} />
    <g transform={`translate(${880 - ez(f, 0, 36, 0, 40)} 2080) scale(-1.24 1.24)`}><Person who="beta" lid={0} look={0.9} brow="up" mouth={0.2} nod={-2} lean={ez(f, 4, 30, 0, 7)} near={[70, -560]} nearHand="flat" nearTurn={-20} walk={f * 0.12} /></g>
  </Shot>;
};
const Stove: React.FC<{ f: number }> = ({ f }) => <g><g transform="translate(300 1410) scale(1.05)"><Flame f={f} /></g><g transform="translate(300 1630) scale(.5 .36)"><Flame f={f} seed={4} /></g><Glow x={300} y={1300} r={620} f={f} o={0.6} /></g>;
/** 15. Amma, alone, by the open fire. */
export const ByFire: S = () => {
  const f = useCurrentFrame(), h = Math.sin(f * 0.16) * 10;
  return <Shot bg="kitchen" blur={1} from={[0, 60, 1]} to={[-60, 80, 1.2]} night={[330, 1300, 1500]}><Stove f={f} />
    <g transform="translate(690 1810) scale(-1.24 1.24)"><Person who="maa" lid={lid(f, 18, 0.35)} look={ez(f, 8, 26, 0.7, -0.2)} lookY={-0.2} brow="up" nod={breathe(f) * 2} lean={4 + ez(f, 0, 36, 0, 4)} near={[166, -600 + h]} nearHand="open" far={[196, -660]} farHand="open" /><g transform="scale(.86)"><Hang x={96} y={-604 + h} l={230 + ez(f, 0, 36, 0, 40)} d={56} f={f} /></g></g>
  </Shot>;
};
/** 16. The end of her shawl over the flames. */
export const Shawl: S = () => {
  const f = useCurrentFrame(), n = ez(f, 0, 26, 0, 1), s = Math.sin(f * 0.17) * 26, x = 640 - n * 74 + s, y = 930 + n * 100;
  return <Shot bg="kitchen" bz={2} bx={380} by={-560} blur={6} from={[0, 40, 1]} to={[-20, 60, 1.22]} night={[500, 1300, 1450]}>
    <path d="M-300 1660 Q540 1600 1400 1660 V2500 H-300Z" fill="#a9683f" {...ink(9)} /><ellipse cx="500" cy="1660" rx="430" ry="76" fill="#2a150c" {...ink(9)} />
    <g transform="translate(500 1670) scale(2.15 1.9)"><Flame f={f} /></g>
    <path d={`M760 -200 Q${700 + s} 420 ${x - 60} ${y} Q${x + 30} ${y + 54} ${x + 190} ${y - 30} Q${900 + s * 0.6} 420 1400 60 V-200Z`} fill="#dccfae" {...ink(10)} /><path d={`M880 -200 Q${800 + s} 420 ${x + 60} ${y} M1080 -100 Q${880 + s} 400 ${x + 130} ${y - 14}`} fill="none" stroke="#a08f68" strokeWidth="9" strokeLinecap="round" /><path d={`M${x - 52} ${y - 44} Q${x + 40} ${y + 6} ${x + 180} ${y - 72}`} fill="none" stroke="#7d3440" strokeWidth="13" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x - 48 + i * 44} ${y + 14 - Math.abs(i - 1.6) * 7} q${s * 0.3} 26 ${s * 0.4 - 4} 46`} fill="none" {...ink(7)} />)}
    <Glow x={520} y={1300} r={820} f={f} o={0.5 + n * 0.2} />{Array.from({ length: 12 }, (_, i) => { const t = (f * 0.024 + random("em" + i)) % 1; return <circle key={i} cx={330 + random("ex" + i) * 380 + Math.sin(f * 0.1 + i) * 30} cy={1350 - t * 1000} r={5 + random("er" + i) * 6} fill="#ffc25e" opacity={1 - t} />; })}
  </Shot>;
};
/** 17. He runs in and pulls her back. */
export const Pull: S = () => {
  const f = useCurrentFrame(), r = ez(f, 0, 9, 460, 0, out), b = ez(f, 13, 26, 0, 1, out), g = ez(f, 8, 12, 0, 1), ax = 490 + b * 110, bx = 790 + r + b * 60;
  return <Shot bg="kitchen" from={[60, 70, 1.02]} to={[115, 90, 1.12]} night={[380, 1300, 1700]}><Stove f={f} />
    <g transform={`translate(${ax} 1820) scale(-1.2 1.2)`}><Person who="maa" lid={f > 11 ? 0 : 0.35} look={f > 11 ? -0.5 : 0.4} brow="up" mouth={f > 11 ? 0.4 : 0} lean={6 - b * 17} nod={-b * 8} near={[150 - b * 30, -590 - b * 90]} nearHand="open" far={[180, -640 - b * 40]} farHand="open" /><g transform="scale(.86)"><Hang x={80 - b * 30} y={-600 - b * 40} l={240 - b * 20} d={60 - b * 130} f={f} /></g></g>
    <g transform={`translate(${bx} 1840) scale(-1.24 1.24)`}><Person who="beta" pose={f < 9 ? "run" : "stand"} walk={f * 0.6} lid={0} look={0.6} brow="up" mouth={0.5} lean={f < 9 ? 4 : 9 - b * 22} near={f < 9 ? undefined : [120 + g * 64, -505]} nearHand="flat" nearTurn={10} /></g>
  </Shot>;
};
/** 18. "Son, who are you?" */
export const WhoAreYou: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), q = f > 34;
  return <Shot bg="kitchen" bz={1.5} bx={260} by={40} blur={4} from={[-20, 0, 1]} to={[10, -40, 1.14]} night={[300, 1100, 1600]}><Glow x={120} y={1500} r={800} f={f} o={0.4} />
    <g transform="translate(255 2330) scale(1.86)"><Person who="maa" lid={lid(f, 26, 0.12)} look={0.8} lookY={-0.3} brow="up" mood="awe" mouth={m} nod={-6 + m * 3 + breathe(f)} lean={3} near={[104 + ez(f, 6, 18, 0, 46), -620 - ez(f, 6, 18, 0, 40)]} nearHand="open" nearTurn={-24} /></g>
    <g transform="translate(835 2400) scale(-1.86 1.86)"><Person who="beta" lid={q ? 0 : lid(f, 14, 0.15)} look={0.8} lookY={0.2} brow={q ? "worry" : "up"} mood="sad" mouth={q ? 0.2 : 0} nod={2 + ez(f, 30, 42, 0, -6)} arms="rest" /></g>
  </Shot>;
};
/** 19. Now he looks at his wife's hands. */
export const Turns: S = () => {
  const f = useCurrentFrame(), t = ez(f, 5, 18, 0, 1);
  return <Shot bg="kitchen" bz={1.2} bx={-120} blur={2.5} from={[0, 0, 1]} to={[20, 110, 1.28]} night={[380, 1200, 1700]}><Wrapped>
    <g transform="translate(800 2060) scale(-1.4 1.4)"><Person who="bahu" lid={lid(f, 26, 0.5)} look={0.5} lookY={0.5} brow="worry" mood="sad" nod={8} near={[130 + t * 24, -540 - t * 20]} nearHand="open" nearTurn={-10} far={[150 + t * 26, -500]} farHand="open" /></g>
    <g transform="translate(265 2090) scale(1.42)"><Person who="beta" lid={f > 20 ? 0.25 : lid(f, 8, 0.1)} look={0.8} lookY={t} brow={t > 0.6 ? "worry" : "up"} mood="sad" mouth={t * 0.2} nod={t * 12} lean={t * 5} near={[60 + t * 80, -470 - t * 6]} nearHand="open" far={[92, -420]} /></g>
  </Wrapped></Shot>;
};
/** 20. Both burned, both bandaged. */
export const Burned: S = () => {
  const f = useCurrentFrame(), j = Math.sin(f * 1.3) * 3, o = ez(f, 5, 22, 0, 1), y = 1310;
  return <Shot bg="table" from={[0, 0, 1]} to={[0, 10, 1.16]} night={[540, 1000, 1600]}><Glow x={100} y={500} r={900} f={f} o={0.3} /><Wrapped>
    <g transform={`translate(330 ${y + j}) rotate(-98) scale(1.24 -1.24)`}><BigPalm who="bahu" /></g><g transform={`translate(750 ${y - j}) rotate(-82) scale(1.24)`}><BigPalm who="bahu" loose={o} /></g>
    <path d={`M700 ${y - 40} Q${640 - o * 20} ${y + 120 * o} ${664 + Math.sin(f * 0.3) * 8} ${y - 30 + o * 330} L${722 + Math.sin(f * 0.3) * 8} ${y - 26 + o * 330} Q${706} ${y + 130 * o} 760 ${y - 20}Z`} fill="#e2d8bf" {...ink(7)} opacity={o > 0.05 ? 1 : 0} /></Wrapped>
  </Shot>;
};
/** 21. Memory: every evening she feeds Amma first. */
export const Fed: S = () => {
  const f = useCurrentFrame(), g = ez(f, 4, 18, 0, 1), c = f > 18 ? Math.abs(Math.sin(f * 0.38)) * 0.3 : g * 0.4;
  return <Memory><Shot bg="home" by={-60} from={[0, 100, 1.02]} to={[0, -30, 1.27]}><Hands.Provider value="bare">
    <g transform="translate(320 1700) scale(1.24)"><Person who="maa" pose="floor" lid={lid(f, 26, 0.25)} look={0.8} mood="smile" mouth={c} nod={g * 4 + breathe(f)} near={[40, -470]} far={[90, -470]} /></g>
    <g transform="translate(800 1705) scale(-1.24 1.24)"><Person who="bahu" pose="floor" lid={lid(f, 34, 0.25)} look={0.8} mood="smile" nod={4 + breathe(f, 2)} lean={3 + g * 4} near={[90 + g * 100, -540 - g * 150]} nearTurn={-10} prop={<path d="M44 -34 Q96 -52 112 -6 Q104 36 50 28Z" fill="#d9b06c" {...ink(5)} />} far={[120, -480]} farHand="open" /></g>
    <g transform="translate(550 1680)"><ellipse rx="150" ry="36" fill="#8a7358" {...ink(7)} /><ellipse cy="-14" rx="104" ry="24" fill="#d9b06c" {...ink(5)} /></g></Hands.Provider>
  </Shot></Memory>;
};
const Memory: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill>{children}<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 52%, transparent 44%, rgba(255,236,196,.62) 100%)" }} /></AbsoluteFill>;
/** 22. Memory: her bare hands between the shawl and the fire. */
export const Saved: S = () => {
  const f = useCurrentFrame(), g = ez(f, 3, 15, 0, 1), u = ez(f, 16, 30, 0, 1), s = Math.sin(f * 0.3) * 14, sh = f > 14 && f < 24 ? Math.sin(f * 2.6) * 7 : 0;
  return <Memory><Shot bg="kitchen" bz={2} bx={380} by={-560} blur={6} from={[0, 40, 1]} to={[0, 0, 1.18]} night={[500, 1300, 1700]}><Hands.Provider value="bare">
    <path d="M-300 1560 Q540 1500 1400 1560 V2500 H-300Z" fill="#a9683f" {...ink(9)} /><ellipse cx="500" cy="1560" rx="430" ry="76" fill="#2a150c" {...ink(9)} />
    <g transform="translate(500 1570) scale(2.3 1.75)"><Flame f={f} /></g>
    <g transform={`translate(${sh + u * 90} ${-u * 300})`}>
      <path d={`M430 -400 Q${400 + s} 420 ${400 + s} 1130 Q${500 + s} 1190 ${640 + s} 1110 Q${690 + s * 0.6} 420 960 -400Z`} fill="#dccfae" {...ink(10)} /><path d={`M560 -300 Q${490 + s} 420 ${490 + s} 1120`} fill="none" stroke="#a08f68" strokeWidth="9" /><path d={`M${404 + s} 1080 Q${510 + s} 1140 ${640 + s} 1060`} fill="none" stroke="#7d3440" strokeWidth="13" />
      <g opacity={1 - u} transform={`translate(${470 + s} 1160) scale(.55 .7)`}><Flame f={f + 7} seed={3} /></g>
      <g transform={`translate(${350 + s - (1 - g) * 420} 1000) rotate(-104) scale(-.95 .95)`}><BigArm who="bahu" /></g><g transform={`translate(${690 + s + (1 - g) * 460} 960) rotate(108) scale(.95)`}><BigArm who="bahu" /></g></g>
    <Glow x={520} y={1250} r={820} f={f} o={0.6} />{Array.from({ length: 12 }, (_, i) => { const t = (f * 0.03 + random("sv" + i)) % 1; return <circle key={i} cx={330 + random("sx" + i) * 380 + Math.sin(f * 0.1 + i) * 30} cy={1300 - t * 1000} r={5 + random("sr" + i) * 7} fill="#ffc25e" opacity={1 - t} />; })}</Hands.Provider>
  </Shot></Memory>;
};
/** 21. "Amma forgets everything." */
export const Forgets: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start);
  return <Shot bg="kitchen" bz={1.4} bx={160} by={30} blur={3.5} from={[0, 0, 1]} to={[-10, -40, 1.14]} night={[200, 1200, 1650]}><Wrapped><Glow x={60} y={1500} r={700} f={f} o={0.4} />
    <g style={{ filter: "blur(2px)" }} transform="translate(250 1850) scale(1.02)"><Person who="maa" pose="floor" lid={lid(f, 20, 0.4)} look={Math.sin(f * 0.1)} mood="smile" nod={breathe(f) * 3} near={[60, -480]} far={[110, -480]} nearHand="flat" /></g>
    <g transform="translate(700 2480) scale(-2.05 2.05)"><Person who="bahu" lid={lid(f, 15, 0.35)} look={ez(f, 16, 24, 0.3, 0.9)} lookY={0.2} brow="worry" mood="sad" mouth={m} tear={((f * 0.03) + 0.2) % 1} nod={3 + m * 3} arms="chest" /></g>
  </Wrapped></Shot>;
};
/** 22. The lock was on the fire. */
export const LockFloor: S = () => {
  const f = useCurrentFrame(), g = ez(f, 8, 24, 0, 1);
  return <Shot bg="table" bz={1.3} by={-60} from={[0, 10, 1]} to={[0, -20, 1.2]} night={[420, 780, 1500 + g * 300]}>
    <g style={{ filter: "blur(5px)" }}><path d="M-300 -400 H1400 V560 H-300Z" fill="#8a5636" {...ink(9)} /><path d="M230 560 V330 Q430 120 640 330 V560Z" fill="#2a150c" {...ink(9)} /><g transform={`translate(435 560) scale(${1.05 + g * 0.35} ${0.9 + g * 0.45})`}><Flame f={f} /></g></g><Glow x={435} y={480} r={760} f={f} o={0.45 + g * 0.35} />
    <ellipse cx="560" cy="1260" rx="350" ry="56" fill="#1f0f08" opacity=".5" /><g transform="translate(570 1110) rotate(-16) scale(1.7)"><Lock bare /></g><g transform="translate(90 1430) rotate(97) scale(1.35)"><Shackle /></g>
    <path d="M770 1420 l60 -20 l26 40 l-50 30Z M700 1350 l34 -8 l8 26 l-30 10Z M390 1480 l44 6 l-10 32 l-38 -6Z" fill="#6d675c" {...ink(6)} />
  </Shot>;
};
/** 23. He kneels. */
export const Kneels: S = () => {
  const f = useCurrentFrame(), k = ez(f, 2, 14, 0, 1), h = ez(f, 22, 40, 0, 1);
  return <Shot bg="kitchen" bz={1.1} from={[0, 40, 1]} to={[10, 60, 1.2]} night={[330, 1250, 1800]}><Wrapped><Stove f={f} />
    <g transform="translate(800 1880) scale(-1.28 1.28)"><Person who="bahu" lid={lid(f, 30, 0.4)} look={0.6} lookY={0.8} brow="worry" mood={h > 0.5 ? "smile" : "sad"} nod={9} near={[60 + h * 110, -470 - h * 24]} nearHand="flat" nearTurn={10} far={[70, -420]} /></g>
    <g transform={`translate(300 ${1890 - (1 - k) * 30}) scale(1.28)`}><Person who="beta" pose="kneel" lid={0.6 + k * 0.4} look={0.4} brow="worry" mood="sad" tear={(f * 0.03) % 1} nod={6 + k * 14} lean={k * 9} arms="pray" /></g>
  </Wrapped></Shot>;
};
/** 24. Morning: she feeds Amma, and he himself hangs the lock. */
export const Morning: S = () => {
  const f = useCurrentFrame(), h = ez(f, 4, 20, 0, 1), g = ez(f, 8, 20, 0, 1);
  return <Shot bg="kdoor" by={-30} from={[0, 150, 1]} to={[10, 180, 1.12]}><Wrapped>
    <path d="M700 -300 H1200 L700 2300 H-200Z" fill="#ffe7ad" opacity=".2" />
    <g transform={`translate(408 ${1050 + (1 - h) * 50}) scale(.6)`}><Lock brass shut={0} /></g>
    <g transform="translate(175 1650) scale(1.04)"><Person who="beta" lid={lid(f, 30, 0.3)} look={0.9} lookY={ez(f, 6, 14, 0, 0.8)} brow="calm" mood="smile" nod={ez(f, 6, 18, 2, 10) + breathe(f, 3) * 2} lean={Math.sin(f * 0.1) * 2} near={[176 + h * 10, -440 - h * 34]} nearTurn={-20} /></g>
    <g transform="translate(520 1745) scale(.94)"><Person who="maa" pose="floor" lid={lid(f, 22, 0.25)} look={0.8} mood="smile" mouth={g * 0.35 * (f < 52 ? 1 : Math.abs(Math.sin(f * 0.4)))} nod={g * 4 + breathe(f)} near={[40, -470]} far={[90, -470]} /></g>
    <g transform="translate(905 1750) scale(-.96 .96)"><Person who="bahu" pose="floor" lid={lid(f, 36, 0.3)} look={0.8} mood="smile" nod={4 + breathe(f, 2)} lean={3 + g * 4} near={[110 + g * 88, -560 - g * 130]} nearTurn={-10} prop={<path d="M44 -34 Q96 -52 112 -6 Q104 36 50 28Z" fill="#d9b06c" {...ink(5)} />} far={[120, -480]} farHand="open" /></g>
    <g transform="translate(715 1735) scale(.86)"><ellipse rx="140" ry="32" fill="#8a7358" {...ink(7)} /><ellipse cy="-13" rx="98" ry="22" fill="#d9b06c" {...ink(5)} /></g></Wrapped>
  </Shot>;
};
/** Amma behind her, watching the lock. */
export const Watches: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="kdoor" bz={1.6} bx={-260} by={120} blur={4} from={[0, 0, 1]} to={[-20, -30, 1.12]} night={[760, 760, 1450]}>
    <g transform="translate(640 2560) scale(-2.4 2.4)"><Person who="maa" lid={lid(f, 15, 0.2)} look={0.8} lookY={ez(f, 3, 12, 0, 0.6)} brow="worry" mood="sad" nod={ez(f, 4, 20, -2, 6)} lean={2} arms="pray" /></g>
  </Shot>;
};
/** Her bowl is empty. */
export const EmptyBowl: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 12, 60, 0, out), j = Math.sin(f * 1.1) * 3;
  return <Shot bg="kdoor" bz={2} bx={200} by={-200} blur={5} from={[0, 10, 1]} to={[0, 90, 1.26]} night={[540, 900, 1400]}><g transform={`translate(0 ${u + j})`}>
    <path d="M250 1000 Q280 1330 540 1340 Q800 1330 830 1000Z" fill="#8a5a3c" {...ink(11)} /><path d="M270 1070 Q330 1280 480 1318 Q330 1230 318 1050Z" fill="#b57d57" opacity=".7" /><path d="M292 1140 Q540 1200 788 1140" fill="none" stroke="#5a3524" strokeWidth="8" />
    <ellipse cx="540" cy="1000" rx="292" ry="84" fill="#a87149" {...ink(11)} /><ellipse cx="540" cy="1008" rx="246" ry="60" fill="#4b2b1b" {...ink(6)} /><path d="M400 1030 Q540 1062 690 1026" fill="none" stroke="#7a4a30" strokeWidth="9" strokeLinecap="round" />
    <g transform="translate(262 1190) rotate(-140) scale(-1.05 1.05)"><BigArm who="maa" /></g><g transform="translate(818 1190) rotate(140) scale(1.05)"><BigArm who="maa" /></g></g>
  </Shot>;
};
/** The fist closes hard on the key. */
export const FistKey: S = () => {
  const f = useCurrentFrame(), q = ez(f, 4, 14, 0, 1), j = q * Math.sin(f * 2.1) * 3;
  return <Shot bg="hut" bz={1.8} bx={-60} by={100} blur={5} from={[0, 40, 1]} to={[0, 20, 1.2]} night={[600, 850, 1400]}>
    <g transform={`translate(${540 + j} ${1120 - q * 60})`}><g transform={`translate(-14 ${64 - q * 20}) rotate(-68) scale(1.75)`}><Key /></g><g transform={`rotate(${166 + q * 6}) scale(${1.72 - q * 0.06})`}><BigArm who="bahu" /></g></g>
  </Shot>;
};
/** Two neighbours, close: "she is cruel". */
export const Gossip: S = () => {
  const f = useCurrentFrame(), m = Math.abs(Math.sin(f * 0.62)) * 0.5;
  return <Shot bg="village" bz={1.5} by={60} blur={4} from={[0, 0, 1]} to={[-20, -20, 1.15]}>
    <g style={{ filter: "blur(2.5px)" }}><Talkers back f={f} side={-1} who={["jawan", "buzurg", "tajir"]} x={860} /></g>
    <g transform="translate(850 2360) scale(-1.62 1.62)"><Person who="kisan" lid={lid(f, 20, 0.1)} look={0.8} brow={f > 12 ? "up" : "stern"} nod={-2 + ez(f, 14, 24, 0, 7)} lean={1} arms="belt" /></g>
    <g transform="translate(225 2330) scale(1.62)"><Person who="aurat" lid={lid(f, 28, 0.22)} look={0.8} brow="stern" mood="sad" mouth={m} nod={2 + m * 6} lean={2} near={[128, -690 + Math.sin(f * 0.4) * 10]} nearHand="flat" nearTurn={-40} /></g>
  </Shot>;
};
/** His face, shouting. */
export const ShoutFace: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start);
  return <Shot bg="kdoor" bz={1.8} bx={-160} by={120} blur={5} from={[0, 0, 1]} to={[-20, -20, 1.14]} night={[300, 950, 1500]}>
    <g transform="translate(640 2760) scale(-2.45 2.45)"><Person who="beta" lid={0.04} look={0.8} brow="stern" mood="sad" mouth={Math.max(0.2, m)} nod={-3 + m * 6} lean={3 + ez(f, 0, 10, 0, 5)} near={[130, -600 - m * 20]} nearHand="fist" /></g>
  </Shot>;
};
/** He sees the fire at her shawl. */
export const SonSees: S = () => {
  const f = useCurrentFrame(), e = ez(f, 2, 9, 0, 1, out);
  return <Shot bg="kdoor" bz={1.7} bx={-200} by={100} blur={5} from={[20, 0, 1]} to={[-20, -20, 1.2]} night={[200, 1150, 1650]}>
    <g transform="translate(660 2730) scale(-2.35 2.35)"><Person who="beta" lid={0.16 - e * 0.16} look={0.8} lookY={0.2} brow="up" mood="awe" mouth={e * 0.55} nod={-e * 5} lean={-3 + e * 8} near={[110 + e * 50, -560 - e * 60]} nearHand="open" nearTurn={-20} /></g><Glow x={60} y={1300} r={980} f={f} o={0.6} />
  </Shot>;
};
/** His own mother does not know him. */
export const Unknown: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="kitchen" bz={1.7} bx={-60} by={80} blur={5} from={[0, 0, 1]} to={[-10, -40, 1.16]} night={[260, 1000, 1500]}>
    <g transform="translate(650 2800) scale(-2.4 2.4)"><Person who="beta" lid={ez(f, 12, 22, 0.05, 0.4)} look={0.8} lookY={ez(f, 10, 20, 0.2, 0.7)} brow="worry" mood="sad" mouth={ez(f, 8, 16, 0.3, 0)} tear={Math.min(0.99, f / 34)} nod={ez(f, 6, 24, -3, 7)} arms="chest" /></g>
  </Shot>;
};
/** Memory: a moment later the meal is gone from her mind. */
export const Blank: S = () => {
  const f = useCurrentFrame();
  return <Memory><Shot bg="home" bz={1.5} bx={120} by={40} blur={4} from={[0, 0, 1]} to={[10, -30, 1.16]}>
    <g transform="translate(470 2380) scale(2.3)"><Person who="maa" pose="stand" lid={lid(f, 16, 0.15)} look={ez(f, 2, 14, 0.8, -0.8)} lookY={-0.5} brow="worry" mood="sad" nod={-3 + ez(f, 4, 20, 0, 5)} lean={Math.sin(f * 0.12) * 2} near={[136, -590]} nearHand="open" nearTurn={14} /></g>
  </Shot></Memory>;
};
/** Memory: the pain in her own hands. */
export const Hurt: S = () => {
  const f = useCurrentFrame(), e = ez(f, 0, 8, 0, 1, out), j = Math.sin(f * 2.2) * 5 * Math.exp(-f / 16);
  return <Memory><Shot bg="kitchen" bz={1.6} bx={160} by={40} blur={4} from={[0, 0, 1]} to={[0, -20, 1.16]} night={[250, 1200, 1650]}><Hands.Provider value="bare">
    <g transform={`translate(${620 + j} 2480) scale(-2.15 2.15)`}><Person who="bahu" lid={e} look={0.5} lookY={0.8} brow="worry" mood="sad" mouth={e * 0.3} tear={f > 9 ? Math.min(0.99, (f - 9) / 26) : 0} nod={6 + e * 6} lean={-e * 4} near={[150, -600 - e * 24]} nearHand="open" nearTurn={-20} far={[210, -570 - e * 20]} farHand="open" /></g><Glow x={40} y={1500} r={900} f={f} o={0.55} /></Hands.Provider>
  </Shot></Memory>;
};
/** The lock stood between her and this. */
export const OnFire: S = () => {
  const f = useCurrentFrame(), g = ez(f, 0, 14, 0.7, 1, out);
  return <Shot bg="kitchen" bz={2} bx={380} by={-560} blur={6} from={[0, 30, 1]} to={[0, -10, 1.18]} night={[540, 1200, 1700]}>
    <g style={{ filter: "blur(5px)" }}><path d="M-300 1700 Q540 1640 1400 1700 V2500 H-300Z" fill="#a9683f" {...ink(9)} /><g transform={`translate(540 1710) scale(${2.9 * g} ${2.6 * g})`}><Flame f={f} /></g></g><Glow x={540} y={1200} r={900} f={f} o={0.7} />
    <path d="M-40 560 H1120 V650 H-40Z" fill="#6d675c" {...ink(9)} /><g transform={`translate(540 960) rotate(${Math.sin(f * 0.22) * 4}) scale(1.75)`}><Lock /></g>
  </Shot>;
};
/** Her bandaged hand on his. */
export const Forgiven: S = () => {
  const f = useCurrentFrame(), h = ez(f, 0, 12, 0, 1);
  return <Shot bg="kitchen" bz={1.5} by={-160} blur={4} from={[10, 30, 1]} to={[0, 0, 1.15]} night={[330, 1100, 1700]}><Wrapped><Glow x={120} y={1500} r={900} f={f} o={0.45} />
    <g transform="translate(180 2470) scale(1.95)"><Person who="beta" pose="kneel" lid={1} brow="worry" mood="sad" nod={20 - h * 4} lean={9} arms="pray" /></g>
    <g transform="translate(945 2580) scale(-2.1 2.1)"><Person who="bahu" lid={lid(f, 20, 0.4)} look={0.7} lookY={0.8} brow="worry" mood="smile" tear={Math.min(0.99, f / 36)} nod={11} lean={4} near={[130 + h * 78, -480 - h * 10]} nearHand="flat" nearTurn={10} /></g>
  </Wrapped></Shot>;
};
/** The new lock, closed by his hand: back to the first picture. */
export const BrassShut: S = () => {
  const f = useCurrentFrame(), s = ez(f, 14, 17, 0, 1, Easing.in(Easing.quad)), y = 1010 - s * 14, w = ez(f, 21, 36, 0, 1);
  return <Shot bg="kdoor" bz={2.5} bx={300} by={-330} blur={3} from={[0, 40, 1]} to={[10, 50, 1.34]}>
    <path d="M250 640 H830 V730 H250Z" fill="#6d675c" {...ink(9)} /><circle cx="300" cy="685" r="17" fill="#3f3b35" {...ink(5)} /><circle cx="780" cy="685" r="17" fill="#3f3b35" {...ink(5)} />
    <g transform={`translate(540 ${y}) rotate(${Math.sin(f * 0.5) * (f > 16 ? 3 * Math.exp(-(f - 16) / 8) : 0)}) scale(1.9)`}><Lock brass shut={s} /></g>
    <g transform={`translate(${330 - w * 300} ${1190 - s * 14 + w * 260}) rotate(-128) scale(-.92 .92)`}><BigArm who="beta" /></g><Wrapped><g transform={`translate(${790 + (1 - s) * 60 + w * 300} ${1180 - s * 14 + w * 260}) rotate(122) scale(.9)`}><BigArm who="bahu" /></g></Wrapped>
    <path d="M700 -300 H1300 L700 2300 H-200Z" fill="#ffe7ad" opacity=".16" />
  </Shot>;
};
void INK;

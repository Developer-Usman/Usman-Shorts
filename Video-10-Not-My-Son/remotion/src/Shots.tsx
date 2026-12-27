import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ink, Person, BigArm, Lamp, Mala, SchoolBag, Bowl, Chair, CaseFile, PhotoCard, DeathPaper, Desk, Gavel, Who } from "./Art";
import mouths from "./mouth.json";

const M = mouths as number[];
const ez = (f: number, a: number, b: number, x: number, y: number, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
type Cam = [number, number, number];
/** Painted place behind, inked people in front. The camera glides from one framing to the next; `push` = frames in which it moves. */
const Shot: React.FC<{ bg: string; from: Cam; to: Cam; push?: [number, number]; flat?: boolean; bz?: number; bx?: number; by?: number; blur?: number; night?: [number, number, number]; tint?: string; over?: React.ReactNode; children: React.ReactNode }> = ({ bg, from, to, push, flat, bz = 1, bx = 0, by = 0, blur = 1.5, night, tint, over, children }) => {
  const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig();
  const k = push ? ez(f, push[0], push[1], 0, 0.86) + 0.14 * (f / n) : f / n, v = from.map((a, i) => a + (to[i] - a) * k);
  const d = flat ? 1 : 0.55, z = 1 + (v[2] - 1) * d, fl = 1 + Math.sin(f * 0.9) * 0.025 + Math.sin(f * 2.3) * 0.015;
  return <AbsoluteFill style={{ backgroundColor: "#2b1a12", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z}) translate(${-v[0] * d}px, ${-v[1] * d}px)` }}><Img src={staticFile(`bg-${bg}.webp`)} style={{ position: "absolute", left: -210, top: -290, width: 1500, height: 2500, maxWidth: "none", transform: `translate(${bx}px, ${by}px) scale(${bz})` }} /></AbsoluteFill>
    {tint ? <AbsoluteFill style={{ mixBlendMode: "multiply", backgroundColor: tint }} /> : null}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${v[2].toFixed(4)}) translate(${(-540 - v[0]).toFixed(2)} ${(-960 - v[1]).toFixed(2)})`}>{children}</g></svg>
    {night ? <><AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(circle ${night[2] * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, #fff8e6 0, #fff2da 26%, #fce0c0 52%, #f2d8c2 78%, #e6cebc 100%)` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle ${night[2] * 0.42 * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, rgba(255,176,74,.62), rgba(255,140,50,.18) 45%, transparent)` }} /></> : null}{over}
  </AbsoluteFill>;
};
/** The same drawing as a soft shadow on the wall. */
export const Shade: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 0.42 }) => <g style={{ filter: "brightness(0) sepia(1) blur(7px)", opacity: o }}>{children}</g>;
type S = React.FC<{ start: number }>;
export const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
export const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;


const cut = (f: number, at: number, A: React.ReactNode, B: React.ReactNode) => f < at ? A : <Sequence from={at}>{B}</Sequence>;
export const cut3 = (f: number, a: number, b: number, A: React.ReactNode, B: React.ReactNode, C: React.ReactNode) => f < a ? A : f < b ? <Sequence from={a}>{B}</Sequence> : <Sequence from={b}>{C}</Sequence>;
/** Lamp on the shelf of the room, with its glow. */
export const ShelfLamp: React.FC<{ f: number; x?: number; y?: number; s?: number }> = ({ f, x = 200, y = 884, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="50" cy="-50" r={150 + Math.sin(f * 0.8) * 5} fill="#ffb650" opacity=".3" style={{ filter: "blur(26px)" }} /><Lamp f={f} /></g>;
const NIGHT = "#c2b6c4";
/** Somebody talking without sound: the narrator speaks, lips only move. */
const lips = (f: number, o = 0) => Math.max(0, Math.sin(f * 0.75 + o) * 0.34 + Math.sin(f * 0.41 + o) * 0.22);
/** Villagers in a row: [x, who, size sign], feet at y; they sway, some lift an arm. */
const Row: React.FC<{ p: [number, Who, number][]; y: number; s: number; f: number; o?: number; glad?: boolean }> = ({ p, y, s, f, o = 0, glad }) => <>{p.map(([x, w, d], i) => { const q = i + o, up = glad && q % 2 === 0; return <g key={i} transform={`translate(${x} ${y + (glad ? Math.abs(Math.sin(f * 0.27 + q)) * -16 : 0)}) scale(${d * s} ${s})`}><Person who={w} lean={Math.sin(f * 0.16 + q) * 2.2 + 2} nod={Math.sin(f * 0.2 + q * 1.7) * 5} look={0.7} lid={lid(f, 9 + q * 5, 0.18)} brow={q % 3 ? "up" : "calm"} mood={glad ? "smile" : "calm"} mouth={glad ? lips(f, q * 1.3) + 0.12 : lips(f, q)} near={up ? [120 + Math.sin(f * 0.3 + q) * 30, -950 + Math.cos(f * 0.3 + q) * 24] : undefined} nearHand={up ? "open" : undefined} /></g>; })}</>;

/** 1. The village cheers the son who has come home. */
const Cheer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[0, 40, 1.0]} to={[10, 10, 1.26]} blur={2}>
    <Row f={f} y={1440} s={0.84} glad p={[[40, "g1", 1], [215, "g5", 1], [380, "g3", 1], [700, "g6", -1], [865, "g2", -1], [1040, "g8", -1]]} />
    <g transform="translate(560 1600) scale(-1.02 1.02)"><Person who="nakli" nod={-4 + Math.sin(f * 0.22) * 3} look={Math.sin(f * 0.13) * 0.7} lid={lid(f, 17, 0.16)} mood="smile" near={[ez(f, 0, 9, 60, 118), ez(f, 0, 9, -480, -612)]} nearHand="flat" nearTurn={-38} far={[ez(f, 0, 9, 80, 140), ez(f, 0, 9, -480, -616)]} farHand="flat" farTurn={-40} /><g transform="translate(-92 -716) scale(.72)">{Array.from({ length: 13 }, (_, i) => { const k = i / 12, x = k * 262, y = Math.sin(k * Math.PI) * 250 + Math.sin(f * 0.2 + i) * 3; return <g key={i} transform={`translate(${x} ${y})`}><circle r="31" fill={i % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} /><path d="M-16 -6 Q0 -20 16 -6 M-14 10 Q0 -2 14 10" fill="none" {...ink(3)} opacity=".5" /></g>; })}</g></g>
    <Row f={f} y={1900} s={1.04} o={3} glad p={[[30, "g4", 1], [240, "g2", 1], [860, "g7", -1], [1060, "g1", -1]]} /></Shot>; };
const Lifted: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-30, 30, 1.04]} to={[30, -20, 1.3]} bz={1.4} by={60} blur={6}>
    <Row f={f} y={1980} s={1.3} glad p={[[60, "g8", 1], [330, "g6", 1], [800, "g3", -1], [1040, "g5", -1]]} />
    <g transform={`translate(600 ${2520 + Math.sin(f * 0.3) * 10}) scale(-1.86 1.86)`}><Person who="nakli" noShadow lean={Math.sin(f * 0.2) * 2} nod={-5 + Math.sin(f * 0.3) * 4} look={ez(f, 8, 16, 0.8, -0.5)} lid={lid(f, 20, 0.14)} brow="up" mood="smile" mouth={0.3 + lips(f) * 0.5} near={[-150, -930 + Math.sin(f * 0.3) * 16]} nearBend={-1} nearHand="open" far={[230, -930 + Math.cos(f * 0.3) * 16]} farHand="open" /></g></Shot>; };
export const S1: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Cheer />, <Lifted />); };

/** 2. Only the mother does not cheer: she looks at his head. */
const Stares: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-20, 40, 1.04]} to={[40, -60, 1.42]} bz={1.25} by={40} blur={5}>
    <g opacity=".96" style={{ filter: "blur(2.5px)" }}><Row f={f} y={1820} s={1.12} glad p={[[70, "g1", 1], [270, "g8", 1], [800, "g5", 1], [1010, "g3", 1]]} /></g>
    <g transform="translate(500 2480) scale(1.88)"><Person who="maa" noShadow nod={ez(f, 4, 20, 4, -7)} look={ez(f, 3, 12, -0.3, 0.9)} lookY={ez(f, 6, 18, 0.3, -0.9)} lid={lid(f, 24, 0.12)} brow="worry" mood="sad" near={[ez(f, 6, 20, 20, 44), ez(f, 6, 20, -560, -640)]} nearHand="flat" nearTurn={-26} /></g></Shot>; };
const HisHead: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[40, 60, 1.0]} to={[90, -40, 1.36]} bz={1.7} by={80} blur={12}>
    <g style={{ filter: "blur(5px)" }}><Row f={f} y={2350} s={1.6} glad p={[[60, "g6", 1], [1010, "g2", -1]]} /></g>
    <g transform="translate(560 3680) scale(-2.9 2.9)"><Person who="nakli" noShadow nod={ez(f, 0, 26, -7, 6) + Math.sin(f * 0.3) * 2} look={ez(f, 5, 13, 0.7, -0.8)} lid={lid(f, 14, 0.2)} mood="smile" mouth={lips(f) * 0.7} near={[60, -430]} /></g></Shot>; };
export const S2: S = () => { const f = useCurrentFrame(); return cut(f, 40, <Stares />, <HisHead />); };

/** 3. 1977: her real boy, with the scar; he leaves; the lane stays empty. */
const Goodbye: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 5, 17, 0, 1);
  return <Shot bg="lane" from={[0, 30, 1.03]} to={[40, -50, 1.34]} bz={1.25} by={60} blur={4} tint="#f4dcb8">
    <g transform="translate(760 2150) scale(-1.62 1.62)"><Person who="ladka" noShadow scar nod={ez(f, 8, 20, -4, 6)} look={ez(f, 14, 22, 0.8, 0.2)} lid={lid(f, 15, 0.12)} mood="smile" near={[-10, -500]} nearHand="fist" /><g transform="scale(.8)"><g transform="translate(-14 -536)"><SchoolBag l={150} /></g></g></g>
    <g transform="translate(250 2150) scale(1.62)"><Person who="maa" noShadow lean={5} nod={5} look={0.8} lookY={0.3} lid={lid(f, 23, 0.3)} mood="smile" near={[-20, -470]} far={[ez(h, 0, 1, 150, 236), ez(h, 0, 1, -560, -876) + Math.sin(f * 0.35) * 9]} farBend={-1} farHand="flat" farTurn={-24} /></g></Shot>; };
const Leaves: React.FC = () => { const f = useCurrentFrame(), s = 1.02 - f * 0.0062;
  return <Shot bg="khetDin" from={[0, 60, 1.0]} to={[0, 0, 1.16]} blur={1.5}>
    <g transform={`translate(${690 + f * 1.2} ${1690 - f * 5.4}) scale(${-s} ${s})`}><Person who="ladka" scar walk={f * 0.34} nod={-3} look={0.8} mood="smile" mouth={f > 8 && f < 22 ? 0.3 : 0} lid={lid(f, 26, 0.12)} near={[-214 + Math.sin(f * 0.55) * 40, -930]} nearBend={-1} nearHand="open" far={[92, -470]} /><g transform="scale(.8)"><g transform="translate(96 -520)"><SchoolBag l={150} /></g></g></g>
    <g transform="translate(120 2560) scale(1.7)"><Person who="maa" noShadow lean={3} nod={-4} look={0.9} lookY={-0.2} lid={0.2} mood="smile" near={[34, -590]} nearHand="flat" nearTurn={-10} far={[232 + Math.sin(f * 0.5) * 26, -850]} farHand="open" /></g></Shot>; };
const Waits: React.FC = () => { const f = useCurrentFrame(), n = ez(f, 0, 34, 0, 1);
  return <Shot bg="sehan" from={[40, 30, 1.02]} to={[-60, -20, 1.36]} bz={1.1} blur={2.5} night={[230, 1060, 1500 - n * 240]} tint={NIGHT}>
    <g transform="translate(420 1880) scale(1.28)"><Person who="maa" nod={ez(f, 4, 26, -5, 8)} look={ez(f, 6, 14, 0.9, 0.4)} lookY={ez(f, 16, 26, -0.2, 0.8)} lid={ez(f, 10, 28, 0.2, 0.5)} brow="worry" mood="sad" near={[78, -690]} nearTurn={-30} far={[150, -470]} farProp={<g transform="rotate(-10) translate(40 74)"><Lamp f={f} /></g>} tear={ez(f, 14, 33, 0, 0.88)} /></g></Shot>; };
export const S3: S = () => { const f = useCurrentFrame(); return cut3(f, 38, 78, <Goodbye />, <Leaves />, <Waits />); };

/** 4. Four years later a stranger in saffron walks into the village. */
const Arrives: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="village" from={[-20, 40, 1.0]} to={[20, 10, 1.2]} blur={2}>
    <g transform="translate(150 1420) scale(.72)"><Person who="g5" look={0.9} nod={ez(f, 6, 14, 6, -2)} lid={lid(f, 20, 0.2)} brow="up" near={[70, -700]} /></g><g transform="translate(930 1430) scale(-.72 .72)"><Person who="g4" look={0.9} nod={ez(f, 4, 12, 6, -3)} lid={0.16} brow="up" arms="chest" /></g><g transform="translate(790 1400) scale(-.7 .7)"><Person who="g3" look={0.9} lid={lid(f, 9)} lean={3} /></g>
    <g transform={`translate(${340 + f * 6.6} ${1590 + f * 2.2}) scale(${1.02 + f * 0.004})`}><Person who="nakli" walk={f * 0.34} nod={3} look={0.4} lookY={0.2} lid={lid(f, 16, 0.24)} near={[128, -548 + Math.sin(f * 0.34) * 8]} nearHand="flat" nearTurn={-8} far={[92, -420]} /><g transform={`translate(214 ${-578 + Math.sin(f * 0.34) * 8})`}><Bowl /></g></g></Shot>; };
const Feet: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="village" from={[-30, 0, 1.04]} to={[40, 0, 1.2]} bz={1.7} by={-260} blur={6}>
    <g transform={`translate(${330 + f * 15} 1420) scale(2.5)`}><Person who="nakli" walk={f * 0.36 + 1} near={[-40, -500]} /></g>
    <g fill="#e6c48c" opacity=".55" style={{ filter: "blur(9px)" }}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={180 + i * 90 + f * 9} cy={1470 - ((f * 3 + i * 17) % 60)} r={28 + ((f * 2 + i * 13) % 40)} />)}</g></Shot>; };
export const S4: S = () => { const f = useCurrentFrame(); return cut(f, 36, <Arrives />, <Feet />); };

/** 5. The beggar says he is the lost boy. */
const Begs: React.FC = () => { const f = useCurrentFrame(), c = ez(f, 8, 16, 0, 1, Easing.in(Easing.quad));
  return <Shot bg="gali" from={[60, 60, 1.05]} to={[110, 20, 1.3]} bz={1.3} blur={5}>
    <g transform="translate(300 2140) scale(1.5)"><Person who="nakli" noShadow lean={4} nod={4} look={0.8} lid={lid(f, 18, 0.24)} brow="worry" near={[178, -560]} nearHand="flat" nearTurn={-6} far={[120, -480]} /><g transform="translate(262 -592)"><Bowl coins={f > 15 ? 3 : 2} /></g></g>
    <g transform="translate(980 2140) scale(-1.5 1.5)"><Person who="g7" noShadow lean={3} nod={3} look={0.7} lookY={0.4} lid={0.22} near={[150, -720 + c * 6]} nearHand="flat" nearTurn={10} /></g>
    {f > 6 && f < 17 ? <ellipse cx="716" cy={1090 + c * 150} rx="28" ry="12" fill="#d9d2bd" {...ink(5)} transform={`rotate(${c * 160} 716 ${1090 + c * 150})`} /> : null}</Shot>; };
const Claims: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="gali" from={[20, 40, 1.04]} to={[-30, -30, 1.36]} bz={1.5} by={40} blur={8}>
    <Row f={f} y={2080} s={1.32} o={2} p={[[90, "g5", 1], [330, "g3", 1], [840, "g4", -1], [1030, "g2", -1]]} />
    <g transform="translate(560 2700) scale(-2.06 2.06)"><Person who="nakli" noShadow nod={ez(f, 2, 14, 7, -4)} look={ez(f, 4, 12, -0.2, 0.7)} lid={lid(f, 21, 0.18)} brow="worry" mouth={lips(f, 1) + 0.1} near={[ez(f, 2, 12, -10, 36), ez(f, 2, 12, -460, -616)]} nearHand="flat" nearTurn={-14} /></g></Shot>; };
export const S5: S = () => { const f = useCurrentFrame(); return cut(f, 27, <Begs />, <Claims />); };

/** 6. The rich father, nearly blind. */
const Stick: React.FC = () => <g><path d="M0 -20 V560" {...ink(30)} /><path d="M0 -20 V560" stroke="#8f5a38" strokeWidth="18" /><circle cy="-30" r="27" fill="#c79a45" {...ink(6)} /></g>;
const RichRoom: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[0, 60, 1.0]} to={[-20, 40, 1.2]} blur={2}>
    <g transform="translate(500 1700) scale(1.18)"><Chair /><Person who="baap" pose="sit" nod={ez(f, 6, 22, 5, -5)} look={ez(f, 5, 18, -0.2, 0.7)} lid={lid(f, 14, 0.3)} near={[222, -636]} far={[226, -650]} /><g transform="translate(246 -498)"><Stick /></g></g>
    <g transform={`translate(${1040 - ez(f, 0, 26, 0, 100)} 1600) scale(-.92 .92)`}><Person who="g2" nod={8} lookY={0.6} look={0.5} lid={0.3} near={[60, -600]} nearHand="flat" far={[80, -590]} farHand="flat" walk={f < 26 ? f * 0.3 : 0} /></g></Shot>; };
const BlindEyes: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-20, 40, 1.06]} to={[50, -70, 1.42]} bz={1.6} by={60} blur={9}>
    <g transform="translate(440 3080) scale(2.3)"><Person who="baap" noShadow nod={ez(f, 4, 20, -4, 6)} look={ez(f, 4, 20, -0.7, 0.8)} lid={lid(f, 23, 0.1)} brow="worry" near={[-20, -480]} far={[ez(f, 6, 18, 180, 236), ez(f, 6, 18, -600, -800)]} farHand="open" farTurn={-10} /></g></Shot>; };
export const S6: S = () => { const f = useCurrentFrame(); return cut(f, 33, <RichRoom />, <BlindEyes />); };

/** 7. "If you say he is my son, I will keep him." */
const FeelsFace: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame(), h = ez(f, 0, 10, 0, 1);
  return <Shot bg="baithak" from={[0, 20, 1.04]} to={[20, -40, 1.3]} bz={1.4} by={60} blur={6}>
    <g transform="translate(860 2380) scale(-1.72 1.72)"><Person who="nakli" noShadow nod={ez(f, 6, 20, -2, 7)} look={0.6} lid={ez(f, 16, 26, 0.2, 0.55)} mood={f > 26 ? "smile" : "calm"} near={[-90, -400]} /></g>
    <g transform="translate(250 2400) scale(1.74)"><Person who="baap" noShadow lean={4} nod={-3 + Math.sin(f * 0.25) * 3} look={0.2} lookY={-0.4} lid={0.16} brow="worry" mouth={m} near={[-20, -460]} far={[ez(h, 0, 1, 170, 226), ez(h, 0, 1, -560, -800 + Math.sin(f * 0.4) * 12)]} farHand="flat" farTurn={-14} /></g></Shot>; };
const Keeps: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-10, 0, 1.02]} to={[40, -40, 1.3]} bz={1.7} by={60} blur={10}>
    <g transform="translate(980 3180) scale(-2.3 2.3)"><Person who="nakli" noShadow nod={ez(f, 4, 14, 2, 8)} look={0.7} lookY={0.4} lid={lid(f, 12, 0.24)} mood="smile" near={[60, -440]} /></g>
    <g transform="translate(330 3080) scale(2.3)"><Person who="baap" noShadow nod={-2 + m * 5} look={0.1} lookY={-0.3} lid={lid(f, 25, 0.14)} brow="up" mouth={m} near={[ez(f, 5, 16, 100, 196), ez(f, 5, 16, -560, -660)]} nearHand="flat" nearTurn={-8} /></g></Shot>; };
export const S7: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start); return cut(f, 56, <FeelsFace m={m} />, <Keeps m={m} />); };

/** 8. She looks for the scar her son has. */
const Searches: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-10, 30, 1.04]} to={[40, -60, 1.34]} bz={1.4} by={50} blur={7}>
    <g transform="translate(800 2560) scale(-1.72 1.72)"><Person who="nakli" noShadow nod={10} look={ez(f, 8, 16, 0.4, -0.7)} lookY={0.4} lid={lid(f, 18, 0.26)} near={[-60, -430]} /></g>
    <g transform="translate(240 2280) scale(1.76)"><Person who="maa" noShadow lean={6} nod={7} look={0.9} lookY={0.2} lid={lid(f, 24, 0.12)} brow="worry" mood="sad" near={[-30, -480]} far={[ez(f, 0, 10, 180, 248), ez(f, 0, 10, -620, -880) + Math.sin(f * 0.5) * 8]} farBend={-1} farHand="flat" farTurn={-20} /></g></Shot>; };
const headShot = (who: Who, f: number, y: number, x: number, extra: { scar?: boolean; memory?: boolean }) => <Shot bg={extra.memory ? "lane" : "baithak"} from={[30, -60, 1.06]} to={[70, -120, 1.42]} bz={1.7} by={60} blur={13} tint={extra.memory ? "#ffe2b0" : undefined}>
  <g transform={who === "ladka" ? "translate(420 3500) scale(-3.4 3.4)" : "translate(420 3560) scale(-2.8 2.8)"}><Person who={who} noShadow scar={extra.scar} nod={3 + Math.sin(f * 0.14) * 2} look={ez(f, 8, 18, 0.7, 0)} lid={lid(f, 20, 0.18)} mood={who === "ladka" ? "smile" : "calm"} near={[-80, -430]} /></g>
  <g transform={`translate(${x} ${y}) rotate(66) scale(1.12)`}><BigArm who="maa" finger /></g></Shot>;
const Remembers: React.FC = () => { const f = useCurrentFrame(); return headShot("ladka", f, ez(f, 6, 30, 690, 850), ez(f, 0, 8, 1000, 765) - ez(f, 8, 30, 0, 50), { scar: true, memory: true }); };
export const S8: S = () => { const f = useCurrentFrame(); return cut(f, 31, <Searches />, <Remembers />); };
/** 9. The same place on this man's head: nothing. */
export const S9: S = () => { const f = useCurrentFrame(); return headShot("nakli", f, ez(f, 0, 14, 690, 830) - ez(f, 22, 40, 0, 90), ez(f, 0, 9, 880, 770) + ez(f, 20, 40, 0, 380), {}); };

/** 10. "This liar is not my son." */
const Liar: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-20, 20, 1.04]} to={[50, -60, 1.38]} bz={1.6} by={50} blur={9}>
    <g transform="translate(430 2880) scale(2.24)"><Person who="maa" noShadow lean={ez(f, 0, 10, 0, 5)} nod={-3 + m * 7} look={0.7} lid={0.08} brow="stern" mouth={m} near={[ez(f, 0, 7, 60, 214), ez(f, 0, 7, -560, -720)]} nearHand="point" nearTurn={0} /></g></Shot>; };
const Points: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-10, 40, 1.02]} to={[10, 10, 1.24]} blur={3}>
    <Row f={f} y={1480} s={0.9} o={1} p={[[60, "g1", 1], [330, "g4", 1], [500, "g5", 1], [1040, "g6", -1]]} />
    <g transform="translate(1010 1590) scale(-1 1)"><Person who="baap" nod={ez(f, 4, 14, 0, 9)} look={0} lid={0.4} brow="worry" mood="sad" near={[60, -640]} nearHand="flat" /></g>
    <g transform="translate(850 1720) scale(-1.16 1.16)"><Person who="nakli" lean={ez(f, 3, 12, 2, -6)} nod={ez(f, 6, 16, 0, 8)} look={ez(f, 4, 10, 0.8, -0.8)} lid={0.2} brow="up" near={[ez(f, 2, 10, 60, 128), ez(f, 2, 10, -480, -640)]} nearHand="open" nearTurn={-40} /></g>
    <g transform="translate(260 1740) scale(1.18)"><Person who="maa" lean={5} nod={m * 6} look={0.9} lid={0.08} brow="stern" mouth={m} near={[206, -690]} nearHand="point" /></g></Shot>; };
export const S10: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start); return cut(f, 33, <Liar m={m} />, <Points m={m} />); };

/** 11. She takes him to court. */
export const S11: S = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 40, 1.02]} to={[0, 0, 1.24]} blur={2}>
    <g transform="translate(660 1500) scale(-1.02 1.02)"><Person who="judge" noShadow nod={ez(f, 3, 12, 0, 9)} look={0.5} lookY={0.6} lid={0.24} near={[110, -560]} /></g><g transform="translate(330 1130)"><Desk w={680} h={430} /></g>
    <g transform={`translate(${70 + f * 7} ${1850 - f * 4}) scale(1.06)`}><Person who="maa" walk={f * 0.36} nod={-7} look={0.8} lookY={-0.5} lid={0.14} brow="stern" near={[150, -690]} prop={<g transform="translate(70 0) rotate(20) scale(.7)"><CaseFile /></g>} /></g></Shot>; };

/** 12. He stays, marries, sells the land. */
const Stays: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[0, 50, 1.03]} to={[-20, 0, 1.24]} blur={2.5}><g transform="translate(560 1780) scale(-1.34 1.34)"><Chair /><Person who="nakliBabu" pose="sit" lean={-4} nod={-6} look={ez(f, 6, 16, 0.8, -0.3)} lid={0.34} mood="smile" near={[ez(f, 2, 12, 60, 76), ez(f, 2, 12, -520, -790)]} nearTurn={-20} far={[190, -470]} /></g></Shot>; };
const Marries: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 0, 9, 0, 1), d = ez(f, 9, 15, 0, 1);
  return <Shot bg="aangan" from={[0, 20, 1.04]} to={[0, -30, 1.24]} bz={1.3} by={50} blur={6} night={[540, 700, 2400]}>{[40, 210, 880, 1040].map((x, i) => <g key={x} transform={`translate(${x} -80)`}><Mala n={[12, 7, 8, 13][i]} f={f} o={i} /></g>)}
    <g transform="translate(270 2180) scale(1.5)"><Person who="nakliBabu" noShadow nod={h * 12} look={0.8} mood="smile" lid={0.2} arms="belt" /></g><g transform="translate(850 2180) scale(-1.5 1.5)"><Person who="biwi" noShadow nod={4} look={0.6} lookY={0.4} lid={0.4} mood="smile" near={[186, -640 - h * 110]} nearHand="flat" nearTurn={-30} far={[210, -640 - h * 110]} farHand="flat" /></g>
    <g transform={`translate(${520 - h * 60 - d * 170} ${1120 - h * 170 + d * 330})`}><ellipse rx="130" ry="150" fill="none" stroke="#6b7a3a" strokeWidth="9" />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 130} cy={Math.sin(a) * 150} r="28" fill={i % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} />; })}</g></Shot>; };
const Sells: React.FC = () => { const f = useCurrentFrame(), n = Math.floor(ez(f, 2, 26, 0, 6, Easing.linear)), P = ["M60 420 h330 v250 h-330Z", "M430 380 h300 v300 h-300Z", "M120 720 h300 v270 h-300Z", "M470 730 h350 v240 h-350Z", "M90 1050 h360 v260 h-360Z", "M500 1030 h300 v290 h-300Z"];
  return <Shot bg="zameen" from={[-60, -20, 1.0]} to={[20, 30, 1.24]} flat blur={0.5}>{P.slice(0, n).map((d, i) => <g key={i}><path d={d} fill="#2b1a12" opacity=".34" /><path d={d} fill="none" stroke="#a8322a" strokeWidth="16" strokeLinejoin="round" strokeDasharray="42 20" /></g>)}
    <g transform={`translate(${ez(f, 0, 9, 1050, 800)} ${ez(f, 0, 9, 1700, 1330) + Math.sin(f * 0.5) * 16}) rotate(128) scale(1.05)`}><g transform="translate(6 70) rotate(-128)">{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${-24 + i * 14})`} d="M-190 -62 H40 V62 H-190Z" fill={i % 2 ? "#9aa57c" : "#b7bd94"} {...ink(7)} />)}<circle cx="-110" r="26" fill="none" {...ink(5)} opacity=".5" /></g><BigArm who="nakliBabu" /></g></Shot>; };
export const S12: S = () => { const f = useCurrentFrame(); return cut3(f, 28, 46, <Stays />, <Marries />, <Sells />); };

/** 13. Two empty chairs, garlands, one lamp. */
export const S13: S = () => { const f = useCurrentFrame();
  return <Shot bg="andar" from={[0, 90, 1.0]} to={[-10, -10, 1.4]} blur={3} night={[540, 1500, 1200 - f * 6]} tint={NIGHT}>
    {[300, 800].map((x, i) => <g key={x} transform={`translate(${x} ${1560 + i * 10}) scale(${i ? -0.98 : 0.98} .98)`}><Chair />{i ? <g transform="translate(-60 -884) rotate(4)"><path d="M-70 40 Q-60 -40 0 -44 Q70 -40 80 40 Q0 70 -70 40Z" fill="#c9a24f" {...ink(7)} /><path d="M-62 34 Q-52 -30 -10 -40 Q-40 0 -30 50Z" fill="#8f6d2a" opacity=".7" /></g> : <path d="M-150 -850 Q-60 -890 20 -850 L34 -520 Q-10 -490 -40 -530 Q-80 -490 -160 -520Z" fill="#ddd2b8" {...ink(7)} />}
      <g transform="translate(-66 -640)">{Array.from({ length: 15 }, (_, q) => { const a = Math.PI * (q / 14); return <circle key={q} cx={-Math.cos(a) * 96 + Math.sin(f * 0.1 + i) * 5} cy={Math.sin(a) * 230 - 60} r="24" fill={q % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} />; })}</g></g>)}
    <g transform="translate(550 1660) scale(1.5)"><Lamp f={f} /></g><g fill="none" stroke="#fff1d6" strokeWidth="9" strokeLinecap="round" opacity=".5"><path d={`M620 1460 q${26 * Math.sin(f * 0.22)} -80 0 -150 q${-34 * Math.sin(f * 0.22)} -80 ${16 * Math.sin(f * 0.16)} -170`} /></g></Shot>; };
/** 14. One daughter picks up the file. */
export const S14: S = () => { const f = useCurrentFrame(), h = ez(f, 2, 16, 0, 1);
  return <Shot bg="andar" from={[-10, 40, 1.04]} to={[40, -60, 1.38]} bz={1.4} by={40} blur={7} night={[720, 1100, 2000]}>
    <g transform="translate(400 2420) scale(1.86)"><Person who="beti" noShadow nod={ez(f, 3, 22, 12, -4)} look={ez(f, 14, 24, 0.5, 0.8)} lookY={ez(f, 12, 24, 0.8, -0.1)} lid={ez(f, 10, 22, 0.42, 0.1)} brow="stern" near={[ez(h, 0, 1, 150, 128), ez(h, 0, 1, -430, -590)]} nearHand="flat" nearTurn={-30} far={[ez(h, 0, 1, 180, 190), ez(h, 0, 1, -430, -560)]} prop={<g transform="translate(66 -30) rotate(26) scale(.92)"><CaseFile /></g>} /></g></Shot>; };

/** 15. The test he refuses. */
const Swab: React.FC = () => <g><path d="M0 0 H-330" {...ink(20)} /><path d="M0 0 H-330" stroke="#f3ecd8" strokeWidth="10" /><path d="M-330 -20 Q-420 -34 -424 0 Q-420 34 -330 20Z" fill="#f8f4e8" {...ink(6)} /></g>;
const Offered: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="ward" from={[-10, 30, 1.04]} to={[30, -20, 1.28]} bz={1.3} blur={5}>
    <g transform="translate(860 2260) scale(-1.62 1.62)"><Person who="doctor" noShadow lean={ez(f, 0, 14, 0, 6)} nod={3} look={0.8} lid={lid(f, 16)} brow="up" near={[ez(f, 0, 12, 90, 188), ez(f, 0, 12, -560, -740)]} nearTurn={-6} prop={<g transform="translate(36 0) scale(-.42 .42)"><Swab /></g>} /></g>
    <g transform="translate(250 2280) scale(1.62)"><Person who="nakliBabu" noShadow lean={ez(f, 4, 16, 2, -7)} nod={ez(f, 4, 16, 0, -7)} look={ez(f, 6, 14, 0.8, 0.3)} lid={0.16} brow="up" near={[-30, -460]} /></g></Shot>; };
const Refuses: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 0, 7, 0, 1);
  return <Shot bg="ward" from={[0, 10, 1.05]} to={[30, -40, 1.34]} bz={1.7} by={40} blur={9}>
    <g transform="translate(360 2980) scale(2.2)"><Person who="nakliBabu" noShadow nod={-2 + Math.sin(f * 0.55) * 5} look={Math.sin(f * 0.55) * 0.8} lid={0.26} brow="stern" mouth={lips(f) * 0.8} near={[-20, -470]} far={[ez(h, 0, 1, 130, 226), ez(h, 0, 1, -560, -760)]} farHand="open" farTurn={-14} /></g>
    <g transform={`translate(${ez(f, 5, 14, 1000, 1190)} ${ez(f, 5, 14, 1130, 1010)}) rotate(${ez(f, 5, 14, 0, 34)})`}><Swab /></g></Shot>; };
export const S15: S = () => { const f = useCurrentFrame(); return cut(f, 24, <Offered />, <Refuses />); };

/** 16. Police: he is another man. */
const Photos: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="table" from={[0, 20, 1.02]} to={[10, -10, 1.24]} flat blur={1}>
    <g transform={`translate(330 ${ez(f, 0, 8, 820, 900)}) rotate(-7) scale(1.05)`}><PhotoCard who="nakli" bg="#cdb68a" /></g><g transform={`translate(${ez(f, 4, 13, 1200, 770)} 990) rotate(6) scale(1.05)`}><PhotoCard who="nakliJawan" bg="#a9b09a" flip /></g>
    <g transform={`translate(${ez(f, 12, 20, 1000, 800)} ${ez(f, 12, 20, 1760, 1400) + (f > 20 ? Math.abs(Math.sin((f - 20) * 0.7)) * -22 : 0)}) rotate(158) scale(1.15)`}><BigArm who="sipahi" finger /></g></Shot>; };
const Officer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[-10, 20, 1.04]} to={[30, -40, 1.34]} bz={1.4} by={40} blur={7}>
    <g transform="translate(470 2500) scale(1.86)"><Person who="sipahi" noShadow nod={ez(f, 2, 12, 12, -3)} look={ez(f, 4, 12, 0.3, 0.8)} lookY={ez(f, 4, 12, 0.8, 0)} lid={ez(f, 4, 12, 0.4, 0.12)} brow="stern" mouth={lips(f, 1)} near={[150, -600]} nearTurn={-16} prop={<g transform="translate(56 -30) rotate(18) scale(.44)"><PhotoCard who="nakliJawan" bg="#a9b09a" /></g>} /></g></Shot>; };
export const S16: S = () => { const f = useCurrentFrame(); return cut(f, 28, <Photos />, <Officer />); };

/** 17. The lawyers bring a paper. */
const Lawyer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[-20, 30, 1.03]} to={[30, -10, 1.28]} blur={2.5}>
    <g transform="translate(790 1520) scale(-1.1 1.1)"><Person who="judge" noShadow lean={3} nod={ez(f, 10, 22, -2, 8)} look={0.8} lookY={ez(f, 10, 22, -0.2, 0.7)} lid={0.22} near={[60, -560]} /></g><g transform="translate(500 1130)"><Desk w={640} h={460} /></g>
    <g transform={`translate(${60 + ez(f, 0, 22, 0, 190)} 1800) scale(1.2)`}><Person who="wakeel" walk={f < 22 ? f * 0.36 : undefined} lean={ez(f, 16, 26, 0, 7)} nod={-2} look={0.8} lid={lid(f, 27, 0.16)} brow="up" mood="smile" mouth={lips(f)} near={[ez(f, 12, 24, 120, 196), ez(f, 12, 24, -640, -660)]} nearHand="flat" nearTurn={-4} prop={<g transform="translate(110 -60) rotate(12) scale(.24)"><DeathPaper /></g>} /></g></Shot>; };
const PaperLands: React.FC = () => { const f = useCurrentFrame(), s = ez(f, 22, 26, 0, 1, Easing.in(Easing.quad)), j = f >= 26 && f < 30 ? (f % 2 ? 9 : -9) : 0;
  return <Shot bg="table" from={[0, -20, 1.0]} to={[40, 60, 1.26]} flat blur={1}><g transform={`translate(${540 + j} ${ez(f, 0, 8, 1500, 960)}) rotate(${ez(f, 0, 8, 12, -3)}) scale(1.12)`}><DeathPaper seal={s} /></g>
    <g transform={`translate(${ez(f, 0, 9, 520, 300) - ez(f, 9, 18, 0, 500)} ${ez(f, 0, 9, 1980, 1440) + ez(f, 9, 18, 0, 500)}) rotate(205) scale(1.1)`}><BigArm who="wakeel" /></g></Shot>; };
export const S17: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Lawyer />, <PaperLands />); };

/** 18. The seal runs: a fake. */
const Smears: React.FC = () => { const f = useCurrentFrame(), k = ez(f, 7, 20, 0, 1);
  return <Shot bg="table" from={[60, 90, 1.12]} to={[90, 110, 1.4]} flat blur={1}><g transform="translate(420 760) rotate(-3) scale(1.6)"><DeathPaper smear={k} /></g>
    <g transform={`translate(${ez(f, 0, 7, 1040, 830) - k * 430} ${ez(f, 0, 7, 700, 1085) + k * 50}) rotate(${26 + k * 8}) scale(1.35)`}><BigArm who="judge" finger /></g></Shot>; };
const JudgeSees: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 20, 1.05]} to={[20, -50, 1.36]} bz={1.5} by={-40} blur={8}>
    <g transform="translate(430 2560) scale(1.98)"><Person who="judge" noShadow nod={ez(f, 0, 8, 9, -2)} look={ez(f, 3, 9, 0.2, 0.9)} lookY={ez(f, 3, 9, 0.7, 0)} lid={ez(f, 2, 9, 0.45, 0.08)} brow="stern" near={[176, -500 - ez(f, 0, 9, 0, 40)]} nearTurn={-10} prop={<g transform="translate(60 -40) rotate(20) scale(.3)"><DeathPaper smear={1} /></g>} /></g></Shot>; };
export const S18: S = () => { const f = useCurrentFrame(); return cut(f, 28, <Smears />, <JudgeSees />); };

/** 19. 2022: guilty. */
const Dock: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 40, 1.02]} to={[0, -10, 1.26]} bz={1.1} blur={4}>
    <g transform="translate(180 1660) scale(1.12)"><Person who="sipahi" look={0.8} lid={lid(f, 14, 0.24)} brow="stern" nod={2} arms="belt" /></g><g transform="translate(910 1660) scale(-1.12 1.12)"><Person who="sipahi2" look={0.8} lid={lid(f, 25, 0.24)} brow="stern" arms="belt" /></g>
    <g transform="translate(540 1700) scale(1.2)"><Person who="nakliBoorha" nod={ez(f, 6, 26, -5, 7)} look={ez(f, 5, 18, 0.8, -0.7)} lid={lid(f, 20, 0.24)} brow="worry" mood="sad" near={[ez(f, 4, 18, 60, 120), ez(f, 4, 18, -480, -560)]} far={[ez(f, 4, 18, 100, 160), ez(f, 4, 18, -480, -556)]} /></g>
    <g><path d="M120 1340 H960" {...ink(46)} /><path d="M120 1340 H960" stroke="#8f5a38" strokeWidth="32" />{[200, 370, 540, 710, 880].map((x) => <g key={x}><path d={`M${x} 1350 V1800`} {...ink(34)} /><path d={`M${x} 1364 V1800`} stroke="#6b4028" strokeWidth="21" /></g>)}</g></Shot>; };
const Strikes: React.FC = () => { const f = useCurrentFrame(), a = f < 7 ? ez(f, 0, 7, 44, 0, Easing.in(Easing.cubic)) : ez(f, 9, 18, 0, 12), hit = f >= 7 && f < 14;
  return <Shot bg="court" from={[-20, 30, 1.06]} to={[-30, 50, 1.26]} bz={1.8} by={-300} blur={9}><g transform={`translate(0 ${hit ? (f % 2 ? 9 : -5) : 0})`}><path d="M-200 1330 H1300 V2300 H-200Z" fill="#7a4a2c" {...ink(9)} /><path d="M-200 1330 H1300 V1400 H-200Z" fill="#9a6540" {...ink(7)} /><path d="M160 1250 H560 L590 1350 H130Z" fill="#a06a3e" {...ink(9)} />
    <g transform={`rotate(${a} 1160 1130)`}><g transform="translate(360 1108)"><Gavel /></g><g transform="translate(840 1108) rotate(96) scale(1.1)"><BigArm who="judge" /></g></g></g>
    {hit ? <g stroke="#fff0cc" strokeWidth="16" strokeLinecap="round">{[-165, -140, -40, -15].map((r) => <path key={r} transform={`translate(360 1250) rotate(${r})`} d={`M${170 + (f - 7) * 18} 0 h${90 - (f - 7) * 10}`} />)}</g> : null}</Shot>; };
export const S19: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Dock />, <Strikes />); };

/** 20. Forty-one years of files; the daughter is grey now. */
const Piles: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[0, 60, 1.02]} to={[0, 0, 1.2]} blur={3}>{[250, 560, 860].map((x, c) => Array.from({ length: 11 }, (_, i) => { const at = i * 1.9 + c * 1.3, y = 1540 - i * 82; return f < at ? null : <g key={c + "-" + i} transform={`translate(${x + ((i * 37 + c * 13) % 40) - 20} ${y - Math.max(0, 150 - (f - at) * 38)}) rotate(${((i * 7 + c * 3) % 9) - 4})`}><path d="M-150 -40 H150 V40 H-150Z" fill={["#b08a52", "#9a7340", "#c09a63"][(i + c) % 3]} {...ink(7)} /><path d="M-138 -22 H138 M-138 22 H138" stroke="#efe2be" strokeWidth="8" /><path d="M-30 -40 V40" stroke="#a83a33" strokeWidth="17" /></g>; }))}</Shot>; };
const Grey: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[-10, 20, 1.05]} to={[40, -50, 1.36]} bz={1.4} by={40} blur={8}>
    <g transform="translate(430 2420) scale(1.88)"><Person who="betiBari" noShadow nod={ez(f, 2, 18, -4, 9)} look={ez(f, 2, 10, 0.8, 0.2)} lookY={0.4} lid={ez(f, 10, 20, 0.2, 1)} brow="worry" near={[118, -570]} nearHand="flat" nearTurn={-40} far={[170, -540]} tear={ez(f, 8, 24, 0, 0.85)} prop={<g transform="translate(60 -20) rotate(30) scale(.9)"><CaseFile /></g>} /></g></Shot>; };
export const S20: S = () => { const f = useCurrentFrame(); return cut(f, 27, <Piles />, <Grey />); };

/** 21. That first look. */
const FirstLook: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-20, -20, 1.06]} to={[60, -110, 1.6]} bz={1.6} by={60} blur={12}><g style={{ filter: "blur(5px)" }}><Row f={f} y={2300} s={1.6} glad p={[[90, "g1", 1], [980, "g5", 1]]} /></g>
    <g transform="translate(440 3280) scale(2.8)"><Person who="maa" noShadow nod={ez(f, 2, 18, 3, -5)} look={ez(f, 3, 12, 0, 0.9)} lookY={ez(f, 3, 12, 0.4, -0.7)} lid={f > 20 && f < 24 ? 1 : ez(f, 3, 14, 0.4, 0.06)} brow="worry" mood="sad" near={[-40, -420]} /></g></Shot>; };
const BareHead: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[60, -20, 1.0]} to={[190, -170, 1.7]} bz={1.7} by={80} blur={13}><g style={{ filter: "blur(5px)" }}><Row f={f} y={2350} s={1.6} glad p={[[60, "g3", 1], [1010, "g7", -1]]} /></g>
    <g transform="translate(480 3560) scale(-2.8 2.8)"><Person who="nakli" noShadow nod={ez(f, 0, 24, 5, -4)} look={ez(f, 8, 18, 0.7, -0.9)} lid={0.18} mood="smile" near={[60, -430]} /></g></Shot>; };
export const S21: S = () => { const f = useCurrentFrame(); return cut(f, 34, <FirstLook />, <BareHead />); };

/** 22. His photograph on the wall, still waiting. */
export const S22: S = () => { const f = useCurrentFrame();
  return <Shot bg="hut" from={[0, 60, 1.02]} to={[10, -30, 1.4]} bz={1.35} by={-120} blur={5} night={[540, 1330, 1500]} tint={NIGHT}>
    <path d="M230 1360 H850 V1404 H230Z" fill="#6b4028" {...ink(8)} /><g transform={`translate(540 900) rotate(${-2 + Math.sin(f * 0.14) * 1.2}) scale(1.35)`}><path d="M-60 -262 L0 -330 L60 -262" fill="none" {...ink(6)} /><path d="M-236 -286 H236 V286 H-236Z" fill="#8f5a38" {...ink(8)} /><PhotoCard who="ladka" scar flip bg="#cdb68a" /></g>
    <g transform={`translate(${ez(f, 0, 20, 260, 330)} 1342) scale(1.5)`}><Lamp f={f} /></g></Shot>; };
/** 23. The boy walks into the evening and is gone. */
export const S23: S = () => { const f = useCurrentFrame(), k = ez(f, 0, 58, 0, 1, Easing.linear), s = 0.95 - k * 0.62;
  return <Shot bg="sarak" from={[20, 30, 1.0]} to={[-10, -60, 1.3]} blur={1.5}>
    <g opacity={ez(f, 26, 54, 1, 0)} transform={`translate(${470 + k * 90} ${1680 - k * 500}) scale(${-s} ${s})`}><Person who="ladka" scar walk={f * 0.34} nod={ez(f, 4, 14, 0, -4)} look={ez(f, 4, 14, 0.2, 0.8)} lid={lid(f, 17, 0.14)} mood="smile" near={[-10, -500]} /><g transform="scale(.8)"><g transform="translate(-14 -536)"><SchoolBag l={150} /></g></g></g>
    <g transform={`translate(${ez(f, 20, 60, 130, 170)} 2680) scale(1.75)`}><Person who="maa" noShadow nod={ez(f, 30, 54, -6, 7)} look={0.9} lookY={ez(f, 30, 50, -0.2, 0.5)} lid={ez(f, 34, 54, 0.16, 0.62)} brow="worry" mood="sad" near={[34, -600]} nearHand="flat" nearTurn={-10} far={[ez(f, 8, 24, 100, 220), ez(f, 8, 24, -440, -760) + ez(f, 38, 58, 0, 200)]} farHand="open" tear={ez(f, 40, 66, 0, 0.8)} /></g></Shot>; };


import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BigArm, Body, Brick, INK, ink, Lamp, LOOK, MudWall, P2, Palm, Person, Who } from "./Art";
import mouths from "./mouth.json";

const M = mouths as number[];
const ez = (f: number, a: number, b: number, x: number, y: number, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
type Cam = [number, number, number];
/** Painted place behind, inked people in front. The camera glides from one framing to the next; `push` = frames in which it moves. */
const Shot: React.FC<{ bg: string; from: Cam; to: Cam; push?: [number, number]; bz?: number; bx?: number; by?: number; blur?: number; night?: [number, number, number]; tint?: string; over?: React.ReactNode; children: React.ReactNode }> = ({ bg, from, to, push, bz = 1, bx = 0, by = 0, blur = 1.5, night, tint, over, children }) => {
  const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig();
  const k = push ? ez(f, push[0], push[1], 0, 0.86) + 0.14 * (f / n) : f / n, v = from.map((a, i) => a + (to[i] - a) * k);
  const d = 0.55, z = 1 + (v[2] - 1) * d, fl = 1 + Math.sin(f * 0.9) * 0.025 + Math.sin(f * 2.3) * 0.015;
  return <AbsoluteFill style={{ backgroundColor: "#2b1a12", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z}) translate(${-v[0] * d}px, ${-v[1] * d}px)` }}><Img src={staticFile(`bg-${bg}.webp`)} style={{ position: "absolute", left: -210, top: -290, width: 1500, height: 2500, maxWidth: "none", transform: `translate(${bx}px, ${by}px) scale(${bz})` }} /></AbsoluteFill>
    {tint ? <AbsoluteFill style={{ mixBlendMode: "multiply", backgroundColor: tint }} /> : null}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${v[2].toFixed(4)}) translate(${(-540 - v[0]).toFixed(2)} ${(-960 - v[1]).toFixed(2)})`}>{children}</g></svg>
    {night ? <><AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(circle ${night[2] * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, #fff3d8 0, #fadcb0 26%, #d9ae86 52%, #b18c72 78%, #967867 100%)` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle ${night[2] * 0.42 * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, rgba(255,176,74,.62), rgba(255,140,50,.18) 45%, transparent)` }} /></> : null}{over}
  </AbsoluteFill>;
};
/** The same drawing as a soft shadow on the wall. */
export const Shade: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 0.42 }) => <g style={{ filter: "brightness(0) sepia(1) blur(7px)", opacity: o }}>{children}</g>;
type S = React.FC<{ start: number }>;
export const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;


const YARD: [number, number, number] = [950, 1330, 1650];
/** Puffs of dust from a point, t = frames since it began. */
const Dust: React.FC<{ t: number; x: number; y: number; n?: number; s?: number }> = ({ t, x, y, n = 12, s = 1 }) => t < 0 || t > 22 ? null : <g>{Array.from({ length: n }, (_, i) => { const a = random("d" + i) * 2 - 1; return <circle key={i} cx={x + a * (60 + t * 11) * s} cy={y - (10 + random("e" + i) * 5 * t) * s} r={(14 + random("r" + i) * 24 + t * 1.2) * s} fill="#c9a277" opacity={0.5 * (1 - t / 22)} />; })}</g>;

/** 1. He comes over the wall into the yard, lands, and looks to the lit door. */
const Climb: React.FC = () => {
  const f = useCurrentFrame(), up = ez(f, 0, 19, 0, 1), over = ez(f, 21, 32, 0, 1, Easing.in(Easing.quad)), rise = ez(f, 38, 50, 0, 1), top = 960, front = f >= 21;
  const y = front ? 1080 + over * 500 : 1560 - up * 480, x = 250 + ez(f, 14, 32, 0, 190), k = 0.82, grip = (top - y) / k;
  const him = <g transform={`translate(${x} ${y}) scale(${k})`}>
    {f < 32 ? <Person who="mistri" pose={front ? "run" : "stand"} walk={front ? 0.6 + over * 0.8 : 0} noShadow lean={front ? 6 - over * 10 : 12} nod={front ? 8 : 2} lid={0.15} look={0.8} near={front ? [-150, -780 + over * 120] : [-120, Math.max(-900, grip - 14)]} nearHand={front ? "open" : "flat"} nearBend={front ? 1 : -1} far={front ? [190, -720] : [150, Math.max(-900, grip - 14)]} farHand={front ? "open" : "flat"} />
      : <Person who="mistri" pose={rise < 0.5 ? "kneel" : "stand"} lean={rise < 0.5 ? 14 : 8 - rise * 5} nod={-4} lid={0.12} look={0.9} arms={rise < 0.5 ? "rest" : "chest"} />}
  </g>;
  return <Shot bg="sehan" from={[-190, 0, 1.06]} to={[0, 170, 1.42]} night={YARD}>
    <clipPath id="behind"><rect x="-600" y="-600" width="2400" height={top + 640} /></clipPath>{front ? null : <g clipPath="url(#behind)">{him}</g>}<MudWall x0={-420} x1={700} y={top} y2={1420} />{front ? him : null}<Dust t={f - 32} x={x} y={1575} />
    <g transform="translate(900 1376) scale(.62)"><Lamp f={f} /></g>
  </Shot>;
};
const Listen: React.FC = () => {
  const f = useCurrentFrame();
  return <Shot bg="sehan" from={[-30, 30, 1.0]} to={[50, -110, 1.34]} bz={1.35} bx={-120} by={60} blur={5} night={[930, 1180, 1500]}>
    <g transform={`translate(${440 + ez(f, 0, 26, 0, 34)} 2330) scale(1.72)`}><Person who="mistri" lean={4 + breathe(f)} nod={ez(f, 4, 14, 7, -3)} look={f < 9 ? -0.5 : ez(f, 9, 14, -0.5, 1)} lid={lid(f, 20, 0.16)} brow="worry" near={[20, -590]} nearHand="fist" far={[70, -400]} /></g>
  </Shot>;
};
export const OverWall: S = () => { const f = useCurrentFrame(); return f < 52 ? <Climb /> : <Sequence from={52}><Listen /></Sequence>; };

/** 2. First light: he walks off down the lane; then his two hands, brown with earth. */
const Leaves: React.FC = () => {
  const f = useCurrentFrame();
  return <Shot bg="gali" from={[-60, 70, 1.0]} to={[110, -20, 1.3]}>
    <g transform={`translate(${300 + f * 9} 1700) scale(.98)`}><Person who="mistri" walk={0.6 + f * 0.36} lean={4} nod={ez(f, 4, 16, 2, 15)} look={0.4} lookY={ez(f, 4, 16, 0, 0.9)} lid={ez(f, 4, 16, 0.2, 0.42)} near={[120, -560 + Math.sin(f * 0.27) * 10]} nearHand="open" nearTurn={12} far={[150, -520 + Math.cos(f * 0.27) * 10]} farHand="open" /></g>
  </Shot>;
};
const Hands: React.FC = () => {
  const f = useCurrentFrame(), t = Math.sin(f * 0.42) * 16, rub = ez(f, 10, 34, 0, 1);
  return <Shot bg="gali" from={[-40, -30, 0.98]} to={[40, 60, 1.3]} bz={1.6} by={-160} blur={7}>
    <g transform={`translate(${230 + rub * 70} ${880 + t}) rotate(9) scale(1.12)`}><Palm who="mistri" dust={1} curl={ez(f, 4, 20, 0.7, 0)} /></g>
    <g transform={`translate(${870 - rub * 80} ${1300 - t}) rotate(-8) scale(-1.12 1.12)`}><Palm who="mistri" dust={1} curl={ez(f, 14, 30, 0.1, 0.8)} /></g>
    {Array.from({ length: 26 }, (_, i) => { const p = ((f + i * 3.1) % 26) / 26; return <circle key={i} cx={420 + random("hx" + i) * 330} cy={1120 + p * (420 + random("hy" + i) * 260)} r={3 + random("hr" + i) * 7} fill="#6b452e" opacity={(1 - p) * 0.8} />; })}
  </Shot>;
};
export const DirtyHands: S = () => { const f = useCurrentFrame(); return f < 34 ? <Leaves /> : <Sequence from={34}><Hands /></Sequence>; };

/** 3. The whole lane talks: one behind his hand, the others already looking. */
export const Whisper: S = () => {
  const f = useCurrentFrame(), back: [Who, number, number, number][] = [["chacha", 130, 1500, 1], ["larka", 350, 1480, 1], ["baba", 560, 1500, -1], ["darzi", 770, 1480, -1], ["motu", 980, 1510, -1]];
  return <Shot bg="gali" from={f < 25 ? [-70, 60, 1.0] : [150, 150, 1.5]} to={f < 25 ? [60, 0, 1.36] : [250, 40, 2.0]} bz={1.12}>
    {back.map(([w, x, y, d], i) => <g key={w} transform={`translate(${x} ${y}) scale(${0.8 * d} .8)`}><Person who={w} lean={ez(f, 3 + i * 3, 14 + i * 3, 0, 7)} nod={ez(f, 3 + i * 3, 12 + i * 3, 0, 5) + breathe(f, i)} look={ez(f, 6 + i * 4, 11 + i * 4, -0.6, 0.9)} lid={lid(f, 14 + i * 5, 0.22)} brow={i % 2 ? "up" : "stern"} mouth={i % 2 ? 0.14 + Math.max(0, Math.sin(f * 0.8 + i)) * 0.2 : 0} arms={(["belt", "think", "chest", "rest", "belt"] as const)[i]} /></g>)}
    <g transform="translate(280 2190) scale(1.34)"><Person who="karim" lean={ez(f, 0, 12, 3, 11)} nod={4 + breathe(f)} look={0.8} lid={0.3} brow="stern" mouth={0.12 + Math.max(0, Math.sin(f * 0.9)) * 0.3} near={[ez(f, 0, 9, 40, 128), ez(f, 0, 9, -560, -668)]} nearHand="flat" nearTurn={-34} /></g>
    <g transform="translate(850 2190) scale(-1.36 1.36)"><Person who="khala" lean={ez(f, 2, 14, 0, 8)} nod={-3} look={ez(f, 20, 26, 0.7, -0.8)} lid={lid(f, 17, 0.1)} brow="up" mood="awe" near={[ez(f, 14, 24, 20, 60), ez(f, 14, 24, -520, -690)]} nearHand="flat" nearTurn={-20} /></g>
  </Shot>;
};

// ---------- things used by several shots
const NIGHT_LANE = "#a6abc2";
const Flame: React.FC<{ f: number; s?: number }> = ({ f, s = 1 }) => <g transform={`scale(${s})`}><circle r="120" fill="#ffb04a" opacity=".2" /><path d={`M-34 26 Q-62 -40 ${-14 + Math.sin(f * 0.8) * 8} -84 Q-10 -50 ${10 + Math.sin(f * 0.6) * 10} -132 Q52 -70 44 -20 Q42 22 0 34Z`} fill="#e8862e" /><path d={`M-16 22 Q-30 -20 ${Math.sin(f * 0.9) * 6} -70 Q28 -20 18 20Z`} fill="#fff0b8" /></g>;
/** Person with a stick (or torch) standing in his near hand `h`; `a` = tilt of the stick. */
const StickMan: React.FC<Body & { h: P2; a?: number; torch?: boolean; f?: number }> = ({ h, a = 0, torch, f = 0, ...b }) => { const k = LOOK[b.who].size ?? 1, d = b.pose === "kneel" ? 196 : 0; return <g>
  <g transform={`scale(${k}) translate(0 ${d}) rotate(${b.lean ?? 0} 0 -440) translate(${h[0]} ${h[1]}) rotate(${a})`}><path d="M0 330 Q8 0 0 -430" fill="none" stroke={INK} strokeWidth="40" strokeLinecap="round" /><path d="M0 330 Q8 0 0 -430" fill="none" stroke="#7d5232" strokeWidth="27" strokeLinecap="round" /><path d="M-6 300 Q0 0 -6 -400" fill="none" stroke="#a87a50" strokeWidth="5" />{torch ? <><path d="M-26 -400 H26 L34 -470 H-34Z" fill="#4b2b1b" {...ink(6)} /><g transform="translate(0 -480)"><Flame f={f} s={1.15} /></g></> : null}</g>
  <Person {...b} near={h} nearHand="fist" /></g>; };
const BC = ["#a4553a", "#96492f", "#b0634a", "#8c4a34"];
/** Courses of brick with their foot at y. rows may be a fraction: the last row is then still being laid. */
const Bricks: React.FC<{ x: number; y: number; cols: number; rows: number; w?: number; h?: number; fall?: (i: number, r: number) => string; old?: boolean }> = ({ x, y, cols, rows, w = 118, h = 48, fall, old }) => <g>{Array.from({ length: Math.ceil(rows) }, (_, r) => Array.from({ length: cols }, (_, c) => { if (r + c / cols >= rows) return null; const px = x + c * w + (r % 2 ? w / 2 : 0), py = y - (r + 1) * h, n = r * cols + c; return <g key={n} transform={fall ? fall(n, r) : undefined}><rect x={px} y={py} width={w} height={h} fill={old ? "#8d6f58" : "#c9b18c"} /><rect x={px + 5} y={py + 5} width={w - 10} height={h - 9} rx="4" fill={old ? ["#8a5340", "#7a4836", "#955f49"][(n * 7) % 3] : BC[(n * 7) % 4]} {...ink(4.5)} /><path d={`M${px + 22} ${py + 18} h${20 + (n % 3) * 9} M${px + 60} ${py + 32} h22`} stroke={INK} strokeWidth="3.4" opacity=".35" strokeLinecap="round" /></g>; }))}</g>;
const Rain: React.FC<{ f: number; n?: number }> = ({ f, n = 90 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g stroke="#cfd6d4" strokeLinecap="round" opacity=".5">{Array.from({ length: n }, (_, i) => { const l = 60 + random("l" + i) * 90, y = ((random("y" + i) * 2300 + f * (74 + random("v" + i) * 34)) % 2300) - 200, x = random("x" + i) * 1300 - 60 - y * 0.16; return <path key={i} d={`M${x} ${y} l${-l * 0.16} ${l}`} strokeWidth={2.5 + random("w" + i) * 3} />; })}</g></svg>;
/** The thing in his shawl: wrapped in cloth. open 0-1 lays the cloth back. */
const Bundle: React.FC<{ open?: number }> = ({ open = 0 }) => <g>{open > 0 ? <><path d={`M-210 ${46} Q-120 ${10} 0 ${20} Q140 ${4} 250 ${40} Q200 86 40 80 Q-120 92 -210 46Z`} fill="#6a4a3a" {...ink(7)} /><g transform="translate(-6 8) scale(1.12)"><Brick /></g></> : null}
  <g transform={`translate(${open * 150} ${open * 74}) rotate(${open * 46}) scale(1 ${1 - open * 0.68})`}><path d="M-150 46 Q-172 -30 -104 -70 Q-40 -104 40 -86 Q134 -92 158 -20 Q168 34 128 50 Q0 64 -150 46Z" fill="#6a4a3a" {...ink(8)} /><path d="M-146 40 Q-160 -26 -100 -64 Q-90 -10 -40 44Z" fill="#46302a" opacity=".75" /><path d="M-60 -74 Q-20 -20 -30 48 M60 -84 Q40 -30 70 48 M120 -56 Q96 -10 118 40" fill="none" {...ink(4)} opacity=".55" /></g></g>;
const Wallback = <MudWall x0={-420} x1={700} y={960} y2={1420} />;
const cut = (f: number, at: number, A: React.ReactNode, B: React.ReactNode) => f < at ? <>{A}</> : <Sequence from={at}>{B}</Sequence>;
/** A big face in the yard at night. */
const Close: React.FC<{ x?: number; flip?: boolean; s?: number; bg?: string; from?: Cam; to?: Cam; lx?: number; ly?: number; tint?: string; day?: boolean; back?: React.ReactNode; front?: React.ReactNode; children?: React.ReactNode } & Body> = ({ x = 520, flip, s = 1.9, bg = "sehan", from = [-20, 20, 1], to = [30, -60, 1.26], lx = 540, ly = 1500, tint, day, back, front, ...b }) =>
  <Shot bg={bg} from={from} to={to} bz={1.3} blur={6} tint={tint} night={day ? undefined : [lx, ly, 1700]}>{back}<g transform={`translate(${x} 2520) scale(${flip ? -s : s} ${s})`}><Person {...b} /></g>{front}</Shot>;

/** 4. The widow, who hears it all. */
export const Quiet: S = () => { const f = useCurrentFrame();
  return <Close who="bewa" bg="gali" day x={500} from={[40, 40, 1]} to={[-20, -70, 1.36]} lid={f < 20 ? ez(f, 2, 9, 0.2, 0.72) : ez(f, 20, 26, 0.72, 0.14)} look={f < 20 ? 0.1 : 0.7} lookY={f < 20 ? 0.8 : 0} nod={f < 20 ? ez(f, 2, 10, 0, 9) : ez(f, 20, 28, 9, -2)} arms="chest"
    back={<g opacity=".9" style={{ filter: "blur(3px)" }}><g transform="translate(900 1660) scale(-.86 .86)"><Person who="karim" arms="point" lean={4 + Math.sin(f * 0.3) * 3} /></g><g transform="translate(120 1640) scale(.8)"><Person who="darzi" arms="think" nod={Math.sin(f * 0.4) * 5} /></g></g>} />; };
/** 5. She sets the lamp on the step; over the wall a head is already there. */
export const LampOut: S = () => { const f = useCurrentFrame(), d = ez(f, 2, 22, 0, 1), hx = 96 + d * 62, hy = -640 + d * 156, k = 0.8 * 0.93, X = 770, Y = 1560;
  return cut(f, 36, <Shot bg="sehan" from={[120, 60, 1.05]} to={[260, 230, 1.6]} night={[X + hx * k, Y + (hy + 196) * k, 1300 + d * 400]}>{Wallback}
    <g transform={`translate(${X} ${Y}) scale(.8)`}><Person who="bewa" pose="kneel" lean={4 + d * 8} nod={8} lid={0.4} lookY={0.8} near={[hx, hy]} nearHand="open" nearTurn={20} far={[hx - 26, hy + 14]} farHand="open" /></g><g transform={`translate(${X + (hx + 78) * k} ${Y + (hy + 188) * k}) scale(.66)`}><Lamp f={f} /></g></Shot>,
  <LampClose />); };
const LampClose: React.FC = () => { const f = useCurrentFrame(); return <Shot bg="sehan" from={[0, 60, 1]} to={[60, -80, 1.42]} bz={1.25} bx={-150} by={-120} blur={3} night={[720, 1420, 1500 + f * 12]}>
  <g transform={`translate(250 ${1330 - ez(f, 6, 24, 0, 190)}) scale(.62)`} opacity=".95"><g><Person who="mistri" noShadow look={0.9} lid={0.1} /></g></g><MudWall x0={-420} x1={560} y={850} y2={1560} /><path d="M380 1480 H1500 V2300 H380Z" fill="#b98f66" {...ink(9)} /><path d="M380 1570 H1500" {...ink(6)} opacity=".5" /><g transform="translate(720 1474) scale(2.5)"><Lamp f={f} /></g></Shot>; };
/** 6. Night lane: the neighbours in a row, then one hard face. */
export const Waiting: S = () => { const f = useCurrentFrame(), M6: [Who, number, number, number][] = [["larka", 90, 1500, 5], ["darzi", 300, 1470, 14], ["motu", 760, 1470, 9], ["chacha", 980, 1510, 19]];
  return cut(f, 46, <Shot bg="gali" tint={NIGHT_LANE} from={[-80, 60, 1]} to={[70, 10, 1.34]} night={[540, 1250, 1350]}>
    {M6.map(([w, x, y, t], i) => <g key={w} transform={`translate(${x} ${y}) scale(${i > 1 ? -0.84 : 0.84} .84)`}><StickMan who={w} h={[176, -500 - ez(f, t, t + 9, 0, 110)]} a={ez(f, t, t + 9, 26, 4)} look={0.8} lid={0.3} brow="stern" nod={breathe(f, i)} /></g>)}
    <g transform="translate(540 1760) scale(1.1)"><StickMan who="karim" h={[184, -520 - ez(f, 22, 32, 0, 100)]} a={ez(f, 22, 32, 20, 0)} look={ez(f, 8, 14, -0.7, 0.8)} lid={0.28} brow="stern" lean={3} /></g></Shot>,
  <WaitFace />); };
const WaitFace: React.FC = () => { const f = useCurrentFrame(); return <Shot bg="gali" tint={NIGHT_LANE} from={[-40, 30, 1]} to={[50, -80, 1.36]} bz={1.4} blur={6} night={[900, 900, 1500]}><g transform="translate(150 2300) scale(1.4)"><StickMan who="motu" h={[190, -620]} brow="stern" look={0.8} lid={0.25} /></g><g transform="translate(620 2560) scale(1.95)"><StickMan who="karim" h={[ez(f, 4, 12, 170, 196), -560]} a={ez(f, 4, 12, 14, -4)} brow="stern" look={ez(f, 10, 15, 0.1, 1)} lid={lid(f, 22, 0.32)} nod={ez(f, 10, 18, 5, -2)} /></g></Shot>; };
/** 7. Feet hit the ground. */
export const Drop: S = () => { const f = useCurrentFrame(), y = 1080 + ez(f, 0, 10, 0, 490, Easing.in(Easing.quad));
  return <Shot bg="sehan" from={[-190, 300, 1.5]} to={[-90, 430, 2.1]} night={YARD}><MudWall x0={-420} x1={1500} y={960} y2={1530} /><g transform={`translate(420 ${y}) scale(.82)`}><Person who="mistri" pose={f < 10 ? "run" : "kneel"} walk={1.3} lean={f < 10 ? 2 : ez(f, 10, 14, 22, 12)} noShadow={f < 10} near={f < 10 ? [-160, -640] : undefined} look={0.6} lid={0.15} /></g><Dust t={f - 10} x={420} y={1580} n={20} s={1.3} /></Shot>; };
/** 8. Hands from both sides. */
export const Grab: S = () => { const f = useCurrentFrame(), g = ez(f, 0, 6, 0, 1), sh = f > 5 ? Math.sin(f * 1.5) * 13 * (1 - f / 30) : 0;
  return <Shot bg="sehan" from={[0, 40, 1.05]} to={[20, -30, 1.4]} night={[200, 900, 1700]}>{Wallback}
    <g transform={`translate(${-60 + g * 170} 1900) scale(1.16)`}><Person who="motu" lean={10} near={[230, -640]} far={[240, -560]} nearHand="fist" farHand="fist" brow="stern" mouth={0.4} look={0.8} /></g>
    <g transform={`translate(${540 + sh} 1880) scale(1.12) rotate(${-g * 7 + sh * 0.3})`}><Person who="mistri" lid={0} look={-0.8} brow="worry" mouth={0.45} near={[-150, -720]} nearHand="open" far={[170, -760]} farHand="open" nod={-8 * g} /></g>
    <g transform={`translate(${1150 - g * 180} 1910) scale(-1.16 1.16)`}><Person who="karim" lean={10} near={[250, -620]} nearHand="fist" far={[250, -700]} brow="stern" mouth={0.3} look={0.8} /></g></Shot>; };
/** 9. It slips out of the shawl, and lands. */
export const Falls: S = () => { const f = useCurrentFrame(), q = ez(f, 6, 24, 0, 1, Easing.in(Easing.quad));
  return cut(f, 24, <Shot bg="sehan" from={[0, -90, 1.2]} to={[0, 240, 1.45]} night={[300, 1000, 1600]}>{Wallback}<g transform="translate(500 1860) scale(1.2)"><Person who="mistri" lid={0} look={0.2} lookY={1} nod={ez(f, 4, 12, -4, 14)} brow="worry" mouth={0.2} near={[ez(f, 2, 9, 40, 130), -520]} nearHand="open" far={[170, -480]} farHand="open" /></g>{f > 4 ? <g transform={`translate(${560 + q * 60} ${1190 + q * 660}) rotate(${q * 70}) scale(.72)`}><Bundle /></g> : null}</Shot>, <Lands />); };
const Lands: React.FC = () => { const f = useCurrentFrame(), y = f < 6 ? -700 + f * 117 : -Math.abs(Math.sin((f - 6) * 0.45)) * 46 * Math.max(0, 1 - (f - 6) / 12); return <Shot bg="sehan" from={[0, 10, 1]} to={[0, 60, 1.38]} bz={2} by={-900} blur={5} night={[760, 1050, 1450]}><ellipse cx="540" cy="1262" rx={210 + (f < 6 ? 0 : 30)} ry="34" fill="#1f0f08" opacity=".45" /><g transform={`translate(540 ${1190 + y}) rotate(${f < 6 ? 30 - f * 5 : 0}) scale(1.55)`}><Bundle /></g><Dust t={f - 6} x={540} y={1260} n={26} s={1.9} /></Shot>; };
/** 10. "What did you steal from her?" */
export const Accuse: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return <Shot bg="sehan" from={[-60, 40, 1]} to={[60, -70, 1.32]} bz={1.2} blur={4} night={[180, 700, 1700]}><g transform="translate(90 1900) scale(1.1)"><StickMan who="chacha" torch f={f} h={[150, -640]} brow="stern" look={0.8} /></g>
    <g transform="translate(350 2360) scale(1.7)"><Person who="karim" mouth={m} brow="stern" look={0.9} lid={0.12} lean={ez(f, 0, 8, -3, 8)} nod={m * 5} near={[ez(f, 0, 7, 60, 178), ez(f, 0, 7, -440, -540) + Math.sin(f * 0.5) * 8]} nearHand="point" /></g><g transform="translate(960 2330) scale(-1.4 1.4)"><Person who="mistri" lid={0.6} lookY={0.9} nod={12} mood="sad" brow="worry" /></g></Shot>; };
/** 11. He bends to it. */
export const NotGold: S = () => { const f = useCurrentFrame(), b = ez(f, 0, 14, 0, 1);
  return <Shot bg="sehan" from={[-20, 100, 1.05]} to={[40, 260, 1.55]} night={[860, 1300, 1600]}>{Wallback}<g transform="translate(980 1700) scale(-.95 .95)"><StickMan who="chacha" torch f={f} h={[150, -640]} look={0.7} lookY={0.8} nod={9} /></g><g transform="translate(410 1790) scale(1.12)"><Person who="karim" pose="kneel" lean={6 + b * 14} nod={8} look={0.7} lookY={0.9} lid={0.1} brow={f < 20 ? "stern" : "up"} mouth={f > 20 ? 0.25 : 0} near={[190 + b * 30, -560 + b * 190]} nearHand="open" /></g><g transform="translate(740 1740) scale(.8)"><Bundle open={ez(f, 16, 36, 0, 0.35)} /></g></Shot>; };
/** 12. A brick. */
export const ItsBrick: S = () => { const f = useCurrentFrame(); return <Shot bg="sehan" from={[-20, 90, 1.05]} to={[10, 140, 1.6]} bz={2} by={-900} blur={5} night={[800, 980, 1500]}><ellipse cx="540" cy="1180" rx="330" ry="40" fill="#1f0f08" opacity=".45" /><g transform="translate(520 1100) scale(1.8)"><Bundle open={ez(f, 0, 12, 0.35, 1)} /></g><Dust t={f - 2} x={540} y={1190} s={1.2} /></Shot>; };
/** 13. Behind the house: the old wall broken, the new wall standing. */
export const NewWall: S = () => { const f = useCurrentFrame(), Ragged = <g><path d="M-300 1450 V820 L-120 800 L-40 880 L60 870 L120 1010 L210 1040 L250 1180 L330 1230 L360 1450Z" fill="#a56f47" {...ink(8)} /><path d="M-300 1450 V900 L-160 1100 L-60 1450Z" fill="#7d5032" opacity=".5" />{[[400, 1440], [450, 1462], [330, 1470]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24 - 20}) scale(.5)`}><Brick c="#8a5340" chip /></g>)}</g>;
  return cut(f, 52, <Shot bg="pichla" from={[-260, 170, 1.35]} to={[230, 150, 1.35]} push={[4, 48]} night={[400 + ez(f, 0, 50, 0, 380), 1150, 1450]}>{Ragged}<Bricks x={470} y={1450} cols={9} rows={13} /><g transform={`translate(${250 + f * 6.4} 1800) scale(.82)`}><StickMan who="karim" torch f={f} walk={f * 0.3} h={[190, -640]} look={0.8} lookY={-0.4} brow="up" lid={0.05} mood="awe" /></g></Shot>,
  <Stare />); };
const Stare: React.FC = () => { const f = useCurrentFrame(); return <Shot bg="pichla" from={[0, 30, 1]} to={[-30, -60, 1.3]} bz={1.1} blur={3} night={[760, 720, 1600]}><Bricks x={-100} y={1500} cols={11} rows={18} /><g transform="translate(830 2060) scale(-1.24 1.24)"><StickMan who="chacha" torch f={f} h={[90, -700]} brow="up" lid={0.02} lookY={-0.5} /></g><g transform="translate(330 2200) scale(1.42)"><Person who="baba" lid={0.02} brow="up" look={ez(f, 5, 14, -0.7, 0.8)} mouth={0.2} mood="awe" near={[ez(f, 6, 16, 40, 150), ez(f, 6, 16, -540, -720)]} nearHand="flat" nearTurn={-20} nod={-6} /></g></Shot>; };
/** 14. One row a night. */
export const OneRow: S = () => { const f = useCurrentFrame(), d = ez(f, 0, 12, 0, 1), t = f > 12 ? Math.max(0, Math.sin((f - 12) * 0.62)) * -26 : 0;
  return <Shot bg="pichla" from={[-60, 0, 1.02]} to={[60, 40, 1.34]} blur={5} night={[260, 850, 1500]}><Bricks x={-500} y={1900} cols={8} rows={5} w={290} h={128} /><path d="M-300 1262 Q-100 1236 200 1254 T700 1248 T1400 1258 V1284 H-300Z" fill="#c9b18c" {...ink(5)} /><g transform="translate(130 1196) scale(1.42)"><Brick /></g><g transform={`translate(${860 - d * 330} ${900 + d * 296 + t * 0.4})`}><g transform="scale(1.42)"><Brick /></g><g transform={`translate(10 ${-104 + t}) rotate(14) scale(1.3)`}><BigArm who="mistri" /></g></g><Dust t={f - 12} x={540} y={1260} s={0.7} /></Shot>; };
/** 15. Forty nights: rows climb while the moon runs. */
export const Forty: S = () => { const f = useCurrentFrame(), a = f / 31;
  return <Shot bg="pichla" from={[0, 150, 1.05]} to={[30, 20, 1.3]} night={[540, 1250, 1600]}>{[0, 1, 2].map((i) => { const q = (a * 3 + i * 0.34) % 1; return i ? null : <circle key={i} cx={300 + q * 900} cy={620 - Math.sin(q * Math.PI) * 360} r="66" fill="#ded3a8" />; })}<Bricks x={300} y={1480} cols={8} rows={1 + a * 14} /><g transform="translate(210 1700) scale(.92)"><Person who="mistri" pose={a < 0.35 ? "kneel" : "stand"} near={[210, -430 - Math.abs(Math.sin(f * 0.75)) * 170 - a * 120]} nearHand="flat" far={[230, -500 - Math.abs(Math.cos(f * 0.75)) * 170 - a * 120]} farHand="flat" look={0.8} lean={6} /></g></Shot>; };
/** 16. "Then why do you hide like a thief?" */
export const WhyHide: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return cut(f, 44, <Shot bg="pichla" from={[-40, 40, 1]} to={[60, -60, 1.36]} bz={1.1} blur={3} night={[880, 760, 1700]}><Bricks x={420} y={1700} cols={9} rows={20} /><g transform="translate(980 1980) scale(-1.1 1.1)"><StickMan who="larka" torch f={f} h={[100, -680]} brow="worry" /></g><g transform="translate(430 2360) scale(1.7)"><Person who="karim" mouth={m} brow={f < 14 ? "stern" : "worry"} look={0.8} lid={0.15} nod={-3 + m * 6} near={[ez(f, 6, 18, 30, 190), ez(f, 6, 18, -480, -600)]} nearHand="open" nearTurn={14} far={[120, -430]} /></g></Shot>,
  <Close who="mistri" bg="pichla" x={560} flip lid={ez(useCurrentFrame() - 44, 2, 10, 0.3, 0.75)} lookY={0.9} nod={ez(f - 44, 0, 12, 0, 13)} brow="worry" mood="sad" from={[20, 0, 1]} to={[-10, -50, 1.24]} lx={200} ly={900} />); };
/** 17. "Because I am one." */
export const IAmOne: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return <Close who="mistri" bg="pichla" flip x={570} mouth={m} lid={ez(f, 4, 26, 0.72, 0.2)} look={0.4} lookY={ez(f, 4, 26, 0.9, 0)} nod={ez(f, 4, 26, 13, 0)} brow="worry" mood="sad" from={[0, -20, 1.12]} to={[-30, -150, 1.5]} lx={220} ly={900} near={[ez(f, 10, 22, 0, 40), ez(f, 10, 22, -470, -610)]} nearHand="flat" nearTurn={-10} />; };
/** 18. Earlier: he sells the bricks to her husband. */
export const Sold: S = () => { const f = useCurrentFrame(), g = ez(f, 6, 22, 0, 1), c = ez(f, 28, 42, 0, 1);
  return <Shot bg="village" from={[-60, 60, 1.05]} to={[40, -10, 1.42]} tint="#fff0d8"><Bricks x={-260} y={1520} cols={4} rows={9} old /><Bricks x={860} y={1500} cols={4} rows={6} old />
    <g transform="translate(270 1840) scale(1.12)"><Person who="mistri" mood="smile" look={0.8} lid={0.3} near={[170 + g * 30, -540]} nearHand="open" far={[190 + c * 14, -430]} farHand="open" lean={g * 4} nod={2} /></g><g transform="translate(830 1840) scale(-1.12 1.12)"><Person who="shohar" mood="smile" mouth={0.1} look={0.8} lid={lid(f, 26, 0.12)} near={[196 - g * 10, -545]} nearHand="open" far={[200, -440]} farHand="fist" nod={ez(f, 30, 40, 0, 8)} /></g>
    <g transform={`translate(${500 + g * 60} 1216) scale(.95)`}><Brick c="#9a5a43" /></g>{f > 27 ? [0, 1, 2].map((i) => <g key={i} transform={`translate(${590 - c * 70 + i * 16} ${1330 - Math.sin(c * Math.PI) * 60 + i * 9})`}><ellipse rx="22" ry="13" fill="#d3a94f" {...ink(4)} /></g>) : null}</Shot>; };
/** 19. The corner comes off under his thumb. */
export const Crumbles: S = () => { const f = useCurrentFrame(), b = f > 13;
  return <Shot bg="village" from={[-20, -20, 1.02]} to={[60, 40, 1.42]} bz={1.6} blur={8}><g transform="translate(180 1130) rotate(-5) scale(1.5)"><Palm who="mistri" /></g><g transform="translate(610 1010) scale(2)"><Brick c="#9a5a43" chip={b} /></g><g transform={`translate(${880 - ez(f, 3, 13, 0, 80)} ${800 + ez(f, 3, 13, 0, 92) + (b ? Math.sin(f) * 5 : 0)}) rotate(24) scale(1.05)`}><BigArm who="mistri" finger /></g>
    {b ? Array.from({ length: 22 }, (_, i) => { const t = f - 13 - i * 0.5; return t < 0 ? null : <path key={i} transform={`translate(${770 + random("cx" + i) * 90 + t * (random("cv" + i) * 5 - 2)} ${1000 + t * t * 1.5}) rotate(${t * 17})`} d="M-12 -8 L8 -12 L15 4 L-3 12Z" fill="#9a5a43" {...ink(3.5)} />; }) : null}</Shot>; };
/** 20. Three winters ago: the rain, the crack, the fall. */
export const Collapse: S = () => { const f = useCurrentFrame(), go = f - 48, flash = f > 5 && f < 9 ? 0.6 : f > 43 && f < 48 ? 0.8 : 0, sh = go > 8 && go < 26 ? Math.sin(f * 2.4) * 12 : 0;
  const fall = (n: number, r: number) => { if (go < 0) { const w = ez(f, 18, 48, 0, 1) * (r / 12) * 26; return `translate(${w} 0)`; } const t = Math.max(0, go - (12 - r) * 0.5 - random("q" + n) * 4), floor = (r + 0.4) * 48, y = Math.min(floor - random("p" + n) * 130, t * t * 2.4), x = 26 * (r / 12) + Math.min(t, 20) * (4 + random("k" + n) * 15) * (0.3 + r / 12); return `translate(${x} ${y})`; };
  return <Shot bg="pichla" tint="#b3bccb" from={[-60 + sh, 90, 1.02]} to={[60 + sh, 190, 1.4]} night={[80, 860, 1700]} over={<><AbsoluteFill style={{ backgroundColor: "#dfe6ea", opacity: flash * 0.5 }} /><Rain f={f} n={120} /></>}><Bricks x={300} y={1480} cols={6} rows={13} fall={fall} old />
    {f > 12 && go < 2 ? <path d="M520 850 l40 90 l-50 80 l70 100 l-40 90 l50 110" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - ez(f, 12, 42, 0, 1)} fill="none" {...ink(13)} /> : null}<Dust t={go - 8} x={620} y={1480} n={34} s={2.4} /></Shot>; };
/** 21. His lamp and one sandal. */
export const Under: S = () => { const f = useCurrentFrame(), out = f > 26;
  return <Shot bg="pichla" tint="#b3bccb" from={[-50, 40, 1.05]} to={[40, 140, 1.5]} bz={1.7} by={-300} blur={4} night={[720, 1290, out ? 1000 : 1350 - Math.abs(Math.sin(f * 1.1)) * 260]} over={<><AbsoluteFill style={{ backgroundColor: "#1b2028", opacity: ez(f, 26, 36, 0, 0.3) }} /><Rain f={f} /></>}>
    {Array.from({ length: 17 }, (_, i) => <g key={i} transform={`translate(${-60 + ((i * 137) % 620)} ${1330 - ((i * 71) % 260) * (1 - ((i * 137) % 620) / 760)}) rotate(${(i * 53) % 70 - 35}) scale(1.05)`}><Brick c={["#8a5340", "#7a4836", "#955f49"][i % 3]} chip={i % 2 === 0} /></g>)}
    <g transform="translate(560 1480) rotate(-14) scale(1.5)"><path d="M-104 0 Q-110 -34 -60 -34 Q0 -22 60 -36 Q112 -34 106 2 Q90 28 0 22 Q-90 28 -104 0Z" fill="#6b3a26" {...ink(6)} /><path d="M-10 -28 Q30 -76 70 -30 M20 -52 L58 -4" fill="none" {...ink(13)} /></g>
    <g transform="translate(820 1400) rotate(-16) scale(1.5)">{out ? <><path d="M-76 -30 Q0 -12 84 -34 Q68 12 0 12 Q-60 12 -76 -30Z" fill="#8a4a2c" {...ink(6)} /><path d={`M50 -30 q${-18 + Math.sin(f * 0.3) * 8} -50 6 -90 q22 -40 -4 -80`} fill="none" stroke="#cfc6b6" strokeWidth="7" strokeLinecap="round" opacity={Math.max(0, 0.7 - (f - 26) / 40)} /></> : <Lamp f={f * 2} />}</g></Shot>; };
/** 22. Everyone looks at the sky. */
export const Blamed: S = () => { const f = useCurrentFrame(), W: [Who, number, number, number][] = [["larka", 60, 1500, 0.86], ["nana", 290, 1480, 0.88], ["darzi", 800, 1480, -0.88], ["chacha", 1010, 1510, -0.86]];
  return <Shot bg="village" tint="#a9b0b4" from={[-60, 70, 1]} to={[50, -40, 1.36]}>{W.map(([w, x, y, s], i) => <g key={w} transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}><Person who={w} lookY={-0.9} nod={-10 + Math.sin(f * 0.34 + i) * 5} brow="worry" lid={0.05} mood="sad" arms={(["chest", "think", "pray", "belt"] as const)[i]} /></g>)}
    <g transform="translate(330 2080) scale(1.3)"><Person who="baba" lookY={-1} nod={-9 + Math.sin(f * 0.4) * 5} brow="worry" lid={0.05} mouth={0.15 + Math.abs(Math.sin(f * 0.6)) * 0.2} near={[ez(f, 2, 14, 60, 150), ez(f, 2, 14, -560, -900)]} nearHand="open" nearTurn={-20} /></g><g transform="translate(790 2090) scale(-1.3 1.3)"><Person who="khala" lookY={-0.6} nod={-4 + Math.sin(f * 0.4 + 2) * 6} brow="worry" mood="sad" arms="chest" /></g></Shot>; };
/** 23. Behind them, he looks at the crumb in his fist. */
export const OnlyHe: S = () => { const f = useCurrentFrame();
  return <Shot bg="village" tint="#a9b0b4" from={[-20, 30, 1.02]} to={[10, -100, 1.5]} bz={1.2} blur={5}><g transform="translate(560 2260) scale(1.6)"><Person who="mistri" lid={ez(f, 3, 14, 0.2, 0.62)} lookY={0.9} look={0.4} nod={ez(f, 3, 14, 0, 13)} brow="worry" mood="sad" near={[110, -590 + ez(f, 4, 16, 60, 0)]} nearHand={f < 22 ? "open" : "fist"} nearTurn={-20} /></g>
    {f < 22 ? null : Array.from({ length: 9 }, (_, i) => { const t = f - 22 - i; return t < 0 ? null : <circle key={i} cx={760 + i * 7} cy={1340 + t * t * 2} r={7} fill="#9a5a43" />; })}<g style={{ filter: "blur(5px)" }}><g transform="translate(-40 2560) scale(1.7)"><Person who="chacha" nod={-6} lookY={-0.8} /></g><g transform="translate(1140 2540) scale(-1.7 1.7)"><Person who="nana" nod={-6} lookY={-0.8} /></g></g></Shot>; };
const Men: React.FC<{ f: number; up: number; back?: number }> = ({ f, up, back = 0 }) => <>{([["larka", 40, 1500, 1], ["darzi", 230, 1470, 1], ["motu", 850, 1470, -1], ["nana", 1040, 1505, -1]] as [Who, number, number, number][]).map(([w, x, y, s], i) => <g key={w} transform={`translate(${x - s * back * 46} ${y}) scale(${s * 0.92} .92)`}><StickMan who={w} torch={i === 0 || i === 3} f={f + i * 7} h={[170 - up * 10, -520 - up * 270]} a={14 + up * 22 + Math.sin(f * 0.4 + i) * 4} brow={back > 0.4 ? "up" : "stern"} look={0.8} lid={0.1} mouth={up > 0.5 && back < 0.4 ? 0.35 : 0} lean={up * 7 - back * 12} /></g>)}</>;
/** 24. The sticks go up. */
export const SticksUp: S = () => { const f = useCurrentFrame(), u = ez(f, 3, 15, 0, 1);
  return <Shot bg="pichla" from={[0, 150, 1.05]} to={[0, 0, 1.36]} night={[540, 800, 1700]}><Bricks x={-60} y={1440} cols={10} rows={11} /><Men f={f} up={u} /><g transform="translate(560 1800) scale(1.02)"><Person who="mistri" pose="kneel" lid={0.8} nod={14} mood="sad" brow="worry" arms="rest" /></g></Shot>; };
/** 25. She walks in between, lamp first. */
export const Between: S = () => { const f = useCurrentFrame(), x = 1130 - ez(f, 0, 40, 0, 360, Easing.out(Easing.quad)), go = f < 40, b = ez(f, 26, 44, 0, 1), k = 1.12 * 0.93, W = <g><g transform={`translate(${x} 1850) scale(-1.12 1.12)`}><Person who="bewa" walk={go ? f * 0.3 : undefined} pose={go ? "walk" : "stand"} look={0.7} lid={0.14} brow="stern" near={[160, -640]} nearHand="open" nearTurn={24} far={[130, -610]} farHand="open" /></g><g transform={`translate(${x - 240 * k} ${1850 - 668 * k}) scale(-.9 .9)`}><Lamp f={f} /></g></g>;
  return cut(f, 54, <Shot bg="pichla" from={[60, 90, 1.05]} to={[-20, 0, 1.3]} night={[x - 230, 1150, 1500 + b * 300]}><Bricks x={-60} y={1440} cols={10} rows={11} /><Men f={f} up={1 - b} back={b} /><g transform="translate(230 1800) scale(1)"><Person who="mistri" pose="kneel" lid={ez(f, 30, 40, 0.8, 0.1)} nod={ez(f, 30, 42, 14, -8)} lookY={-0.5} look={0.7} mood="sad" brow="worry" /></g>{W}</Shot>,
  <LampFace />); };
const LampFace: React.FC = () => { const f = useCurrentFrame(); return <Shot bg="pichla" from={[-10, 40, 1]} to={[-40, -70, 1.36]} bz={1.2} blur={5} night={[330, 1330, 1500]}><g transform="translate(640 2430) scale(-1.8 1.8)"><Person who="bewa" lid={lid(f, 16, 0.16)} look={0.7} brow="stern" near={[110, -560]} nearHand="open" nearTurn={24} /></g><g transform={`translate(352 ${1452 + Math.sin(f * 0.2) * 5}) scale(-1.7 1.7)`}><Lamp f={f} /></g></Shot>; };
/** 26. "I have known since the third night." */
export const Known: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return <Close who="bewa" bg="pichla" flip x={600} s={2.15} mouth={m} lid={lid(f, 40, ez(f, 0, 14, 0.42, 0.16))} look={0.6} lookY={0.25} nod={3 + m * 4} near={[96, -540]} nearHand="open" nearTurn={24} from={[0, 30, 1]} to={[-30, -110, 1.34]} lx={300} ly={1500} front={<g transform="translate(300 1470) scale(-1.7 1.7)"><Lamp f={f} /></g>} />; };
/** 27. "Then why didn't you stop me?" */
export const WhyNot: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return <Close who="mistri" bg="pichla" x={450} s={2} mouth={m} lid={0.08} look={0.6} lookY={-0.7} nod={ez(f, 0, 14, 8, -9)} brow="worry" mood="sad" tear={ez(f, 24, 54, 0.02, 0.95, Easing.linear)} near={[ez(f, 6, 18, 20, 150), ez(f, 6, 18, -480, -580)]} nearHand="open" nearTurn={10} from={[-30, -10, 1]} to={[40, -110, 1.32]} lx={900} ly={1250} />; };
/** 28. "I was waiting for you to say it." */
export const SayIt: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start);
  return cut(f, 40, <Close who="bewa" bg="pichla" flip x={600} s={2.15} mouth={m} near={[96, -540]} nearHand="open" nearTurn={24} lid={0.3} look={0.5} lookY={0.4} nod={5 + m * 3} brow="worry" mood="sad" tear={ez(f, 6, 40, 0.02, 0.95, Easing.linear)} from={[0, -40, 1.1]} to={[-30, -150, 1.46]} lx={300} ly={1500} front={<g transform="translate(300 1470) scale(-1.7 1.7)"><Lamp f={f} /></g>} />, <Pair />); };
const Pair: React.FC = () => { const f = useCurrentFrame(); return <Shot bg="pichla" from={[0, 60, 1.06]} to={[0, 110, 1.3]} night={[620, 1180, 1500]}><Bricks x={-60} y={1440} cols={10} rows={11} /><g transform="translate(330 1800) scale(1.08)"><Person who="mistri" pose="kneel" lid={ez(f, 2, 10, 0.1, 1)} nod={ez(f, 2, 14, -8, 16)} mood="sad" brow="worry" arms="weep" /></g><g transform="translate(800 1830) scale(-1.12 1.12)"><Person who="bewa" lid={0.45} lookY={0.8} nod={8} mood="sad" near={[150, -600]} nearHand="open" nearTurn={24} /></g><g transform="translate(556 1186) scale(-.9 .9)"><Lamp f={f} /></g></Shot>; };
/** 29. She lifts the brick out of the dust. */
export const PicksUp: S = () => { const f = useCurrentFrame(), d = ez(f, 0, 12, -420, 0), u = ez(f, 16, 38, 0, 420);
  return <Shot bg="pichla" from={[0, 90, 1.05]} to={[20, -40, 1.34]} bz={2} by={-800} blur={5} night={[220, 1150, 1500]}><ellipse cx="540" cy="1330" rx={230 - u * 0.2} ry="34" fill="#1f0f08" opacity={0.45 - u / 1600} /><g transform={`translate(540 ${1260 - u}) rotate(${-u * 0.02}) scale(1.75)`}><Brick /></g><g transform={`translate(560 ${1130 + d - u}) scale(1.35)`}><BigArm who="bewa" /></g>{u > 0 ? Array.from({ length: 12 }, (_, i) => <circle key={i} cx={400 + i * 26} cy={1320 - u + ((f * 21 + i * 57) % 300)} r={4 + (i % 3) * 3} fill="#c9a277" opacity=".6" />) : null}</Shot>; };
/** 30. ...and lays it in his open hands. */
export const GivesBack: S = () => { const f = useCurrentFrame(), d = ez(f, 0, 18, -520, 0), r = ez(f, 26, 44, 0, -640), k = f > 17 ? Math.max(0, 14 - (f - 17) * 2) : 0;
  return <Shot bg="pichla" from={[-20, -20, 1]} to={[10, 80, 1.4]} bz={1.6} blur={7} night={[860, 800, 1600]}><g transform={`translate(210 ${1190 + k}) rotate(6) scale(1.24)`}><Palm who="mistri" dust={0.8} curl={ez(f, 24, 42, 0, 0.8)} /></g><g transform={`translate(900 ${1270 + k}) rotate(-6) scale(-1.24 1.24)`}><Palm who="mistri" dust={0.8} curl={ez(f, 26, 44, 0, 0.8)} /></g><g transform={`translate(550 ${1130 + d + k}) scale(1.75)`}><Brick /></g><g transform={`translate(560 ${1000 + d + r + k}) scale(1.3)`}><BigArm who="bewa" /></g></Shot>; };
/** 31. "Now finish it. In daylight." The night turns to morning behind them. */
export const Daylight: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start), sun = ez(f, 26, 58, 0, 1);
  const people = <><Bricks x={-60} y={1440} cols={10} rows={11} /><g transform="translate(280 1840) scale(1.14)"><Person who="mistri" lid={ez(f, 28, 42, 0.5, 0.08)} look={0.7} nod={ez(f, 28, 44, 10, -4)} brow="worry" mood={f > 44 ? "awe" : "sad"} near={[130, -560]} nearHand="flat" nearTurn={-14} far={[170, -548]} farHand="flat" /></g><g transform="translate(446 1168) scale(.8)"><Brick /></g><g transform="translate(830 1850) scale(-1.2 1.2)"><Person who="bewa" mouth={m} look={0.7} lid={0.18} nod={m * 5} near={[ez(f, 30, 42, 10, 200), ez(f, 30, 42, -480, -600)]} nearHand={f > 30 ? "point" : "fist"} nearTurn={-20} /></g></>;
  return <><Shot bg="pichla" from={[10, 90, 1.06]} to={[-20, -10, 1.46]} night={[560, 1150, 1600]}>{people}</Shot><AbsoluteFill style={{ opacity: sun }}><Shot bg="pichlaDin" from={[10, 90, 1.06]} to={[-20, -10, 1.46]}>{people}</Shot></AbsoluteFill></>; };
/** 32. In front of everybody. */
export const Builds: S = () => { const f = useCurrentFrame(), c = (f % 42) / 42, d = ez(c, 0.05, 0.5, 0, 1), r = f < 42 ? 0 : 1;
  return cut(f, 50, <Shot bg="pichlaDin" from={[-120, 110, 1.02]} to={[60, 60, 1.42]}>{([["khala", 60, 1500, 1], ["larka", 250, 1480, 1]] as [Who, number, number, number][]).map(([w, x, y, s], i) => <g key={w} transform={`translate(${x} ${y}) scale(${s * 0.8} .8)`}><Person who={w} look={0.8} lid={0.1} brow="up" nod={breathe(f, i) * 2} arms={i ? "belt" : "chest"} /></g>)}<Bricks x={560} y={1560} cols={7} rows={9 + r * 0.15} /><g transform="translate(400 1800) scale(1.14)"><Person who="mistri" look={0.7} lid={0.2} lean={4 + d * 6} near={[120 + d * 110, -480 - d * 90]} nearHand="flat" far={[150 + d * 110, -470 - d * 90]} farHand="flat" /></g>{c < 0.62 ? <g transform={`translate(${594 + d * 125} ${1203 - d * 103}) scale(.62)`}><Brick /></g> : null}</Shot>, <Sweat />); };
const Sweat: React.FC = () => { const f = useCurrentFrame(); return <Close who="mistri" bg="pichlaDin" day x={430} s={1.9} look={ez(f, 8, 14, 0.7, -0.7)} lid={lid(f, 20, 0.16)} nod={ez(f, 6, 16, 6, -3)} brow="up" near={[130, ez(f, 2, 14, -480, -560)]} nearHand="open" far={[150, ez(f, 2, 14, -450, -530)]} farHand="open" back={<Bricks x={620} y={1700} cols={6} rows={15} />} front={<g transform={`translate(${430 + 158 * 1.77} ${2520 - (628 - ez(f, 2, 14, 80, 0)) * 1.77}) scale(1.3)`}><Brick /></g>} from={[-30, 0, 1]} to={[40, -60, 1.24]} />; };
/** 33. The same men, bricks from hand to hand. */
export const Carry: S = () => { const f = useCurrentFrame(), W: [Who, number][] = [["nana", 60], ["darzi", 300], ["motu", 550], ["larka", 800]], t = f / 15;
  return cut(f, 46, <Shot bg="pichlaDin" from={[-150, 80, 1.08]} to={[130, 60, 1.36]}><Bricks x={860} y={1520} cols={5} rows={10} /><Bricks x={-300} y={1500} cols={3} rows={5} />{W.map(([w, x], i) => { const a = Math.sin(t * Math.PI * 0.7 + i * Math.PI); return <g key={w} transform={`translate(${x} ${1720}) scale(.98)`}><Person who={w} look={a > 0 ? 0.8 : -0.8} lean={a * 5} mood="smile" near={[60 + a * 130, -560]} nearHand="open" far={[90 + a * 130, -540]} farHand="open" nod={breathe(f, i)} /></g>; })}
    {[0, 1, 2, 3].map((i) => { const a = Math.sin(t * Math.PI * 0.7 + i * Math.PI); return <g key={i} transform={`translate(${W[i][1] + (110 + a * 130) * 0.98} ${1720 - 600 - Math.abs(a) * 8}) scale(.6)`}>{i % 2 ? <Brick /> : <Brick c="#b0634a" />}</g>; })}</Shot>, <Hand2Hand />); };
const Hand2Hand: React.FC = () => { const f = useCurrentFrame(), g = ez(f, 3, 18, 0, 1); return <Shot bg="pichlaDin" from={[-40, 30, 1]} to={[20, -40, 1.36]} bz={1.1} blur={3}><Bricks x={600} y={1700} cols={7} rows={13} /><g transform="translate(230 2060) scale(1.4)"><Person who="karim" look={0.8} lid={lid(f, 24, 0.24)} nod={ez(f, 22, 32, -2, 10)} mood="smile" brow="calm" near={[130 + g * 70, -560]} nearHand="open" far={[150 + g * 60, -520]} farHand="open" /></g><g transform="translate(880 2070) scale(-1.36 1.36)"><Person who="mistri" look={0.7} lid={0.14} nod={ez(f, 26, 36, 0, 9)} brow="worry" mood="awe" near={[190, -570]} nearHand="open" far={[200, -530]} farHand="open" /></g><g transform={`translate(${470 + g * 90} 1250) scale(1.05)`}><Brick /></g></Shot>; };
/** 34. The lamp on the step, thin in the morning. */
export const DayLamp: S = () => { const f = useCurrentFrame(), o = ez(f, 6, 66, 1, 0.25);
  return <Shot bg="sehanDin" from={[-170, 120, 1]} to={[235, 20, 1.72]} bz={1.25} bx={-150} by={-120} blur={3}><MudWall x0={-420} x1={420} y={1010} y2={1560} /><path d="M380 1480 H1500 V2300 H380Z" fill="#d8b68a" {...ink(9)} /><path d="M380 1570 H1500" {...ink(6)} opacity=".5" />
    <g transform="translate(720 1474) scale(2.5)"><path d={`M50 -20 C36 ${-20 - 22 * o} 42 ${-20 - 50 * o} ${52 + Math.sin(f * 0.7) * 4} ${-24 - 78 * o} C66 ${-20 - 50 * o} 66 ${-20 - 22 * o} 50 -20Z`} fill="#f3a93c" /><path d="M-76 -30 Q0 -12 84 -34 Q68 12 0 12 Q-60 12 -76 -30Z" fill="#8a4a2c" {...ink(6)} /><path d="M-56 -8 Q0 8 54 -8" stroke="#5e2f1b" strokeWidth="9" fill="none" /><path d={`M50 ${-34 - 78 * o} q${Math.sin(f * 0.16) * 16} -40 0 -80 q-14 -36 6 -70`} fill="none" stroke="#efe6d2" strokeWidth="5" opacity={0.6 - o * 0.5} strokeLinecap="round" /></g></Shot>; };
/** 35. The wall finished: everybody in the sun. */
export const Truth: S = () => { const f = useCurrentFrame(), B: [Who, number, number][] = [["nana", 60, 1], ["motu", 240, 1], ["baba", 420, 1], ["karim", 640, -1], ["chacha", 850, -1], ["khala", 1030, -1]];
  return <Shot bg="pichlaDin" from={[-170, -120, 1.62]} to={[0, 60, 1.02]} push={[8, 66]}><Bricks x={-240} y={1500} cols={14} rows={15} />{B.map(([w, x, s], i) => <g key={w} transform={`translate(${x} 1600) scale(${s * 0.84} .84)`}><Person who={w} mood="smile" look={0.6} lid={lid(f, 30 + i * 6, 0.2)} nod={breathe(f, i) * 2 + ez(f, 40 + i * 3, 52 + i * 3, 0, 6)} arms={(["belt", "rest", "chest", "rest", "belt", "pray"] as const)[i]} /></g>)}
    <g transform="translate(300 1880) scale(1.18)"><Person who="mistri" look={ez(f, 14, 22, 0.1, 0.8)} lid={ez(f, 10, 22, 0.6, 0.12)} nod={ez(f, 10, 24, 12, -3)} mood={f > 28 ? "smile" : "calm"} arms="chest" /></g><g transform="translate(800 1880) scale(-1.18 1.18)"><Person who="bewa" look={0.7} lid={lid(f, 46, 0.18)} mood="smile" nod={ez(f, 30, 42, 0, 9)} near={[60, -520]} nearHand="flat" far={[90, -500]} farHand="flat" /></g></Shot>; };

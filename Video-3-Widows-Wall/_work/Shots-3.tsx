import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Lamp, MudWall, Palm, Person, Who } from "./Art";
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
    {night ? <><AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(circle ${night[2] * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, #ffeecb 0, #f0c894 26%, #c0926a 52%, #8f6c54 78%, #745747 100%)` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle ${night[2] * 0.42 * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, rgba(255,176,74,.62), rgba(255,140,50,.18) 45%, transparent)` }} /></> : null}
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

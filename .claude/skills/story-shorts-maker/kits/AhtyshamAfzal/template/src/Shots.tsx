import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BigArm, Board, Case, Chest, Ghost, Glass, GlassTop, INK, ink, Lamp, P2, Person, Shovel, spot, Who } from "./Art";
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
const Shade: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 0.42 }) => <g style={{ filter: "brightness(0) sepia(1) blur(7px)", opacity: o }}>{children}</g>;
type S = React.FC<{ start: number }>;
const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;
const TableEdge: React.FC<{ y: number }> = ({ y }) => <g><path d={`M-300 ${y} H1400 V${y + 900} H-300Z`} fill="#6d4128" {...ink(8)} /><path d={`M-300 ${y + 54} H1400`} {...ink(6)} /><path d={`M-300 ${y + 58} H1400 V${y + 130} H-300Z`} fill="#2b1a12" opacity=".35" /></g>;

/** 1. Night hut: two men over the board, and a hooded shadow on the wall between them. */
export const Table1: S = () => {
  const f = useCurrentFrame(), gx = Math.sin(f * 0.26 - 0.6) * 62;
  const man = (k: number) => <g transform={`translate(${k ? 850 : 230} 1700) scale(${k ? -0.8 : 0.8} .8)`}><Person who={k ? "hill" : "jones"} lean={8 + breathe(f, k * 2)} nod={7} lid={lid(f, 10 + k * 6, 0.35)} lookY={0.7} look={0.5} near={[-30, -440]} nearHand="flat" far={[k ? 296 - gx * 0.9 : 296 + gx * 0.9, -484]} farHand="point" /></g>;
  return <Shot bg="hut" from={[0, 190, 1.28]} to={[0, 215, 1.5]} night={[540, 1290, 1500]}>
    <Shade o={ez(f, 0, 12, 0.3, 0.62)}><g transform={`translate(540 ${880 - f * 1.6}) scale(.78)`}><Ghost f={f} id="sh" /></g></Shade>
    {man(0)}{man(1)}
    <g transform="translate(540 1440) scale(.68)"><Board flat={0.3} /></g><g transform={`translate(${540 + gx * 0.74} 1405) scale(.66)`}><Glass /></g><g transform="translate(690 1385) scale(.8)"><Lamp f={f} /></g>
    <path d="M470 1575 L440 1900 H500 L540 1590 L580 1900 H640 L610 1575Z" fill="#452718" {...ink()} />
  </Shot>;
};
/** 2. The ghost rises behind the lamp. */
export const Rises: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 20, 260, 0, Easing.out(Easing.cubic));
  return <Shot bg="hut" from={[0, 0, 1.02]} to={[0, -50, 1.12]} night={[540, 1500, 1500]} bz={1.12}>
    <g transform={`translate(540 ${760 + u}) scale(1.12)`} opacity={ez(f, 0, 16, 0, 0.9)}><Ghost f={f} /></g>
    <g transform="translate(200 2160) scale(1.34)"><Person who="jones" lean={-3} nod={-11} lid={0} look={0.5} lookY={-0.7} brow="up" mouth={0.22} near={[104, -470]} nearHand="flat" nearTurn={8} far={[190, -560]} farHand="open" farTurn={-30} /></g>
    <g transform="translate(880 2160) scale(-1.34 1.34)"><Person who="hill" lean={-3 - ez(f, 4, 14, 0, 3)} nod={-10} lid={lid(f, 18, 0)} look={0.5} lookY={-0.7} brow="worry" mouth={0.3} arms="chest" /></g>
    <TableEdge y={1660} /><g transform="translate(520 1664) scale(1.15)"><Lamp f={f} /></g>
  </Shot>;
};
/** 3. The boss in the doorway. */
export const Believer: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="door" from={[-10, 30, 1]} to={[-20, -20, 1.3]} push={[3, 17]} night={[80, 1330, 1500]}>
    <g transform="translate(150 60) scale(1.06)"><Shade o={0.3}><g transform="translate(420 2330) scale(1.55)"><Person who="boss" nod={breathe(f)} /></g></Shade></g>
    <g transform="translate(560 2330) scale(-1.55 1.55)"><Person who="boss" lid={f < 7 ? 0.45 : lid(f, 15, 0)} look={0.5} brow={f < 7 ? "calm" : "up"} nod={-2 + breathe(f)} mouth={f > 9 ? 0.34 : 0} mood={f > 9 ? "awe" : "calm"} near={[20 + ez(f, 7, 13, 0, 14), -480 - ez(f, 7, 13, 0, 118)]} nearHand="flat" nearTurn={-10} /></g>
  </Shot>;
};
const PEN: P2[][] = [[[-250, -90], [-195, 0]], [[-135, -100], [-230, 110]], [[0, -96], [-84, -90], [-90, 96], [0, 90]], [[-88, 0], [-18, -4]], [[180, -76], [130, -100], [74, -66], [96, -16], [156, 10], [166, 64], [116, 98], [58, 74]]];
const PLEN = PEN.map((s) => s.slice(1).reduce((n, p, i) => n + Math.hypot(p[0] - s[i][0], p[1] - s[i][1]), 0)), PALL = PLEN.reduce((a, b) => a + b, 0);
/** 4. He writes down every word. */
export const EveryWord: S = () => {
  const f = useCurrentFrame(); let left = ez(f, 1, 24, 0, 1, Easing.linear) * PALL, tip: P2 = PEN[0][0]; const lines: string[] = [];
  PEN.forEach((s, j) => { if (left <= 0) return; let n = Math.min(left, PLEN[j]); left -= PLEN[j]; let d = `M${s[0]}`; for (let i = 1; i < s.length && n > 0; i++) { const l = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]), u = Math.min(1, n / l); tip = [s[i - 1][0] + (s[i][0] - s[i - 1][0]) * u, s[i - 1][1] + (s[i][1] - s[i - 1][1]) * u]; d += `L${tip}`; n -= l; } lines.push(d); });
  const up = ez(f, 25, 33, 0, 1);
  return <Shot bg="table" from={[0, 0, 1]} to={[-10, 20, 1.13]} night={[880, 1640, 1700]}>
    <g transform="translate(850 1700) scale(1.7)"><Lamp f={f} /></g>
    <g transform="translate(500 1080) rotate(-6)"><path d="M-366 -396 H394 V544 H-366Z" fill="#1f0f08" opacity=".4" /><path d="M-390 -420 H370 V520 H-390Z" fill="#d9c7a2" {...ink(8)} /><path d="M-390 -420 H-330 V520 H-390Z" fill="#b39f78" opacity=".6" /><path d="M-300 -330 q60 -14 120 0 t130 0 t120 0 M-300 -260 q60 -14 120 0 t130 0 t90 0 M-300 220 H310 M-300 300 H310 M-300 380 H310" fill="none" stroke="#8f7a58" strokeWidth="6" strokeLinecap="round" />
      {lines.map((d, i) => <path key={i} d={d} fill="none" stroke="#2a2622" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round" />)}
      <g transform={`translate(${tip[0] + up * 170} ${tip[1] - up * 110})`}><g transform="rotate(-32)"><path d="M0 0 L-13 -44 V-330 H13 V-44Z" fill="#6b4028" {...ink(7)} /><path d="M0 0 L-12 -42 H12Z" fill="#4a4a48" {...ink(4)} /><g transform="translate(-6 -178) rotate(-14) scale(1.15)"><BigArm who="boss" /></g></g></g></g>
  </Shot>;
};
/** 5. The interpreter's question. The boss at the edge of the picture. */
export const Asks: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), h = ez(f, 2, 10, 0, 1);
  return <Shot bg="lane" from={[0, 0, 1]} to={[30, -40, 1.09]} bz={1.1} bx={-120}>
    <g transform="translate(1010 2330) scale(-1.5 1.5)"><Person who="boss" lid={lid(f, 18, 0.12)} look={0.6} brow="up" mood={f > 14 ? "awe" : "calm"} nod={breathe(f) + ez(f, 14, 20, 0, -4)} arms="belt" /></g>
    <g transform="translate(330 2400) scale(1.6)"><Person who="talker" lid={lid(f, 11, 0.05)} look={0.8} brow="up" mouth={Math.max(0.05, m)} lean={1 + h * 2} nod={-2 + m * 4} near={[40 + h * 110, -470 - h * 60 + Math.sin(f * 0.3) * 8]} nearHand="open" nearTurn={-32} /></g>
  </Shot>;
};
/** 6. What the boss is dreaming of. */
export const Treasure: S = () => {
  const f = useCurrentFrame(), o = ez(f, 6, 20, 0, 1, Easing.out(Easing.cubic)), h = ez(f, 18, 38, -520, 0, Easing.out(Easing.quad));
  return <Shot bg="hills" from={[0, 60, 1]} to={[0, 150, 1.22]}>
    <ellipse cx="540" cy="1470" rx="450" ry="110" fill="#2f180d" {...ink(8)} /><defs><radialGradient id="gold"><stop offset="0" stopColor="#ffd880" stopOpacity=".8" /><stop offset="1" stopColor="#ffb040" stopOpacity="0" /></radialGradient></defs>
    <g transform="translate(540 1480) scale(1.2)"><Chest open={o} /></g><circle cx="540" cy="1170" r="430" fill="url(#gold)" opacity={o * (0.32 + Math.sin(f * 0.4) * 0.1)} />
    <path d="M-300 1440 Q-40 1420 70 1470 Q300 1590 540 1580 Q800 1590 1010 1465 Q1120 1420 1400 1440 V2400 H-300Z" fill="#8f5932" {...ink(8)} /><path d="M80 1660 q120 30 260 10 M600 1760 q160 -20 300 6 M200 1850 h150" fill="none" stroke="#6a3f22" strokeWidth="8" strokeLinecap="round" />
    <g transform={`translate(640 ${1130 + h}) rotate(12) scale(1.05)`}><BigArm who="boss" /></g>
  </Shot>;
};
/** 7. Jones, alone, almost smiling. */
export const Trick: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="hut" from={[0, 0, 1]} to={[20, -40, 1.24]} push={[2, 16]} bz={1.35} bx={-60} by={100} blur={4} night={[900, 1560, 1700]}>
    <g transform="translate(400 2560) scale(2.05)"><Person who="jones" lid={lid(f, 5, 0.42)} look={ez(f, 8, 12, -0.4, 1)} mood={f > 9 ? "smile" : "calm"} brow={f > 9 ? "stern" : "calm"} nod={ez(f, 6, 14, 0, 4)} near={[78 - ez(f, 5, 11, 0, 60), -704 + ez(f, 5, 11, 0, 214)]} nearTurn={ez(f, 5, 11, -30, 0)} /></g>
    <g transform="translate(870 1840) scale(1.5)"><Lamp f={f} /></g>
  </Shot>;
};
/** 8. From above: their fingers push the glass. */
export const Push: S = () => {
  const f = useCurrentFrame(), u = Math.max(0, (f - 1) / 10), i = Math.min(2, Math.floor(u)), e = ez(Math.min(1, u - i), 0, 0.8, 0, 1), a: P2 = i ? spot("DIG"[i - 1], 235) : [-90, 60], b = spot("DIG"[i], 235), x = 540 + (a[0] + (b[0] - a[0]) * e) * 1.05, y = 1000 + (a[1] + (b[1] - a[1]) * e) * 1.05;
  return <Shot bg="table" from={[0, 0, 1]} to={[30, 10, 1.14]} night={[850, 1600, 1750]}>
    <g transform="translate(850 1700) scale(1.5)"><Lamp f={f} /></g><g transform="translate(540 1000) scale(1.05)"><Board /></g><g transform={`translate(${x} ${y})`}><GlassTop /></g>
    <g transform={`translate(${x - 98} ${y - 92}) rotate(-47) scale(.8)`}><BigArm who="jones" finger /></g><g transform={`translate(${x - 92} ${y + 98}) rotate(-137) scale(-.8 .8)`}><BigArm who="hill" finger /></g>
    
  </Shot>;
};
/** 9. One look between them. */
export const Glance: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="hut" from={[0, 0, 1]} to={[0, -20, 1.08]} bz={1.2} night={[540, 1620, 1450]}>
    <g transform="translate(215 2270) scale(1.6)"><Person who="jones" lid={lid(f, 14, 0.4)} look={0.9} mood="smile" nod={ez(f, 2, 8, 0, 6)} near={[60, -470]} nearHand="flat" /></g>
    <g transform="translate(865 2270) scale(-1.6 1.6)"><Person who="hill" lid={lid(f, 7, 0.4)} look={0.9} mood={f > 5 ? "smile" : "calm"} nod={ez(f, 6, 12, 0, 6)} near={[70, -480]} nearHand="point" /></g>
    <TableEdge y={1720} /><g transform="translate(520 1722) scale(1.2)"><Lamp f={f} /></g>
  </Shot>;
};
/** 10. The ghost commands, the boss obeys. */
export const Orders: S = () => {
  const f = useCurrentFrame(), h = ez(f, 5, 11, 0, 1);
  return <Shot bg="yard" from={[0, 0, 1]} to={[0, 20, 1.1]} night={[430, 760, 2100]}>
    <g transform="translate(330 590) scale(1.12)" opacity=".92"><Ghost f={f} arm={ez(f, 0, 9, 0.05, 1)} /></g>
    <g transform="translate(790 1870) scale(-.98 .98)"><Person who="boss" lid={0} look={0.6} lookY={-0.8} brow="up" mood="awe" nod={-8} near={[-100, -388]} far={[150 - h * 18, -430 - h * 500]} farBend={1} farHand="flat" /></g>
  </Shot>;
};
/** 11. And somebody has to dig. */
export const Dig: S = () => {
  const f = useCurrentFrame(), p = f % 14, d = p < 5 ? ez(p, 0, 5, -170, 50, Easing.in(Easing.quad)) : ez(p, 6, 14, 50, -170), r = p < 5 ? -6 : ez(p, 6, 12, -6, 12), t = p - 9;
  return <Shot bg="yard" from={[0, 0, 1]} to={[0, 40, 1.12]} bz={1.4} by={-140} blur={4}>
    <path d="M-300 1400 Q100 1340 330 1410 Q560 1470 800 1400 Q1000 1360 1400 1390 V2400 H-300Z" fill="#9c6539" {...ink(8)} /><ellipse cx="560" cy="1520" rx="360" ry="96" fill="#2f180d" {...ink(8)} />
    {t >= 0 ? Array.from({ length: 11 }, (_, i) => { const u = t + 1.5, vx = 26 + random("a" + i) * 34, vy = -30 - random("v" + i) * 26, z = 0.7 + random("z" + i) * 1.3; return <path key={i} transform={`translate(${600 + vx * u} ${1370 + vy * u + u * u * 4.6}) rotate(${u * 16 + i * 40}) scale(${z})`} d="M-16 -9 Q-4 -20 12 -13 L19 5 Q6 18 -9 13Z" fill={i % 2 ? "#6a3f22" : "#83502f"} {...ink(4)} />; }) : null}
    <g transform={`translate(560 ${1520 + d}) rotate(${r})`}><Shovel />{p >= 5 && t < 0 ? <path d="M-96 -150 Q-90 -262 -30 -270 Q10 -320 50 -272 Q100 -250 94 -150 Q0 -110 -96 -150Z" fill="#6a3f22" {...ink(6)} /> : null}<g transform="translate(4 -560) rotate(24) scale(.95)"><BigArm who="talker" /></g></g>
    <path d="M190 1550 Q560 1690 936 1540 L1010 1660 Q560 1780 110 1660Z" fill="#9c6539" /><path d="M190 1546 Q560 1680 936 1536" fill="none" {...ink(8)} />
    {[[80, 1400, 1], [960, 1392, 0.8]].map(([x, y, k]) => <path key={x} transform={`translate(${x} ${y}) scale(${k})`} d="M-190 20 Q-150 -60 -70 -74 Q-20 -130 50 -84 Q130 -70 180 20Z" fill="#6a3f22" {...ink(7)} />)}
    </Shot>;
};
/** 12. Madness, performed: one stares and tears paper, one weeps over a book. */
export const Mad: S = () => {
  const f = useCurrentFrame(), s = Math.sin(f * 0.34);
  return <Shot bg="ward" from={[0, 40, 1]} to={[-130, -10, 1.32]} push={[9, 27]}>
    <g transform="translate(830 1800) scale(-1.06 1.06)"><Person who="hill" pose="kneel" lid={lid(f, 22, 0.55)} lookY={0.8} look={0.3} brow="worry" mood="sad" tear={(f * 0.045) % 1} lean={7 + s * 3} nod={12} near={[84, -540]} far={[196, -540]} prop={<path d="M16 -60 H120 V66 H16Z M28 -60 V66" fill="#5b2a22" {...ink(5.5)} />} /></g>
    <g transform="translate(330 1790) scale(1.12)"><Person who="jones" wild lid={0} look={0.9} brow="up" mouth={0.5 + s * 0.25} nod={s * 5} lean={s * 2} near={[90 - Math.abs(s) * 60, -610]} far={[150 + Math.abs(s) * 46, -600]} prop={<path d="M20 -70 L104 -60 L92 -8 L108 40 L26 46Z" fill="#dccdab" {...ink(5)} />} /></g>
    {Array.from({ length: 9 }, (_, i) => { const t = (f * 0.03 + random("pt" + i)) % 1; return <path key={i} d="M-24 -28 L20 -32 L26 20 L-18 30Z" fill="#dccdab" {...ink(4.5)} transform={`translate(${250 + random("px" + i) * 420 + Math.sin(f * 0.14 + i) * 36} ${1130 + t * 660}) rotate(${f * 4 * (i % 2 ? 1 : -1) + i * 40}) scale(1 ${0.4 + 0.6 * Math.abs(Math.sin(f * 0.14 + i))})`} />; })}
  </Shot>;
};
/** 13. The doctor. */
export const Doctor: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="ward" from={[0, 0, 1]} to={[20, -30, 1.12]} bz={1.25} bx={-80} blur={3}>
    <g transform="translate(400 2420) scale(1.78)"><Person who="doctor" lid={lid(f, 9, 0.2)} look={f < 13 ? 0.7 : -0.3} lookY={f < 13 ? 0 : 0.7} brow={f < 13 ? "stern" : "worry"} nod={f < 13 ? 0 : ez(f, 13, 18, 0, 7)} near={[126 + Math.sin(f * 1.1) * 5 * (f > 14 ? 1 : 0), -560]} far={[196, -520]} prop={<path d="M50 -30 L100 -112 L112 -104 L66 -20Z" fill="#b9924e" {...ink(5)} />} farProp={<path d="M-60 -120 L96 -120 V96 L-60 96Z M-40 -84 H70 M-40 -54 H70 M-40 -24 H40" fill="#dccdab" {...ink(5.5)} />} /></g>
  </Shot>;
};
/** 14. Six months: the light crosses the wall, the pages fall. */
export const Months: S = () => {
  const f = useCurrentFrame(), n = Math.min(6, 1 + Math.floor(f / 4.6)), p = n < 6 ? (f / 4.6) % 1 : 1;
  const page = (k: number) => <g><path d="M-250 -190 H250 V300 H-250Z" fill="#d9c7a2" {...ink(7)} /><path d="M-250 -190 H-200 V300 H-250Z" fill="#b39f78" opacity=".55" /><text textAnchor="middle" y="205" fontSize="400" fontWeight={700} fontFamily="Georgia, serif" fill="#5f1d1c">{k}</text></g>;
  return <Shot bg="ward" from={[0, 0, 1]} to={[0, 0, 1.12]} bz={1.5} bx={260} by={260} blur={3}>
    <path d={`M${-900 + f * 34} -200 h300 l-500 2400 h-460Z`} fill="#ffe7ad" opacity=".2" />
    <path d="M0 0" /><g transform="translate(540 900)"><path d="M-240 -330 H290 V330 H-240Z" fill="#1f0f08" opacity=".3" />{page(n)}<path d="M-264 -340 H264 V-184 H-264Z" fill="#7d2b26" {...ink(8)} /><text textAnchor="middle" y="-232" fontSize="92" fontWeight={700} fontFamily="Georgia, serif" fill="#e6d3a3" letterSpacing="7">MONTH</text><circle cx="-150" cy="-340" r="13" fill="#b9924e" {...ink(5)} /><circle cx="150" cy="-340" r="13" fill="#b9924e" {...ink(5)} />
      {n > 1 && n < 7 && p < 0.98 ? <g transform={`translate(${p * 160} ${p * p * 1000}) rotate(${p * 24})`}>{page(n - 1)}</g> : null}</g>
  </Shot>;
};
const Bag: React.FC = () => <g transform="rotate(-90) translate(-8 44) scale(.8)"><Case /></g>;
/** 15. Out of the gate, down the road, at sunrise. */
export const Free: S = () => {
  const f = useCurrentFrame(), w = f * 0.3;
  return <Shot bg="road" from={[-60, 40, 1]} to={[60, 60, 1.16]}>
    {[["hill", 640, 1.4], ["jones", 330, 0]].map(([who, x, o]) => <g key={who} transform={`translate(${(x as number) + f * 2.2} ${1690 - Math.abs(Math.sin(w + (o as number))) * 12}) scale(.94)`}><Person who={who as Who} walk={w + (o as number)} lid={lid(f, who === "hill" ? 14 : 24, 0.25)} mood="smile" look={0.4} nod={-3 + breathe(f, o as number)} near={[-70, -376]} nearBend={1} far={[90 + Math.sin(w) * 40, -400]} prop={<Bag />} /></g>)}
  </Shot>;
};
const CROWD: Who[] = ["c1", "c3", "c2", "jawan", "c1", "c2", "c3", "sipahi", "c1", "c2"];
/** Two rows of men walking along the quay from the ship, waving. x0 = where the row begins. */
const Crowd: React.FC<{ f: number; x0: number; s?: number }> = ({ f, x0, s = 1 }) => <g>{CROWD.map((who, i) => { const back = i < 5, w = f * 0.34 + i * 1.7, k = (back ? 0.56 : 0.68) * s; return <g key={i} transform={`translate(${x0 + (i % 5) * 205 * s + (back ? 95 : 0)} ${(back ? 1545 : 1640)}) scale(${k})`}><Person who={who} walk={w} mood="smile" mouth={i % 3 === 0 ? 0.5 : 0} lid={0.15} near={i % 2 ? [-90, -376] : undefined} far={i % 2 ? undefined : [150, -900 + Math.sin(f * 0.5 + i) * 36]} farHand={i % 2 ? "fist" : "open"} prop={i % 2 ? <Bag /> : undefined} /></g>; })}</g>;
/** 16. The quay: everybody else is right behind them. */
export const Others: S = () => {
  const f = useCurrentFrame(), t = ez(f, 7, 13, 0, 1);
  return <Shot bg="sea" from={[0, 50, 1.03]} to={[0, 40, 1.12]}>
    <Crowd f={f} x0={-330 + ez(f, 0, 30, 0, 400, Easing.out(Easing.quad))} />
    <g transform="translate(120 2130) scale(1.24)"><Person who="jones" lid={lid(f, 16, 0.05)} look={0.8} brow={t > 0.5 ? "up" : "calm"} mouth={t * 0.3} nod={t * -3} near={[-90, -376]} prop={<Bag />} /></g>
    <g transform="translate(960 2130) scale(-1.24 1.24)"><Person who="hill" lid={lid(f, 19, 0.05)} look={0.8} brow={t > 0.5 ? "up" : "calm"} mouth={t * 0.25} nod={t * -3} near={[-90, -376]} prop={<Bag />} /></g>
  </Shot>;
};
/** 17. All that, for two weeks. The others walk past; the two look at each other, then sink. */
export const Deadpan: S = () => {
  const f = useCurrentFrame(), g = ez(f, 12, 17, 0, 1), sigh = ez(f, 24, 36, 0, 1);
  return <Shot bg="sea" from={[0, 0, 1]} to={[0, -30, 1.2]} bz={1.25} bx={-40} blur={3}>
    <g style={{ filter: "blur(3px)" }}><g transform="translate(0 -60)"><Crowd f={f + 23} x0={-140 + f * 7.5} s={1.06} /></g></g>
    <g transform={`translate(195 ${2310 + sigh * 34}) scale(1.62)`}><Person who="jones" lid={lid(f, 8, 0.32 + sigh * 0.24)} look={-0.7 + g * 1.6} mood="sad" nod={-3 + g * 3 + sigh * 11} lean={sigh * 3} brow={g > 0.5 ? "worry" : "calm"} mouth={f > 23 && f < 31 ? 0.24 : 0} /></g>
    <g transform={`translate(890 ${2310 + ez(f, 27, 39, 0, 34)}) scale(-1.62 1.62)`}><Person who="hill" lid={lid(f, 13, 0.32 + sigh * 0.24)} look={-0.7 + g * 1.6} mood="sad" nod={-3 + g * 3 + ez(f, 27, 39, 0, 11)} lean={sigh * 3} brow="worry" /></g>
  </Shot>;
};
void INK;

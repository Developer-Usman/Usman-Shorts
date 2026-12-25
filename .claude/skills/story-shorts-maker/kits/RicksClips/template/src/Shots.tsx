import React from "react";
import { AbsoluteFill, Easing, random, useCurrentFrame } from "remotion";
import { AXEMAN, CROWD, Look, OTIS, Person, Pose, RIDER } from "./People";
import { Box, Cabin, CAR, CamT, City, Crate, DAY, Fray, Ghost, GLOOM, go, H, HallFar, HallFloor, Hoist, Layer, LIFT, Light, lin, project, Sign, Store, SUNSET, Tube, useT, V3, W, Warehouse } from "./World";

const blink = (t: number, o = 0) => (t + o) % 2.6 < 0.12;
const shake = (t: number, a: number): V3 => [(random("qx" + Math.floor(t * 24)) - 0.5) * a, (random("qy" + Math.floor(t * 24)) - 0.5) * a, 0];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const fall = Easing.in(Easing.quad);
/** Ten teeth up: heights where the spring ends sit exactly on a tooth. */
const HIGH = 4.23, LOCK = HIGH - 0.36;

type Who = { l: Look; at: V3; size?: number; pose: Pose; ghost?: boolean };
type ShotP = { cam: CamT; light: Light; focus?: V3; far?: React.ReactNode; back: React.ReactNode; people?: Who[]; front?: React.ReactNode; rays?: number; children?: React.ReactNode };
/** Blurred distance, lit 3D stage, drawn people standing in it, then anything that passes in front of them. */
const Shot: React.FC<ShotP> = ({ cam: base, light, focus, far, back, people = [], front, rays = 0, children }) => {
  const f = useCurrentFrame();
  // slow hand-held drift, so no picture ever stands still
  const cam: CamT = { ...base, pos: add(base.pos, [Math.sin(f * 0.13) * 0.09, Math.sin(f * 0.19 + 1) * 0.06, 0]) };
  return (
  <AbsoluteFill style={{ backgroundColor: "#2a2030", filter: "saturate(1.28)" }}>
    {far ? <Layer cam={cam} light={light} blur={7}>{far}</Layer> : null}
    <Layer cam={cam} light={light} focus={focus}>{back}{people.map((p, i) => p.ghost === false ? null : <Ghost key={i} at={p.at} size={p.size} />)}</Layer>
    {rays ? <AbsoluteFill style={{ mixBlendMode: "screen", background: `linear-gradient(112deg, rgba(255,226,150,0) 20%, rgba(255,226,150,${rays}) 32%, rgba(255,226,150,0) 40%, rgba(255,226,150,${rays * 0.8}) 52%, rgba(255,226,150,0) 66%)` }} /> : null}
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      {people.map(({ l, at, size = 2.2, pose }, i) => { const p = project(cam, at); return <g key={i} transform={`translate(${p.x} ${p.y}) scale(${(p.ppu * size) / 985})`}><Person l={l} {...pose} /></g>; })}
    </svg>
    {front ? <Layer cam={cam} light={light} focus={focus}>{front}</Layer> : null}
    {children}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 72% at 50% 46%, rgba(20,8,30,0) 60%, rgba(20,8,30,.5) 100%)" }} />
  </AbsoluteFill>
  );
};
type P = { start: number };
const Hall: React.FC<{ children?: React.ReactNode }> = ({ children }) => <><HallFloor />{children}</>;
/** People watching from the floor, seen from behind. */
const watchers = (t: number, z: number, arms: number, xs: number[]): Who[] => xs.map((x, i) => ({
  l: { ...CROWD[(i * 2 + 1) % 5], back: true }, at: [x, 0, z + (i % 2) * 0.5] as V3, size: 2.2,
  pose: { bob: Math.sin(t * 5 + i) * 8 - Math.abs(Math.sin(t * 9 + i)) * 40 * arms, lean: Math.sin(t * 3 + i * 2) * 2, handL: arms > 0.3 ? [-190, -900 + Math.sin(t * 14 + i) * 40] : undefined, handR: arms > 0.3 ? [190, -900 - Math.sin(t * 14 + i) * 40] : undefined },
}));

/* 1. He points at the only rope */
export const Hook: React.FC<P> = ({ start }) => {
  const t = useT(start);
  const cam: CamT = { pos: [go(t, [[0, -2.4], [2.7, -0.6]], lin), go(t, [[0, 5.4], [2.7, 4.7]], lin), go(t, [[0, 8.4], [2.7, 6.9]], lin)], look: [0, go(t, [[0, 6.3], [1.1, 6.2], [2.1, 6.9]]), 0], fov: 52 };
  const chop = Math.sin(t * 8) * 70;
  return <Shot cam={cam} light={DAY} focus={[0, 5, 0]} rays={0.3} far={<HallFar />} back={<Hall><Hoist y={HIGH} bent={1} /></Hall>}
    people={[{ l: OTIS, at: [0.05, HIGH, 0.55], size: 2.45, pose: { eyes: "smug", lookY: go(t, [[0.8, 0], [1.1, -0.9]]), mouth: "grin", handR: t < 1.05 ? [205 + chop * 0.6, -640] : [150, -1130 + Math.sin(t * 12) * 16], handL: [-150, -420], lean: Math.sin(t * 5) * 2, blink: blink(t, 0.4) } }]} />;
};
/* 2. Crowd screams */
export const Scream: React.FC<P> = ({ start }) => {
  const t = useT(start);
  const cam: CamT = { pos: add([go(t, [[2.7, 0.7], [4.6, -0.5]], lin), 2.6, go(t, [[2.7, 5.4], [4.6, 4.3]], lin)], shake(t, go(t, [[3.4, 0], [3.7, 0.12]]))), look: [0, 1.62, 0], fov: 50 };
  const w = t > 3.35;
  const pose = (i: number): Pose => ({ eyes: "wide", lookY: -0.7, mouth: w ? "scream" : "flat", open: 0.6 + 0.4 * Math.sin(t * 17 + i), bob: w ? -Math.abs(Math.sin(t * 9 + i)) * 46 : 0, lean: Math.sin(t * 10 + i * 2) * (w ? 4 : 1), handL: w ? (i % 2 ? [-105, -700] : [-205, -960 + Math.sin(t * 20 + i) * 30]) : [-120, -420], handR: w ? (i % 2 ? [105, -700] : [205, -960 - Math.sin(t * 20 + i) * 30]) : [120, -420] });
  return <Shot cam={cam} light={DAY} focus={[0, 1, 0]} rays={0.26} far={<HallFar />} back={<Hall />}
    people={[[-2.3, -3, 3], [2.3, -3, 1], [-1.35, -1.9, 2], [0.1, -2.2, 4], [1.45, -1.8, 0], [-0.78, -0.2, 1], [0.82, -0.1, 3]].map(([x, z, k], i) => ({ l: CROWD[k], at: [x, 0.1, z] as V3, size: 2.35, pose: pose(i) }))} />;
};
/* 3. Nobody trusts elevators */
const Old: React.FC<{ y: number; cut?: number; broken?: boolean }> = ({ y, cut = 0, broken }) => (
  <group>
    <group position={[0, y, -1.6]}><Box s={[2.6, 0.18, 1.7]} position={[0, -0.09, 0]} c="#8a5636" />
      {broken ? null : <Tube r={0.05} pts={[[-1.2, 0, 0], [-0.6, 1.1, 0], [0, 2.2, 0], [0.6, 1.1, 0], [1.2, 0, 0]]} />}
      <Crate position={[-0.45, 0.5, 0]} s={1} rotation={[0, 0, broken ? 0.4 : 0]} /><Crate position={[0.6, 0.38, 0.1]} s={0.75} rotation={[0, 0.3, broken ? -0.7 : 0]} /></group>
    {cut ? <><Tube pts={[[0, 7.9, -1.6], [Math.sin(cut * 16) * 0.3, 7.2, -1.6], [Math.sin(cut * 16 + 1) * 0.6, 6.4 + cut * 0.4, -1.6]]} /></> : <Tube pts={[[0, y + 2.2, -1.6], [0, (y + 10) / 2, -1.6], [0, 7.9, -1.6]]} />}
  </group>
);
export const Nobody: React.FC<P> = ({ start }) => {
  const t = useT(start), no = Math.sin(t * 11) * 0.9;
  const cam: CamT = { pos: [go(t, [[4.55, 1.1], [7.7, 0.2]], lin), 2.4, go(t, [[4.55, 9.8], [7.7, 8.8]], lin)], look: [0, 2.75, -1], fov: 50 };
  return <Shot cam={cam} light={GLOOM} focus={[0, 2, 0]} rays={0.2} back={<><Warehouse /><Old y={3.3 + Math.sin(t * 2) * 0.05} /><Sign text={["1854", "NO RIDERS"]} w={2.5} position={[0, 1.75, -0.7]} rotation={[0, 0, Math.sin(t * 2.4) * 0.03]} /></>}
    people={[{ l: CROWD[2], at: [-1.6, 0, 0.7], pose: { eyes: t > 6 ? "closed" : "sad", look: t > 5.9 ? no : 0.8, lookY: t < 5.9 ? -0.6 : 0, mouth: "frown", handR: t > 5.9 ? [60, -480] : [-30, -470], handL: t > 5.9 ? [-60, -460] : [-150, -360], bob: Math.sin(t * 3) * 6 } }, { l: CROWD[1], at: [1.65, 0, 0.8], pose: { eyes: "wide", look: t > 6.3 ? -no : -0.8, mouth: "frown", handL: t > 6.3 ? [-200, -640 + no * 40] : [-110, -430], handR: [120, -430], lean: go(t, [[6.2, 0], [6.6, 4]]) } }]} />;
};
/* 4. Everything falls */
export const Falls: React.FC<P> = ({ start }) => {
  const t = useT(start), hit = 9.3, y = go(t, [[8.45, 4.6], [hit, 0.25]], fall), age = t - hit;
  const cam: CamT = { pos: add([go(t, [[7.7, -1.2], [10.3, 0.2]], lin), go(t, [[8.4, 4.2], [9.3, 2.3]]), 9.6], shake(t, age > 0 ? Math.max(0, 0.5 - age * 0.7) : 0)), look: [0.1, go(t, [[7.7, 4.9], [8.4, 4.7], [9.25, 2.4]]), -1], fov: 50 };
  return <Shot cam={cam} light={GLOOM} focus={[0, 3, 0]} rays={0.2} back={<><Warehouse /><Old y={y} cut={t > 8.4 ? t - 8.4 + 0.01 : 0} broken={age > 0} />
    {age > 0 ? new Array(22).fill(0).map((_, i) => { const a = random("d" + i) * 6.3, v = 1.5 + random("e" + i) * 3; return <Box key={i} s={[0.5 * random("f" + i) + 0.1, 0.06, 0.14]} c="#d29552" position={[Math.cos(a) * v * age * 1.5, Math.max(0.05, 0.4 + (3 + random("g" + i) * 4) * age - 9 * age * age), -1 + Math.abs(Math.sin(a)) * v * age * 1.5]} rotation={[t * 6 * (age < 0.6 ? 1 : 0) + i, i, t * 5 * (age < 0.6 ? 1 : 0)]} />; }) : null}</>}
    people={[{ l: CROWD[0], at: [1.6, age > 0 ? Math.max(0, 2.6 * age - 5 * age * age) : 0, 0.8], pose: { eyes: "wide", look: -0.8, lookY: go(t, [[8.4, -1], [9.3, 0.3]]), mouth: t > 8.4 ? "scream" : "flat", open: 0.8, handL: t > 8.5 ? [-215, -900] : [-120, -400], handR: t > 8.5 ? [215, -900] : [120, -400], lean: go(t, [[8.4, 0], [8.8, 10]]) } }]}>
    {age > 0 ? <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: Math.max(0, 0.85 - age * 0.9)}}><defs><radialGradient id="dust"><stop offset="0" stopColor="#f0dab4" /><stop offset="1" stopColor="#d9b98f" stopOpacity="0" /></radialGradient></defs>{new Array(12).fill(0).map((_, i) => { const p = project(cam, [(i - 5.5) * 0.36 * (1 + age * 1.6), 0.4 + random("p" + i) * age * 1.6, -0.6]); return <circle key={i} cx={p.x} cy={p.y} r={130 + age * 190} fill="url(#dust)" />; })}</svg> : null}
  </Shot>;
};
/* 5. Otis builds one at the fair, then rides it up */
export const Build: React.FC<P> = ({ start }) => {
  const t = useT(start), k = go(t, [[10.35, 0.12], [11.9, 1]], Easing.out(Easing.back(1.05)));
  const y = go(t, [[13.2, 0.4], [15.35, HIGH]], Easing.inOut(Easing.quad));
  const cam: CamT = { pos: [go(t, [[10.3, 2.2], [13.2, -1.6], [15.35, -0.3]], lin), go(t, [[10.3, 2.4], [13.2, 2.2], [15.35, 3]]), go(t, [[10.3, 10], [13.2, 12.2], [15.35, 12.4]])], look: [0, go(t, [[10.3, 2.6], [13.2, 4], [15.35, 5.5]]), 0], fov: 50 };
  const up = t > 13, step = go(t, [[12.4, 0], [13, 1]]);
  return <Shot cam={cam} light={DAY} focus={[0, 4, 0]} rays={0.32} far={<HallFar />} back={<Hall><group scale={[1, k, 1]}><Hoist y={y} bent={1} /></group></Hall>}
    people={[
      { l: OTIS, at: [up ? 0.05 : -0.6 + step * 0.65, up ? y : 0.1 + step * 0.32, 1.35 - step * 0.8], size: 2.35, pose: up ? { eyes: "open", mouth: "grin", look: Math.sin(t * 2) * 0.8, handL: [-200, -820 + Math.sin(t * 12) * 40], handR: [140, -430] } : { eyes: "smug", mouth: "smile", walk: step > 0 && step < 1 ? t * 12 : undefined, handR: [200, -620 + Math.sin(t * 16) * 90], handL: [-140, -520], bob: Math.sin(t * 16) * 6 } },
      ...watchers(t, 5.4, 0, [-3.1, -2, 2.3, 3.2]),
    ]} />;
};
/* 6. The axe */
export const Axe: React.FC<P> = ({ start }) => {
  const t = useT(start), D = 9.58;
  const s = go(t, [[15.35, 0], [16.1, 0.2], [16.95, 1], [17.2, 1.05]]), hit = go(t, [[17.2, 0], [17.42, 1]], fall);
  const cam: CamT = { pos: add([go(t, [[15.35, -1.9], [17.5, -0.9]], lin), go(t, [[15.35, 9.8], [17.5, 10.9]], lin), go(t, [[15.35, 6.2], [17.5, 5.2]], lin)], shake(t, hit >= 1 ? 0.2 : 0)), look: [-0.6, 10.75, -0.4], fov: 48 };
  const hx = 165 - 100 * s + 145 * hit, hy = -470 - 590 * s + 520 * hit;
  return <Shot cam={cam} light={DAY} focus={[0, 10, 0]} rays={0.3} far={<HallFar />} back={<Hoist y={HIGH} bent={1} />}
    people={[{ l: AXEMAN, at: [-1.12, D, -0.7], size: 2.25, pose: { eyes: hit > 0 ? "closed" : "angry", look: 0.8, mouth: "grit", axe: 28 - 70 * s + 128 * hit, handR: [hx, hy], handL: [hx - 26, hy + 74], lean: -9 * s + 22 * hit } }]}
    front={<Tube pts={[[0, 8.6, 0], [0, 10, 0], [0, 12, 0]]} />} />;
};
/* 7. The rope parts */
export const Snap: React.FC<P> = ({ start }) => {
  const t = useT(start), a = Math.max(0, t - 17.72), gap = go(a, [[0, 0], [0.12, 0.35], [1.4, 1.7]], Easing.out(Easing.quad)), wob = Math.exp(-a * 1.5) * Math.sin(a * 26) * 0.4;
  const cam: CamT = { pos: add([go(t, [[17.45, 1.1], [19.2, -0.4]], lin), 10.4, go(t, [[17.45, 3.8], [19.2, 5]], lin)], shake(t, Math.max(0, 0.14 - a * 0.12))), look: [0, 10.4 - a * 0.2, 0], fov: 44 };
  const top = 10.45 + gap * 0.55, low = 10.35 - gap * 0.75;
  return <Shot cam={cam} light={DAY} focus={[0, 10, 0]} rays={0.3} far={<HallFar />} back={<>
    <Hoist y={HIGH} bent={1} rope="none" />
    <Tube r={0.13} pts={[[0, 12.6, 0], [wob * 0.4, (12.6 + top) / 2, 0], [wob, top, 0]]} /><Tube r={0.13} pts={[[0, 7.4, 0], [-wob * 0.5, (7.4 + low) / 2, 0.02], [-wob * 1.2 - gap * 0.12, low, 0.05]]} />
    {a > 0 ? <><group position={[wob, top, 0]} scale={1.7}><Fray at={[0, 0, 0]} /></group><group position={[-wob * 1.2 - gap * 0.12, low, 0.05]} scale={1.7}><Fray at={[0, 0, 0]} up /></group>
      {new Array(26).fill(0).map((_, i) => { const q = random("k" + i) * 6.3, v = 0.5 + random("l" + i) * 1.5; return <Box key={i} s={[0.02, 0.02, 0.16 + random("m" + i) * 0.16]} c="#f0cc88" position={[Math.cos(q) * v * a, 10.4 + Math.sin(q) * v * a - a * a * 0.4, Math.sin(i) * a]} rotation={[i + a * 5, i * 2 + a * 4, 0]} />; })}</> : null}
  </>}
    people={[{ l: AXEMAN, at: [-1.12, 9.58, -0.75], size: 2.25, pose: { eyes: "wide", look: 0.8, mouth: a > 0 ? "scream" : "flat", open: 0.4, axe: 78, handR: [200, -550], handL: [120, -520], lean: 8 } }]} />;
};
/* 8. The drop */
export const Drop: React.FC<P> = ({ start }) => {
  const t = useT(start), d = go(t, [[19.6, 0], [20.65, 1]], fall), y = HIGH - (HIGH - LOCK) * d, bent = go(t, [[19.5, 1], [20.3, 0]]), ring = y + CAR + 0.24 + 0.62 * bent, locked = t > 20.65;
  const cam: CamT = { pos: add([go(t, [[19.2, 0.9], [21.95, -0.5]], lin), 5.6, go(t, [[19.2, 7.2], [21.95, 6.2]], lin)], shake(t, locked ? Math.max(0, 0.3 - (t - 20.65) * 0.4) : 0.03)), look: [0, 5.9, 0], fov: 50 };
  const air = go(t, [[19.6, 0], [20.5, 1], [20.95, 0]]);
  return <Shot cam={cam} light={DAY} focus={[0, 5, 0]} rays={0.28} far={<HallFar />} back={<Hall><Hoist y={y} bent={bent} rope="none" /><Tube pts={[[0, ring, 0], [0.12, ring + 0.3, 0.08], [0.55, ring + 0.42, 0.2], [0.95, ring + 0.1, 0.32], [1.15, ring - 0.75 + air * 0.8, 0.45]]} /></Hall>}
    people={[{ l: OTIS, at: [0.05, y + air * 0.16, 0.55], size: 2.4, pose: { eyes: t < 21.2 ? "wide" : "open", mouth: t < 20.8 ? "scream" : t < 21.3 ? "grit" : "flat", open: 0.7, hatUp: air * 120, handL: [-150 - air * 75, -430 - air * 420], handR: [150 + air * 75, -430 - air * 420], lean: Math.sin(t * 20) * air * 3, look: t > 21.2 ? Math.sin(t * 7) : 0, lookY: go(t, [[20.8, 0], [21.1, 0.7]]) } }]} />;
};
/* 9. Jammed in the teeth */
export const Jam: React.FC<P> = ({ start }) => {
  const t = useT(start), s = LOCK + CAR + 0.1, k = go(t, [[22.1, 0], [22.32, 1]], fall), a = t - 22.32;
  const cam: CamT = { pos: add([go(t, [[21.9, -0.35], [23.4, -0.75]], lin), s + 0.75, go(t, [[21.9, 3.3], [23.4, 2.6]], lin)], shake(t, a > 0 ? Math.max(0, 0.16 - a * 0.35) : 0)), look: [-1.12, s + 0.02, 0], fov: 46 };
  return <Shot cam={cam} light={DAY} focus={[-1, s, 0]} far={<HallFar />} back={<><Hoist y={LOCK + 0.3 * (1 - k)} bent={0.5 * (1 - k)} rope="none" load={false} glow={a > 0 ? Math.max(0, 0.8 - a) : 0} />
    {a > 0 && a < 0.7 ? new Array(24).fill(0).map((_, i) => { const q = random("z" + i) * 3.1 - 0.4, v = 1 + random("v" + i) * 2.4; return <mesh key={i} position={[-1.5 + Math.cos(q) * v * a, s + Math.sin(q) * v * a - 3 * a * a, 0.25 + random("w" + i) * a]}><sphereGeometry args={[0.026 * (1 - a), 8, 6]} /><meshBasicMaterial color="#ffd23f" toneMapped={false} /></mesh>; }) : null}</>} />;
};
/* 10. All safe */
export const Safe: React.FC<P> = ({ start }) => {
  const t = useT(start), tip = go(t, [[23.6, 0], [24.1, 1]]), cheer = go(t, [[24.3, 0], [24.6, 1]]);
  const cam: CamT = { pos: [go(t, [[23.4, 1.4], [26, -0.6]], lin), go(t, [[23.4, 4.9], [26, 3.1]]), go(t, [[23.4, 7], [24.2, 7.2], [26, 12]])], look: [0, go(t, [[23.4, 5.6], [24.2, 5.5], [26, 4.2]]), 0], fov: 50 };
  return <Shot cam={cam} light={DAY} focus={[0, 4, 0]} rays={0.34} far={<HallFar />} back={<Hall><Hoist y={LOCK} bent={0} rope="none" /></Hall>}
    people={[{ l: OTIS, at: [0.05, LOCK, 0.55], size: 2.4, pose: { eyes: t > 24 ? "closed" : "smug", mouth: "grin", hatIn: tip > 0.1 ? "R" : undefined, handR: [130 + tip * 110, -790 - tip * 190 + Math.sin(t * 7) * 18 * tip], handL: [-190, -540], lean: tip * 5 } }, ...watchers(t, 5.6, cheer, [-3, -1.8, 1.75, 3])]} />;
};
/* 11. The rope was bending a spring */
export const Trick: React.FC<P> = ({ start }) => {
  const t = useT(start), bent = go(t, [[27.6, 1], [28.3, 1], [28.7, 0.12], [29.6, 0.12], [30.6, 1]]), s = HIGH + CAR;
  const cam: CamT = { pos: [go(t, [[25.95, 3.6], [29.4, -1.6], [31.9, 0.6]], lin), s + go(t, [[25.95, 1.2], [31.9, 0.2]], lin), go(t, [[25.95, 8], [28.2, 7.2], [31.9, 6.6]])], look: [0, s - 0.6, 0], fov: 46 };
  return <Shot cam={cam} light={DAY} focus={[0, s, 0]} rays={0.16} far={<HallFar />} back={<Hoist y={HIGH} bent={bent} load={false} glow={go(t, [[29.7, 0], [30.6, 0.35]])} deck={false} />}
    people={[{ l: OTIS, at: [0.02, HIGH + 0.2, 0.3], size: 2.3, pose: { eyes: "smug", mouth: "smile", lookY: -0.8, handR: [150, -1010 + Math.sin(t * 9) * 20], blink: blink(t) } }]} />;
};
/* 12. No rope, spring flat, both ends in the teeth */
export const Flat: React.FC<P> = ({ start }) => {
  const t = useT(start), cut = t > 32.05, bent = go(t, [[32.75, 1], [33.45, 0]], Easing.out(Easing.back(1.3))), y = go(t, [[33.45, HIGH], [34.15, LOCK]], fall), s = LOCK + CAR + 0.1, a = Math.max(0, t - 32.05);
  const x = go(t, [[33.9, 0], [34.5, -1.05], [35.3, -1.05], [35.9, 1.05]]), z = go(t, [[31.85, 6.4], [33.8, 6.2], [34.5, 2.7], [35.3, 2.8], [35.6, 3.1], [35.9, 2.7]]);
  const cam: CamT = { pos: add([x * 0.75, s + 0.75, z], shake(t, t > 34.15 ? Math.max(0, 0.2 - (t - 34.15) * 0.4) : 0)), look: [x, s + go(t, [[33.8, 0.35], [34.5, 0.02]]), 0], fov: 46 };
  return <Shot cam={cam} light={DAY} focus={[0, s, 0]} far={<HallFar />} back={<><Hoist y={y} bent={bent} load={false} deck={false} rope={cut ? "none" : "taut"} glow={go(t, [[33.2, 0.1], [34.2, 0.5], [36, 0.25]])} />
    {cut && a < 1.2 ? <><Tube pts={[[0, 12, 0], [Math.sin(a * 14) * 0.2, 11 + a * 2, 0], [Math.sin(a * 14 + 1) * 0.4, 9.2 + a * 5, 0]]} /><Tube pts={[[0, y + CAR + 0.24 + 0.62 * bent, 0], [0.12 + a * 0.3, y + CAR + 1.3 - (1 - bent) * 0.6, 0.1], [0.3 + a * 0.5, y + CAR + 1.4 - a * 0.7 - (1 - bent) * 0.3, 0.2]]} /></> : null}</>} />;
};
/* 13. The shop */
export const Shop: React.FC<P> = ({ start }) => {
  const t = useT(start), y = go(t, [[36.5, 0], [37.5, 0], [40.4, 2.1]]);
  const cam: CamT = { pos: [go(t, [[36.45, -1.6], [40.4, 0.5]], lin), 2.3, go(t, [[36.45, 10.4], [40.4, 9.2]], lin)], look: [0, go(t, [[36.45, 2.9], [40.4, 3.3]]), -2], fov: 52 };
  return <Shot cam={cam} light={DAY} focus={[0, 2, 0]} rays={0.16} back={<Store y={y} />}
    people={[{ l: CROWD[4], at: [-0.72, y + 0.15, -2.1], size: 2.15, pose: { eyes: t > 38 ? "closed" : "wide", mouth: t > 38 ? "smile" : "flat", handL: [-90, -430], handR: [90, -430] } }, { l: CROWD[0], at: [0.72, y + 0.15, -2.1], size: 2.15, pose: { eyes: "open", look: -0.5, mouth: "grin", handL: [-130, -380], blink: blink(t) } },
      { l: OTIS, at: [1.9, 0, 0.4], size: 2.35, pose: { eyes: "smug", look: -0.9, lookY: -0.5, mouth: "smile", handL: [-215, -700 + Math.sin(t * 6) * 20], lean: -3, blink: blink(t, 1) } }, { l: CROWD[3], at: [go(t, [[36.45, -4.2], [38.6, -1.95]], lin), 0, 0.9], size: 2.3, pose: { eyes: "wide", look: 0.9, lookY: -0.5, mouth: "scream", open: 0.05, walk: t < 38.6 ? t * 9 : undefined, handR: t > 38.6 ? [170, -760] : undefined } }]} />;
};
/* 14. Cities grow up */
export const Grow: React.FC<P> = ({ start }) => {
  const t = useT(start), k = go(t, [[40.35, 0], [43.3, 1]], lin), lift = go(t, [[40.4, 0.1], [43.4, 14.5]]);
  const cam: CamT = { pos: [go(t, [[40.35, 2.4], [43.5, -1.8]], lin), go(t, [[40.35, 2.2], [43.5, 8.5]]), go(t, [[40.35, 13], [43.5, 21]])], look: [0, go(t, [[40.35, 2.4], [43.5, 11.5]]), -4], fov: 54 };
  const at: V3 = [0, Math.min(lift, 2.4 + 19 * go(k, [[0.05, 0], [0.8, 1]]) - 2) + 0.12, -1.7];
  return <Shot cam={cam} light={SUNSET} focus={[0, 6, -3]} rays={0.2} back={<City k={k} lift={at[1] - 0.12} />} people={[{ l: OTIS, at, size: 1.4, pose: { eyes: "open", mouth: "grin", handL: [-150, -820 + Math.sin(t * 13) * 50] } }]} />;
};
/* 15. Today */
export const Today: React.FC<P> = ({ start }) => {
  const t = useT(start), see = go(t, [[45.3, 0], [45.7, 1]]), tip = go(t, [[46.3, 0], [46.7, 1]]);
  const cam: CamT = { pos: [go(t, [[43.4, 0.7], [48, -0.2]], lin), 2.1, go(t, [[43.4, 5.6], [45.4, 5.5], [48, 5.25]])], look: [0, 2.05, -1], fov: 50 };
  return <Shot cam={cam} light={LIFT} focus={[0, 1, 0]} back={<Cabin floor={12 + Math.floor(Math.max(0, t - 43.4) / 0.85)} />}
    people={[
      { l: OTIS, at: [-0.98, 1.36, -1.44], size: 1.72, ghost: false, pose: { eyes: tip > 0.5 ? "closed" : "smug", look: 0.6, mouth: "smile", axe: 12, handR: [165, -430], handL: tip > 0.05 ? [-150 - tip * 40, -800 - tip * 130] : [-120, -400], hatIn: tip > 0.05 ? "L" : undefined } },
      { l: RIDER, at: [0.98, 0, -0.2], size: 2.55, pose: { eyes: see > 0.5 ? (t > 46.8 ? "closed" : "wide") : "closed", look: -see, lookY: 0, mouth: t > 46 ? "grin" : "smile", handL: go(t, [[46.6, 0], [46.9, 1]]) > 0.4 ? [-190, -860 + Math.sin(t * 14) * 30] : [-110, -400], handR: [120, -390], bob: Math.sin(t * 5) * 6, lean: see * -3 } },
    ]} />;
};

import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import mouth from "./mouth.json";
import { CREW, DODGE, Look, Person, Pose } from "./People";
import { CamT, Crosses, Flame, Front, go, Ground, H, hill, Layer, lin, project, Ring, Sky, Trees, useT, V3, W } from "./World";

const blink = (t: number, o = 0) => (t + o) % 2.6 < 0.12;
const loud = (t: number) => (mouth as number[])[Math.round(t * 24)] ?? 0;
type Who = { l: Look; at: V3; size?: number; pose: Pose };
type ShotP = { t: number; cam: CamT; back?: React.ReactNode; /** a lit room (Layer from the RicksClips World) used in place of `back` */ under?: React.ReactNode; /** r,g,b of the light behind people */ rim?: string; people?: Who[]; front?: React.ReactNode; day?: boolean; shake?: number; embers?: number; children?: React.ReactNode };
/** 3D hill and fire, drawn people lit from behind, fire in front of them, sparks, dark edges. */
const Shot: React.FC<ShotP> = ({ t, cam: base, back, under, rim = "255,120,34", people = [], front, day, shake = 0, embers = 0, children }) => {
  const f = useCurrentFrame(), j = (k: string) => (random(k + Math.floor(t * 24)) - 0.5) * shake;
  const cam: CamT = { ...base, pos: [base.pos[0] + Math.sin(f * 0.13) * 0.07 + j("x"), base.pos[1] + Math.sin(f * 0.19 + 1) * 0.05 + j("y"), base.pos[2]], roll: (base.roll ?? 0) + Math.sin(f * 0.1) * 0.008 };
  const flick = 0.85 + 0.15 * Math.sin(t * 19) * Math.sin(t * 7);
  const at2 = ({ at, size = 2.2 }: Who) => { const p = project(cam, at); return { p, s: (p.ppu * size) / 985 }; };
  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0610" }}>
      {under ?? <Layer cam={cam}>{back}</Layer>}
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, filter: "brightness(0) blur(7px)", opacity: day ? 0.28 : 0.55 }}>{people.map((w, i) => { const { p, s } = at2(w), flat = (w.pose.lean ?? 0) > 45; return <ellipse key={i} cx={p.x + (flat ? 420 * s : 0)} cy={p.y + (flat ? 60 : 38) * s} rx={(flat ? 520 : 170) * s} ry={(flat ? 70 : 62) * s} />; })}</svg>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, filter: day ? "saturate(.95) brightness(1)" : `brightness(.86) sepia(.16) saturate(1.25) drop-shadow(0 -5px 2px rgba(${rim},${flick})) drop-shadow(0 0 18px rgba(${rim},${0.75 * flick}))` }}>{people.map((w, i) => { const { p, s } = at2(w); return <g key={i} transform={`translate(${p.x} ${p.y}) scale(${s})`}><Person l={w.l} {...w.pose} /></g>; })}</svg>
      {front ? <Layer cam={cam}>{front}</Layer> : null}
      {embers ? <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>{Array.from({ length: embers }, (_, i) => { const u = (t * (0.22 + random("eu" + i) * 0.4) + random("ep" + i)) % 1, x = random("ex" + i) * W + Math.sin(t * 3 + i) * 50 + u * 160, y = H * (1.02 - u * 1.1), r = 3 + random("er" + i) * 7; return <circle key={i} cx={x} cy={y} r={r} fill={day ? "#8d8b96" : i % 3 ? "#ff8a24" : "#ffd36a"} opacity={(day ? 0.5 : 0.95) * Math.sin(u * Math.PI)} />; })}</svg> : null}
      {children}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 88% 74% at 50% 48%, rgba(8,2,16,0) 52%, rgba(8,2,16,${day ? 0.3 : 0.72}) 100%)` }} />
    </AbsoluteFill>
  );
};
type P = { start: number };
const at = (x: number, z: number): V3 => [x, hill(z), z];
const run = (t: number, i: number, panic = true): Pose => { const w = t * 15 + i * 1.7; return { walk: w, bob: -Math.abs(Math.sin(w)) * 34, lean: Math.sin(w) * 3 + (i % 2 ? 4 : -4), eyes: panic ? "wide" : "angry", mouth: panic ? "scream" : "grit", open: 0.5 + 0.3 * Math.sin(t * 13 + i), handL: [-150 + Math.sin(w) * 40, -470 - Math.sin(w) * 90], handR: [150 + Math.sin(w) * 40, -470 + Math.sin(w) * 90], blink: false }; };

/* 1. The wall of fire */
export const Chase: React.FC<P> = ({ start }) => {
  const t = useT(start), z = go(t, [[0, -2.6], [2.5, 1.5]], lin), fz = go(t, [[0, -13], [2.5, -7.5]], lin);
  return <Shot t={t} cam={{ pos: [go(t, [[0, 1.3], [2.5, -0.5]], lin), hill(z) + 2.0, z + 7.3], look: [0, hill(z) + 2.7, z - 2], fov: 52, roll: 0.03 }} shake={0.11} embers={60}
    back={<><Sky t={t} /><Trees /><Ground t={t} fire={fz} /><Front z={fz} h={15} t={t} /></>}
    people={[{ l: CREW[2], at: at(-2.1, z - 2.4), pose: run(t, 3) }, { l: CREW[3], at: at(2.0, z - 2.1), pose: run(t, 4) }, { l: CREW[1], at: at(-1.35, z - 0.6), pose: run(t, 1) }, { l: CREW[0], at: at(1.4, z - 0.3), pose: run(t, 2) }, { l: DODGE, at: at(0.02, z + 0.7), size: 2.35, pose: { ...run(t, 0, false), look: Math.sin(t * 5) * 0.8 } }]} />;
};
/* 2. The boss stops and lights a match */
export const Match: React.FC<P> = ({ start }) => {
  const t = useT(start), strike = 4.42, m = t < strike ? 0 : go(t, [[strike, 1.9], [strike + 0.25, 1]]), up = go(t, [[3.3, 0], [3.8, 1]]);
  const close = go(t, [[2.4, 0], [3.1, 0.12], [4.2, 1]]), s = go(t, [[2.4, 1], [2.95, 0]]);
  return <Shot t={t} shake={0.05} embers={46} cam={{ pos: [close * 0.32, 2.1 + close * 0.02, 6.6 - close * 3.05], look: [close * 0.2, 1.75 + close * 0.02, 0], fov: 46 }}
    back={<><Sky t={t} /><Trees /><Ground t={t} fire={-8} /><Front z={-7.5} h={16} t={t} /></>}
    people={[...[1, 0].map((i): Who => ({ l: CREW[i], at: at((i ? -1 : 1) * go(t, [[2.4, 1.1], [3.5, 2.8]], lin), go(t, [[2.4, -0.8], [3.5, 4.4]], lin)), pose: run(t, i + 1) })),
      { l: DODGE, at: at(0, 0), size: 2.35, pose: { eyes: t < 2.9 ? "wide" : "smug", mouth: "flat", lean: s * -9 + Math.sin(t * 3), walk: t < 2.95 ? t * 15 : undefined, look: t > 3.7 ? 0.8 : 0, lookY: t > 3.7 ? 0.2 : 0, match: t > 3.35 ? m : undefined, handR: [160 + up * 40 + (t > strike - 0.16 && t < strike ? (t - strike + 0.16) * 380 : 0), -380 - up * 235], handL: [-150 + up * 60, -380 - up * 20], blink: blink(t) } }]}>
    {t >= strike ? <AbsoluteFill style={{ background: "radial-gradient(circle at 66% 47%, rgba(255,200,90,.75), rgba(255,140,30,0) 45%)", opacity: go(t, [[strike, 1], [strike + 0.45, 0.28]]) }} /> : null}
  </Shot>;
};
/* 3. "Are you crazy?!" */
export const Crazy: React.FC<P> = ({ start }) => {
  const t = useT(start), v = loud(t);
  return <Shot t={t} shake={0.09} embers={50} cam={{ pos: [0.3, 2.2, go(t, [[5.05, 4.9], [6.6, 3.7]], lin)], look: [0.05, 1.72, 0], fov: 46, roll: -0.05 }}
    back={<><Sky t={t} /><Ground t={t} fire={-6} /><Front z={-5.6} h={15} t={t} /></>}
    people={[{ l: CREW[2], at: at(-1.05, -1.6), pose: { eyes: "wide", mouth: "frown", look: 0.8, handL: [-130, -690], handR: [130, -690], lean: Math.sin(t * 20) * 2 } }, { l: CREW[0], at: at(0.12, 0), size: 2.2, pose: { eyes: "angry", look: 0.6, mouth: v > 0.12 ? "scream" : "grit", open: v, lean: 5 + v * 5, handL: [-190, -640 - v * 170 + Math.sin(t * 22) * 20], handR: [200, -640 - v * 170 - Math.sin(t * 22) * 20], bob: -v * 20 } }]} />;
};
/* 4. He burns the grass and lies down in it */
const C: [number, number] = [0.35, -0.4];
export const Burn: React.FC<P> = ({ start }) => {
  const t = useT(start), d = 6.55, r = go(t, [[d, 0], [7.6, 1.8], [9.1, 4.1]], lin), lie = go(t, [[7.75, 0], [8.25, 1]]), drop = go(t, [[6.15, 0], [d, 1]]);
  const x = go(t, [[7.0, -0.85], [7.7, -1.2]]), walking = t > 7.05 && t < 7.7;
  return <Shot t={t} shake={0.03} embers={50} cam={{ pos: [go(t, [[6.1, 1.6], [9.1, -0.6]], lin), go(t, [[6.1, 2.3], [9.1, 3.4]], lin), go(t, [[6.1, 6.3], [9.1, 6.8]], lin)], look: [0, go(t, [[6.6, 1.2], [8.6, 0.95]]), -0.3], fov: 48 }}
    back={<><Sky t={t} /><Trees /><Ground t={t} burn={r} c={C} fire={-9} /><Front z={go(t, [[6.1, -11], [9.1, -8]], lin)} h={15} t={t} />{t > d ? <Ring c={C} r={r} h={go(t, [[d, 0.35], [7.4, 1.5]])} t={t} from={0} to={0.5} /> : null}</>}
    front={t > d && t < 8.4 ? <Ring c={C} r={r} h={go(t, [[d, 0.35], [7.4, 1.1]])} t={t} power={go(t, [[7.8, 1], [8.4, 0.1]])} from={0.5} to={1} /> : null}
    people={[{ l: DODGE, at: at(x, 0.35), size: 2.3, pose: { eyes: lie > 0.5 ? "closed" : "angry", mouth: lie > 0.5 ? "grit" : "flat", look: 0.8, lookY: 0.6, lean: go(t, [[6.6, 14], [7, 4]]) + lie * 82, bob: lie * -70, walk: walking ? t * 9 : undefined, match: t < d ? 1 : undefined, handR: lie > 0.4 ? [70, -900] : [190 + drop * 30, -560 + drop * 250], handL: lie > 0.4 ? [-90, -880] : [-140, -420] } }]}>
  </Shot>;
};
/* 5. The men run past, the fire goes over him */
const LYING: Pose = { eyes: "closed", mouth: "grit", lean: 86, bob: -70, handR: [70, -900], handL: [-90, -880] };
export const Over: React.FC<P & { cue: number }> = ({ start, cue }) => {
  const t = useT(start), s = start / 24, z = go(t, [[s, -11], [cue, -8], [cue + 0.75, -5.2], [cue + 1.6, -4.8]]), roar = go(t, [[cue, 0], [cue + 0.7, 1]]);
  return <Shot t={t} shake={0.03 + roar * 0.12} embers={70} cam={{ pos: [0, go(t, [[s, 1.7], [cue + 1.7, 1.35]], lin), go(t, [[s, 7.0], [cue + 1.7, 5.9]], lin)], look: [0, go(t, [[s, 1.35], [cue + 0.6, 1.0]]), -0.5], fov: 48 }}
    back={<><Sky t={t} /><Ground t={t} burn={6.4} c={[0.35, 0.8]} fire={z} /><Front z={z} h={12 + roar * 3} t={t * 1.25} /></>}
    front={roar > 0.05 ? <>{[-1, 1].map((k) => <Flame key={k} at={[k * go(t, [[cue, 4.6], [cue + 0.9, 2.6]]), hill(1.6) - 0.3, 1.6]} w={2.6} h={5.2} t={t * 1.4 + k} seed={k + 60} />)}
      {[-1.7, -0.6, 0.5, 1.6].map((x, i) => <Arch key={x} x={x} y={go(t, [[cue, 7.5], [cue + 0.7, 4.35 + (i % 2) * 0.4]])} t={t * 1.4} seed={i + 70} />)}</> : null}
    people={[
      ...[0, 1, 2, 3].map((i): Who => ({ l: CREW[i], at: at(go(t, [[s - 0.35 + i * 0.26, -3.4], [s + 0.85 + i * 0.26, 3.6]], lin), -1.5 - (i % 2) * 0.7), size: 2.3, pose: { ...run(t, i), lean: 13 + Math.sin(t * 15) * 3, look: i % 2 ? 1 : 0.4, lookY: i % 2 ? 0 : 0.7 } })).filter((p) => p.at[0] < 3.5),
      { l: DODGE, at: at(-1.25, 0.35), size: 2.2, pose: { ...LYING, lean: 86 + Math.sin(t * 24) * roar } }]} />;
};
/** Flames streaming over the camera from above. */
const Arch: React.FC<{ x: number; y: number; t: number; seed: number }> = ({ x, y, t, seed }) => <group position={[x, y, 0.8]} rotation={[0, 0, Math.PI]}><Flame at={[0, 0, 0]} w={2.9} h={4.4} t={t} seed={seed} power={1.15} /></group>;
/* 6. A black island in a sea of fire */
export const Island: React.FC<P> = ({ start }) => {
  const t = useT(start), s = start / 24, r = 4.3;
  return <Shot t={t} shake={0.03} embers={70} cam={{ pos: [go(t, [[s, -1.2], [s + 2, 1]], lin), go(t, [[s, 7.4], [s + 2, 9.6]], lin), go(t, [[s, 8.6], [s + 2, 11]], lin)], look: [0, 0.2, -0.7], fov: 50, roll: go(t, [[s, -0.05], [s + 2, 0.05]], lin) }}
    back={<><Sky t={t} /><Ground t={t} burn={r + 0.2} c={C} fire={-3} /><Front z={-9} h={11} t={t} /><Ring c={C} r={r + 1.7} h={3.2} t={t} from={0} to={0.5} /><Ring c={C} r={r + 0.4} h={2.3} t={t} from={-0.03} to={0.53} /></>}
    front={<><Ring c={C} r={r + 0.4} h={1.5} t={t} from={0.53} to={0.97} /><Ring c={C} r={r + 1.9} h={2.1} t={t} from={0.53} to={0.97} /></>}
    people={[{ l: DODGE, at: at(-1.0, 0.4), size: 2.6, pose: LYING }]} />;
};
/* 7. The morning after */
export const After: React.FC<P> = ({ start }) => {
  const t = useT(start), s = start / 24;
  return <Shot t={t} day embers={26} cam={{ pos: [go(t, [[s, -0.9], [s + 2.6, 0.6]], lin), 2.5, go(t, [[s, 7.6], [s + 2.6, 6.2]], lin)], look: [0, 0.55, -2.5], fov: 50 }}
    back={<><Sky t={t} day={1} /><Trees day={1} burnt /><Ground t={t} burn={300} day={1} /><Crosses /></>} />;
};
/* 8. Wag Dodge */
export const Walk: React.FC<P & { cue: number }> = ({ start, cue }) => {
  const t = useT(start), s = start / 24, z = go(t, [[s, -4.2], [cue, 0]], lin), stop = t > cue, up = go(t, [[cue, 0], [cue + 0.5, 1]]), k = go(t, [[cue, 0], [cue + 1.6, 1]]);
  return <Shot t={t} day embers={26} cam={{ pos: [k * 0.25, 2.1, 6.2 - k * 2.4], look: [k * 0.14, 1.6 + k * 0.1, 0], fov: 46 }}
    back={<><Sky t={t} day={1} /><Trees day={1} burnt /><Ground t={t} burn={300} day={1} /></>}
    people={[{ l: DODGE, at: at(0, z), size: 2.35, pose: { soot: true, eyes: "sad", mouth: "flat", walk: stop ? undefined : t * 6.5, bob: stop ? 0 : -Math.abs(Math.sin(t * 6.5)) * 12, lean: Math.sin(t * 3) * 1.5, look: up * 0.7, lookY: 0.3 + up * 0.4, match: up > 0.05 ? 0 : undefined, handR: [150 - up * 6, -360 - up * 250], handL: [-140, -350], blink: blink(t, 0.9) } }]} />;
};

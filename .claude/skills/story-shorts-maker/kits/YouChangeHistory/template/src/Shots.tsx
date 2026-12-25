import React from "react";
import { AbsoluteFill, Easing, random } from "remotion";
import mouth from "./mouth.json";
import { Gus, Mira, Pose } from "./People";
import { Arrow, Big, Bubble } from "./Overlay";
import { CamT, go, H, Hole, Layer, project, RoundLid, Ruler, Shadow, Sky, Splash, SquareLid, Street, Truck, useT, V3, W } from "./World";

const X = 1.55;
const BOTH: Hole[] = [{ x: -X, kind: "square" }, { x: X, kind: "round" }];
const SQ: Hole[] = [{ x: 0, kind: "square" }], RD: Hole[] = [{ x: 0, kind: "round" }];
const UP = Math.PI / 2;
const lin = (x: number) => x, fall = Easing.in(Easing.quad);
const talk = (t: number) => (mouth as number[])[Math.floor(t * 24)] ?? 0;
const blink = (t: number, o = 0) => (t + o) % 2.7 < 0.12;
const quake = (t: number, a: number): V3 => [(random("qx" + Math.floor(t * 24)) - 0.5) * a, (random("qy" + Math.floor(t * 24)) - 0.5) * a, 0];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

type Person = { who: "gus" | "mira"; at: V3; size?: number; pose: Pose };
/** 3D street behind, drawn people standing in it, then anything that passes in front of them. */
const Shot: React.FC<{ t: number; cam: CamT; back?: React.ReactNode; front?: React.ReactNode; people?: Person[]; holes?: Hole[]; children?: React.ReactNode }> = ({ t, cam, back, front, people = [], holes, children }) => (
  <AbsoluteFill>
    <Sky t={t} />
    <Layer cam={cam}><Street holes={holes} />{back}</Layer>
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      {people.map(({ who, at, size = 2.6, pose }) => {
        const p = project(cam, at), s = (p.ppu * size) / 985, C = who === "gus" ? Gus : Mira;
        return <g key={who} transform={`translate(${p.x} ${p.y}) scale(${s})`}><C {...pose} /></g>;
      })}
    </svg>
    {front ? <Layer cam={cam}>{front}</Layer> : null}
    {children}
  </AbsoluteFill>
);
type P = { start: number };

/* 1. A lid balancing on its corner over its own hole */
export const Hook: React.FC<P> = ({ start }) => {
  const t = useT(start), w = Math.sin(t * 7) * (0.1 + t * 0.05);
  const cam: CamT = { pos: [go(t, [[0, -2.6], [3.9, 1.5]], lin), go(t, [[0, 4.6], [3.9, 3.5]], lin), go(t, [[0, 7.6], [3.9, 6]], lin)], look: [0, 0.85, 0], fov: 46 };
  return (
    <Shot t={t} cam={cam} holes={SQ} back={<><SquareLid position={[w * 0.4, 1.12 + go(t, [[0, 1.7], [0.45, 0], [0.62, 0.16], [0.8, 0]]) + Math.abs(w) * 0.25, 0]} yaw={Math.PI / 4 + w} tilt={UP + Math.sin(t * 5.2) * 0.09} /></>}>
      <Big t={t} at={0.15} white="ABOUT TO" yellow="FALL IN" />
      <Arrow t={t} at={1.7} x={640} y={1105} />
    </Shot>
  );
};

/* 2. Two builders, two lids */
export const Builders: React.FC<P> = ({ start }) => {
  const t = useT(start);
  const x = go(t, [[5.75, 0], [6.25, -X], [7.3, -X], [7.75, X]]), z = go(t, [[3.8, 14.5], [5.7, 13], [6.25, 8.4], [8.6, 7.9]]);
  const cam: CamT = { pos: [x * 0.9 + go(t, [[3.8, -0.7], [5.8, 0.2]], lin), go(t, [[3.8, 4.6], [6.2, 3.6]]), z], look: [x, go(t, [[5.7, 1.1], [6.25, 1]]), -0.6], fov: 44 };
  const drop = (land: number) => go(t, [[land - 0.34, 2.05], [land, 0.14], [land + 0.08, 0.3], [land + 0.17, 0.14]], fall);
  const hands = (land: number): Pose => { const d = t > land - 0.3; return { handL: d ? [-215, -470] : [-125, -690], handR: d ? [215, -470] : [125, -690] }; };
  return (
    <Shot t={t} cam={cam} holes={BOTH}
      people={[
        { who: "gus", at: [-X, 0, -1.75], pose: { ...hands(6.95), look: t < 6 ? 0.5 : 0, eyes: t > 7 ? "smug" : "open", mouth: "smile", blink: blink(t), bob: Math.sin(t * 6) * 5 } },
        { who: "mira", at: [X, 0, -1.75], pose: { ...hands(8.1), look: t < 6 ? -0.5 : 0, mouth: "smile", eyes: t > 8.2 ? "closed" : "open", blink: blink(t, 1), bob: Math.sin(t * 6 + 2) * 5 } },
      ]}
      front={<><SquareLid position={[-X, drop(6.95) + (t < 6.6 ? Math.sin(t * 6) * 0.03 : 0), t < 6.6 ? -1.35 : go(t, [[6.6, -1.35], [6.95, 0]])]} /><RoundLid position={[X, drop(8.1) + (t < 7.7 ? Math.sin(t * 6 + 2) * 0.03 : 0), go(t, [[7.76, -1.35], [8.1, 0]])]} /></>}>
      <Big t={t} at={6.88} end={7.42} white="SQUARE" />
      <Big t={t} at={7.98} yellow="ROUND" />
    </Shot>
  );
};

/* 3. Gus laughs at the round lid */
export const Laugh: React.FC<P> = ({ start }) => {
  const t = useT(start), m = talk(t);
  const cam: CamT = { pos: [go(t, [[8.6, -0.7], [11.2, 0.35]], lin), 1.95, go(t, [[8.6, 7.1], [11.2, 6]], lin)], look: [0, 1.78, -1.8], fov: 44 };
  return (
    <Shot t={t} cam={cam} holes={BOTH} front={<><SquareLid position={[-X, 0.14, 0]} /><RoundLid position={[X, 0.14, 0]} /></>}
      people={[
        { who: "mira", at: [1.02, 0, -2], pose: { eyes: t > 9.6 ? "smug" : "open", look: -0.9, mouth: "flat", handL: [-50, -440], handR: [55, -420], blink: blink(t, 0.4), lean: go(t, [[9.5, 0], [10, 2.5]]) } },
        { who: "gus", at: [-0.98, 0, -1.95], pose: { eyes: t > 9.45 ? "closed" : "wide", talk: m, mouth: "smile", look: 0.8, lean: Math.sin(t * 16) * 3 * m + go(t, [[9.4, 3], [9.7, -5]]), bob: -Math.abs(Math.sin(t * 13)) * 26 * m, handL: [-40, -400], handR: [go(t, [[8.7, 150], [9, 265]]), go(t, [[8.7, -350], [9, -545]]) + Math.sin(t * 15) * 12] } },
      ]}>
      <Bubble t={t} at={8.68} small="Round? Nice" big="FRISBEE!" tailX={400} top={215} />
    </Shot>
  );
};

/* 4. The truck */
export const TruckShot: React.FC<P> = ({ start }) => {
  const t = useT(start), x = go(t, [[11.2, -13], [13.4, 14.5]], lin);
  const hit = (lid: number, wx: number) => Math.max(0, 1 - Math.abs(x + wx - lid) / 0.75);
  const near = Math.max(0, 1 - Math.abs(x) / 9), b = (lid: number) => 0.14 + 0.32 * Math.max(...[-2.7, -1.3, 2.1].map((w) => Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (x + w - lid) / 2.2))))));
  const cam: CamT = { pos: add([go(t, [[11.2, 2.6], [13.4, -1.2]], lin), 1.75, 9.8], quake(t, near * 0.28)), look: add([0, 1.7, -1], quake(t + 9, near * 0.2)), fov: 48 };
  const scared: Pose = { eyes: "wide", mouth: "scream", handL: [-215, -760], handR: [215, -760] };
  return (
    <Shot t={t} cam={cam} holes={BOTH}
      people={[{ who: "gus", at: [-1.35, 0.2, -3.6], pose: { ...(t > 11.55 ? scared : { look: -1 }), lean: near * 7 } }, { who: "mira", at: [1.35, 0.2, -3.6], pose: { ...(t > 11.65 ? scared : { look: -1 }), lean: near * 7 } }]}
      front={<><SquareLid position={[-X, b(-X), 0]} tilt={0.13 * (b(-X) - 0.14) * Math.sin(t * 40)} /><RoundLid position={[X, b(X), 0]} tilt={0.13 * (b(X) - 0.14) * Math.sin(t * 40)} /><Truck x={x} bump={0.11 * Math.max(hit(-X, 2.1), hit(X, 2.1), hit(-X, -1.3), hit(X, -2.7))} /></>}>
      <Big t={t} at={12.12} yellow="BUMP!" size={210} top={240} />
    </Shot>
  );
};

/* 5. Hop, turn, gone */
export const Gone: React.FC<P> = ({ start }) => {
  const t = useT(start);
  const cam: CamT = { pos: [go(t, [[13.4, -3.6], [15.9, -0.5]], lin), go(t, [[13.4, 3.6], [15.2, 4.4], [16, 5.2]]), go(t, [[13.4, 7.6], [15.7, 6.2], [16.1, 5]])], look: [go(t, [[13.4, -0.8], [15, -1.4]]), go(t, [[13.4, 0.6], [15, 0.9], [15.9, 0.9], [16.2, 0]]), 0], fov: 46 };
  const y = t < 15.84 ? go(t, [[13.4, 0.14], [13.75, 0.14], [14.25, 2.1], [15.2, 1.25], [15.84, 1.16]]) : go(t, [[15.84, 1.16], [16.25, -5]], fall);
  const r = 0.14 + Math.abs(Math.sin((t - 13.4) * 11)) * Math.max(0, 0.5 - (t - 13.4) * 0.42);
  return (
    <Shot t={t} cam={cam} holes={BOTH} back={<>
      <SquareLid position={[-X, y, 0]} tilt={go(t, [[13.75, 0], [14.7, UP]]) + (t > 14.7 && t < 15.84 ? Math.sin(t * 14) * 0.05 : 0)} yaw={go(t, [[14.35, 0], [15.1, Math.PI / 4]])} />
      <RoundLid position={[X, r, 0]} tilt={Math.sin(t * 22) * Math.max(0, 0.17 - (t - 13.4) * 0.14)} />
      <Splash x={-X} p={(t - 16.12) / 0.62} />
    </>}>
      <Big t={t} at={14.42} end={15.2} white="TURNS..." />
      <Big t={t} at={15.88} yellow="GONE" size={230} top={230} />
    </Shot>
  );
};

/* 6. Gus finds out */
export const MyLid: React.FC<P> = ({ start }) => {
  const t = useT(start), m = talk(t);
  const cam: CamT = { pos: add([-X, 2.4, go(t, [[16.6, 6.6], [16.95, 4.8], [18, 4.3]])], quake(t, 0.05 + m * 0.1)), look: [-X, go(t, [[16.6, 1.2], [17, 1.55]]), -1.7], fov: 48 };
  return (
    <Shot t={t} cam={cam} holes={BOTH} back={<RoundLid position={[X, 0.14, 0]} />}
      people={[{ who: "gus", at: [-X, 0, -1.6], pose: { eyes: "wide", mouth: "scream", talk: Math.max(m, 0.15), handL: [-185, -850], handR: [185, -850], bob: -go(t, [[16.6, 0], [16.72, 70], [16.9, 0]]), lean: Math.sin(t * 28) * 2.5 } }]}>
      <Bubble t={t} at={16.75} small="Noooo!" big="MY LID!" tailX={540} top={130} />
    </Shot>
  );
};

/* 7. Why a square falls */
export const SquareWhy: React.FC<P> = ({ start }) => {
  const t = useT(start), d = go(t, [[21.2, 0], [21.9, 1]]);
  const cam: CamT = { pos: [go(t, [[17.9, -0.7], [21.2, 0.5], [23.9, 2.4]], lin), 7.4 - 3.4 * d, 1.9 + 5.2 * d], look: [0, 0.75 * d, -0.2 + 0.2 * d], fov: 40 };
  const y = go(t, [[20.95, 5.5], [21.45, 1.18], [22.5, 1.12]]) + (t > 22.5 ? go(t, [[22.5, 0], [23.55, -5.6]], fall) : 0);
  return (
    <Shot t={t} cam={cam} holes={SQ} back={<>
      {t < 21.5 ? <><Ruler len={go(t, [[18.7, 0], [19.1, 1.8]])} color="#ffffff" dark="#b9b3d0" position={[0, 0.14, 0.72]} />
      <Ruler len={go(t, [[19.95, 0], [20.6, 2.5]])} color="#ffd83d" dark="#d0902c" position={[0, 0.2, 0]} rotation={[0, Math.PI / 4, 0]} /></> : null}
      {t > 20.95 ? <SquareLid position={[0, y, 0]} tilt={UP} yaw={go(t, [[21.5, 0], [22.15, Math.PI / 4]])} /> : null}
      <Splash x={0} p={(t - 23.3) / 0.6} />
    </>}>
      <Big t={t} at={18.72} end={19.9} white="SIDE" size={150} />
      <Big t={t} at={19.95} end={21.3} white="CORNER" yellow="= LONGER" size={150} />
      <Big t={t} at={21.45} end={22.5} white="TWIST" size={170} />
      <Big t={t} at={22.6} yellow="PLOP!" size={210} />
    </Shot>
  );
};

/* 8. Why a circle cannot */
export const CircleWhy: React.FC<P> = ({ start }) => {
  const t = useT(start), turn = go(t, [[24.7, 0], [27.1, Math.PI * 1.25]], lin);
  const cam: CamT = { pos: [go(t, [[23.9, -1.3], [27.2, 0.6], [28.9, 2.6]], lin), go(t, [[23.9, 1.9], [27.1, 2.2], [27.7, 3.8]]), go(t, [[23.9, 6.2], [27.1, 5.6], [27.7, 6.6]])], look: [0, go(t, [[23.9, 1.7], [27.1, 1.6], [27.7, 0.5]]), 0], fov: 42 };
  // On edge, a disc of radius 1 jams in a 1.8 wide hole with its centre 0.44 above the rim.
  const y = go(t, [[23.9, 3.4], [24.35, 1.6], [27.2, 1.6]]) + (t > 27.2 ? go(t, [[27.2, 0], [27.6, 0.5 - 1.6], [27.72, 0.72 - 1.6], [27.86, 0.5 - 1.6]], fall) : 0);
  const tip = go(t, [[28.15, 0], [28.55, 1]], fall);
  return (
    <Shot t={t} cam={cam} holes={RD} back={<>
      <RoundLid position={[0, y * (1 - tip) + 0.14 * tip, 0]} tilt={UP * (1 - tip)} spin={turn} yaw={go(t, [[27.1, 0], [27.5, 0.7]])} />
      {t > 24.6 && t < 27.2 ? <Ruler len={go(t, [[24.6, 0], [24.95, 2]])} color="#ffd83d" dark="#d0902c" position={[0, y, 0.2]} rotation={[0, 0, turn]} /> : null}
    </>}>
      <Big t={t} at={25.05} end={27.2} white="ANY WAY" yellow="= SAME" size={150} top={170} />
      <Big t={t} at={27.6} yellow="NOPE!" size={210} />
    </Shot>
  );
};

/* 9. Carrying against rolling */
export const Carry: React.FC<P> = ({ start }) => {
  const t = useT(start), gx = go(t, [[28.9, -0.5], [32.8, 0.35]], lin), mx = go(t, [[30.9, -5], [32.9, 2.1]], lin);
  const cam: CamT = { pos: [go(t, [[28.9, 1], [32.8, -0.2]], lin), 2.3, go(t, [[28.9, 7.6], [30.8, 7.2], [31.6, 9.3]])], look: [go(t, [[28.9, -0.4], [32.8, 0.3]], lin), 1.75, -0.8], fov: 44 };
  const w = Math.sin(t * 9);
  return (
    <Shot t={t} cam={cam}
      people={[
        { who: "gus", at: [gx, 0, -1.6], pose: { eyes: t > 31.7 ? "sad" : "closed", look: t > 31.7 ? 1 : 0, mouth: t > 31.7 ? "frown" : "grit", walk: t * 4.6, lean: w * 2.4, bob: Math.abs(w) * 12, handL: [-205, -1010], handR: [205, -1010] } },
        { who: "mira", at: [mx - 1.35, 0, 0.1], pose: { eyes: "closed", mouth: "smile", walk: t * 11, lean: 5, handL: [110, -430], handR: [215, -470], bob: Math.sin(t * 22) * 5 } },
      ]}
      front={<><SquareLid position={[gx + 0.02 - w * 0.09, 2.76 - Math.abs(w) * 0.03, -1.6]} tilt={0.12} yaw={0.12} /><group rotation={[0, 0, 0]}><Shadow at={[mx, 0.02, 0.35]} r={0.6} /><group position={[mx, 1.02, 0.35]} rotation={[UP, 0, 0]}><RoundLid spin={-mx} /></group></group></>}>
      <Big t={t} at={29.5} end={31.35} white="200 LB" size={190} top={210} />
      <Big t={t} at={31.6} yellow="JUST ROLL IT" size={140} top={230} />
    </Shot>
  );
};

/* 10. Payback */
export const Payback: React.FC<P> = ({ start }) => {
  const t = useT(start), m = talk(t);
  const cam: CamT = { pos: [go(t, [[32.8, 0.7], [35, -0.3]], lin), 2.1, go(t, [[32.8, 7.3], [35, 6.2]], lin)], look: [0.05, 1.72, -1.5], fov: 44 };
  return (
    <Shot t={t} cam={cam} holes={[{ x: -0.95, kind: "square" }]}
      people={[
        { who: "gus", at: [-1.05, 0, -1.7], pose: { eyes: "sad", mouth: "frown", look: t > 33.9 ? 1 : 0, handL: [-135, -330], handR: [135, -330], bob: go(t, [[32.8, 0], [34.6, 14]]), blink: blink(t, 0.6) } },
        { who: "mira", at: [0.98, 0, -1.7], pose: { eyes: t > 34.35 ? "closed" : "smug", talk: m, mouth: "smile", look: -0.8, lean: go(t, [[32.8, 0], [33.2, -4]]), handL: [-110, -500 + Math.sin(t * 9) * 8], handR: [110, -500 - Math.sin(t * 9) * 8] } },
      ]}
      front={<group position={[0.98, 0.66, -1.2]} rotation={[UP, 0, 0]} scale={0.62}><RoundLid spin={t * 1.4} /></group>}>
      <Bubble t={t} at={33.05} small="Need a" big="FRISBEE?" tailX={700} top={215} />
    </Shot>
  );
};

import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useThree } from "@react-three/fiber";
import { Nasruddin, Neighbor, Pot, type V3 } from "./Characters";
import { World } from "./World";
import mouth from "./mouth.json";

const ease = Easing.inOut(Easing.cubic);
const go = (f: number, a: number, b: number, from: number, to: number, e: (n: number) => number = ease) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const out = Easing.out(Easing.back(2));
/** Loudness of the recorded voice at an absolute frame drives the mouth. */
const talk = (abs: number) => mouth[Math.max(0, Math.min(mouth.length - 1, abs))];
const blink = (f: number, at: number[]) => Math.max(0, ...at.map((a) => 1 - Math.abs(f - a) / 2.5));

const Cam: React.FC<{ at: V3; to: V3; fov: number; roll?: number }> = ({ at, to, fov, roll = 0 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame();
  // slow hand-held drift
  camera.position.set(at[0] + Math.sin(f * 0.075) * 0.07, at[1] + Math.sin(f * 0.11 + 1) * 0.04, at[2]);
  camera.fov = fov;
  camera.aspect = width / height;
  camera.near = 0.1;
  camera.far = 80;
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(...to);
  camera.updateProjectionMatrix();
  return null;
};

const Set3D: React.FC<{ children: React.ReactNode; dusk?: boolean; cluck?: number; chickens?: boolean; offset?: number }> = ({ children, dusk, cluck, chickens, offset = 0 }) => {
  const { width, height } = useVideoConfig();
  const f = useCurrentFrame() + offset;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={width} height={height} shadows={{ type: THREE.PCFShadowMap }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.92 }}>
        <World f={f} dusk={dusk} cluck={cluck} chickens={chickens} />
        {children}
      </ThreeCanvas>
      {/* warm light shaft from above and a soft dark edge */}
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `linear-gradient(${104}deg, rgba(255,205,120,0) 22%, rgba(255,205,120,${dusk ? 0.24 : 0.17}) 40%, rgba(255,214,140,${dusk ? 0.2 : 0.13}) 52%, rgba(255,205,120,0) 72%)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 68% at 50% 47%, rgba(40,16,4,0) 58%, rgba(40,16,4,.5) 100%)" }} />
    </AbsoluteFill>
  );
};

/** 1. Hook: the neighbor cuddles a tiny pot. */
export const HookShot: React.FC = () => {
  const f = useCurrentFrame();
  const rock = Math.sin(f * 0.2) * 0.13;
  const k = go(f, 0, 72, 0, 1);
  return (
    <Set3D>
      <Cam at={mix([0.25, 1.95, 4.5], [0.1, 1.8, 3.35], k)} to={mix([0, 1.42, 0], [0, 1.5, 0], k)} fov={40} />
      <Neighbor position={[0, 0, 0]} yaw={0.08} tilt={rock * 0.35} bob={Math.abs(Math.sin(f * 0.2)) * 0.02}
        L={[0.3 + rock * 0.5, 0.98, 0.84]} R={[-0.3 + rock * 0.5, 0.98, 0.84]} modeL="fist" modeR="fist"
        head={[0.2 - go(f, 40, 50, 0, 0.16), rock * 0.5, rock * 0.7]}
        face={{ look: [rock, go(f, 40, 48, -0.75, 0.05)], lid: 0.1 + blink(f, [30, 55]), brow: 0.9, anger: -0.7, smile: 1, mouth: 0.35 + 0.1 * Math.sin(f * 0.4) }}>
        <Pot position={[rock * 0.5, 0.93, 0.86]} rotation={[0.25, 0, rock * 1.6]} scale={0.52} />
      </Neighbor>
      <Pot position={[1.05, 0.02, 0.25]} scale={1.15} />
    </Set3D>
  );
};

/** 2. Nasruddin brings the pot back and a baby pot pops out. */
export const ReturnShot: React.FC = () => {
  const f = useCurrentFrame();
  const w = go(f, 0, 52, 0, 1, Easing.out(Easing.quad));
  const walking = f < 50;
  const step = walking ? f * 0.52 : undefined;
  const pop = go(f, 72, 84, 0, 1, out), popY = Math.sin(go(f, 72, 86, 0, 1, (n) => n) * Math.PI) * 0.35;
  const shake = f > 62 && f < 74 ? Math.sin(f * 2.4) * 0.05 : 0;
  const k = go(f, 44, 84, 0, 1);
  return (
    <Set3D offset={72}>
      <Cam at={mix([0.1, 1.9, 7.6], [-0.05, 2.2, 5.9], k)} to={mix([0, 1.3, 0], [-0.05, 1.38, 0], k)} fov={42} />
      <Nasruddin position={[-2.3 + w * 1.55, 0, 0.3]} yaw={0.95 - w * 0.25} step={step} bob={walking ? Math.abs(Math.sin(f * 0.52)) * 0.06 : 0} lean={walking ? 0.07 : 0}
        L={[0.42, 0.98, 0.52]} R={[-0.42, 0.98, 0.52]} modeL="fist" modeR="fist" head={[go(f, 60, 72, 0, 0.12), 0, Math.sin(f * 0.26) * 0.04]}
        face={{ look: [go(f, 60, 70, 0.2, 0.6), go(f, 60, 72, 0, -0.35)], lid: 0.15 + blink(f, [22, 58]), brow: go(f, 70, 80, 0.2, 1), smile: 0.9, mouth: go(f, 74, 82, 0, 0.35) }}>
        <group position={[shake, 0.78, 0.58]}>
          <Pot scale={0.92} />
          {pop > 0 && <Pot position={[0, 0.3 + pop * 0.2 + popY, 0]} rotation={[0.1, 0, (1 - pop) * 1.2 + Math.sin(f * 0.5) * 0.06]} scale={0.46 * Math.min(1.1, pop)} />}
        </group>
      </Nasruddin>
      <Neighbor position={[0.78, 0, 0.1]} yaw={-0.75} bob={Math.sin(f * 0.12) * 0.01} lean={go(f, 74, 80, 0, -0.08)}
        L={mix([0.72, 0.75, 0.35], [0.75, 1.45, 0.45], go(f, 74, 82, 0, 1, out))} R={mix([-0.72, 0.75, 0.35], [-0.75, 1.45, 0.45], go(f, 74, 82, 0, 1, out))}
        head={[0, 0.1, 0]} face={{ look: [-0.3, go(f, 60, 70, 0, -0.3)], lid: go(f, 72, 76, 0.2, 0) + blink(f, [35]), brow: go(f, 72, 77, 0, 1.4), anger: -0.4, smile: 0.3, mouth: go(f, 73, 79, 0, 1.05) }} />
    </Set3D>
  );
};

/** 3. "Congratulations! Your pot gave birth." */
export const BirthShot: React.FC = () => {
  const f = useCurrentFrame(), m = talk(f + 175);
  const up = go(f, 2, 12, 0, 1, out) - go(f, 36, 46, 0, 0.55);
  const k = go(f, 0, 74, 0, 1, (n) => n);
  return (
    <Set3D offset={175}>
      <Cam at={mix([0.25, 1.7, 4.3], [0.0, 1.75, 3.8], k)} to={[0.06, 1.55, 0]} fov={42} />
      <Nasruddin yaw={0.15} bob={m * 0.02} L={mix([0.5, 0.95, 0.4], [0.68, 1.5, 0.42], up)} R={[-0.3, 1.0, 0.56]} modeR="open" twistL={0.3} lean={m * 0.03}
        head={[-0.06 + m * 0.05, Math.sin(f * 0.11) * 0.16, Math.sin(f * 0.17) * 0.07]}
        face={{ look: [0.15, 0], lid: 0.05 + blink(f, [33, 60]), brow: 0.5 + m * 0.7, anger: -0.5, smile: 1, mouth: m }}>
        <Pot position={[-0.24, 1.06, 0.66]} rotation={[0.1, 0, Math.sin(f * 0.25) * 0.12]} scale={0.5} />
      </Nasruddin>
      <Pot position={[1.0, 0.02, 0.1]} scale={1.1} />
    </Set3D>
  );
};

/** 4. The greedy neighbor keeps both. */
export const GreedyShot: React.FC = () => {
  const f = useCurrentFrame();
  const hop = Math.abs(Math.sin(f * 0.27));
  const glance = f < 26 ? -0.8 : f < 50 ? 0.8 : 0;
  return (
    <Set3D offset={248}>
      <Cam at={mix([-0.5, 1.45, 5.5], [0.35, 1.55, 5.0], go(f, 0, 73, 0, 1, (n) => n))} to={[0, 1.25, 0]} fov={40} />
      <Neighbor position={[0, hop * 0.09, 0]} yaw={Math.sin(f * 0.135) * 0.22} tilt={Math.sin(f * 0.27) * 0.06}
        L={[0.56, 0.82, 0.8]} R={[-0.46, 0.92, 0.78]} modeL="fist" modeR="fist" head={[0.02, glance * 0.3, Math.sin(f * 0.27) * 0.1]}
        face={{ look: [glance, 0], lid: 0.42 + blink(f, [26, 50]), brow: 0.2, anger: 0.35, smile: 1, mouth: 0.42 + 0.2 * Math.sin(f * 0.9) }}>
        <Pot position={[0.2, 0.62, 0.88]} rotation={[0.15, 0, -0.12]} scale={0.85} />
        <Pot position={[-0.4, 0.98, 0.84]} rotation={[0.2, 0, 0.25]} scale={0.48} />
      </Neighbor>
    </Set3D>
  );
};

/** 5. A week later, at dusk, the pot leaves again. */
export const BorrowShot: React.FC = () => {
  const f = useCurrentFrame();
  const w = go(f, 8, 71, 0, 1, (n) => n);
  return (
    <Set3D dusk offset={321}>
      <Cam at={mix([-0.2, 1.5, 6.8], [-0.68, 1.6, 8.0], w)} to={mix([0.05, 1.3, 0], [-0.52, 1.3, 0], w)} fov={42} />
      <Neighbor position={[0.85, 0, -0.35]} yaw={-0.35} L={[0.72, 0.8, 0.35]} R={[-0.72, 1.72 + Math.sin(f * 0.6) * 0.03, 0.35 + Math.sin(f * 0.6) * 0.05]} tilt={Math.sin(f * 0.6) * 0.03} modeL="fist"
        head={[0, -0.15, Math.sin(f * 0.6) * 0.05]} face={{ look: [-0.5, 0], lid: 0.2 + blink(f, [40]), brow: 0.4, smile: 1, mouth: 0.35 }} />
      <Nasruddin position={[-0.3 - w * 0.75, 0, 0.75 + w * 0.5]} yaw={-0.75 + go(f, 4, 14, 0.4, 0)} step={f > 8 ? f * 0.5 : undefined} bob={f > 8 ? Math.abs(Math.sin(f * 0.5)) * 0.06 : 0} lean={0.06}
        L={[0.42, 0.98, 0.52]} R={[-0.42, 0.98, 0.52]} modeL="fist" modeR="fist" head={[0, go(f, 30, 42, 0, 0.55), 0]}
        face={{ look: [go(f, 30, 42, 0, 0.5), 0], lid: 0.38 + blink(f, [20]), wink: go(f, 52, 55, 0, 1) - go(f, 61, 64, 0, 1), brow: 0.4, anger: 0.2, smile: 1, mouth: 0 }}>
        <Pot position={[0, 0.78, 0.58]} scale={0.92} />
      </Nasruddin>
    </Set3D>
  );
};

/** 6. He comes back with nothing. */
export const NothingShot: React.FC = () => {
  const f = useCurrentFrame();
  const shrug = go(f, 34, 44, 0, 1, out);
  const k = go(f, 0, 64, 0, 1);
  return (
    <Set3D offset={392}>
      <Cam at={mix([0.2, 1.75, 7.0], [-0.15, 1.75, 6.3], k)} to={[0.0, 1.35, 0]} fov={42} />
      <Nasruddin position={[-0.74, shrug * 0.02, 0.3]} yaw={0.45} L={mix([0.5, 0.66, 0.2], [0.74, 1.08, 0.42], shrug)} R={mix([-0.5, 0.66, 0.2], [-0.74, 1.08, 0.42], shrug)} twistL={2.6} twistR={-2.6}
        head={[go(f, 0, 30, 0.22, 0.02), 0.05, shrug * 0.16]} face={{ look: [0.3, go(f, 10, 30, -0.7, 0)], lid: 0.3 + blink(f, [28]), brow: shrug * 1.1, anger: -0.9, smile: -0.5, mouth: 0 }} />
      <Neighbor position={[0.78, 0, 0.0]} yaw={-0.55} lean={go(f, 10, 24, 0, 0.12)} L={[0.72, 0.85, 0.4]} R={mix([-0.7, 0.8, 0.4], [-0.62, 1.05, 0.5], go(f, 12, 22, 0, 1))} modeR="point"
        head={[0.08, Math.sin(f * 0.2) * 0.25, 0.08]} face={{ look: [Math.sin(f * 0.2) * 0.8, -0.25], lid: 0.1 + blink(f, [18, 48]), brow: 0.8, anger: -0.2, smile: -0.3, mouth: 0.15 }} />
    </Set3D>
  );
};

/** 7. "I'm so sorry. Your pot... died." */
export const DiedShot: React.FC = () => {
  const f = useCurrentFrame(), m = talk(f + 456);
  const k = go(f, 0, 88, 0, 1, (n) => n);
  const peek = go(f, 74, 78, 0, 1);
  return (
    <Set3D offset={456} chickens={false}>
      <Cam at={mix([0.1, 1.72, 3.3], [0.0, 1.78, 2.5], k)} to={mix([0, 1.6, 0], [0, 1.72, 0], k)} fov={42} />
      <Nasruddin yaw={0.1} bob={-0.02 + m * 0.02} L={[0.16, 1.16, 0.5]} R={mix([-0.5, 0.72, 0.3], [-0.12, 1.02, 0.52], go(f, 0, 12, 0, 1))} modeL="open" twistL={0.4}
        head={[0.2 - peek * 0.12, Math.sin(f * 0.13) * 0.16 * (1 - peek), -0.14]}
        face={{ look: [peek * 0.75, peek * 0.1 - (1 - peek) * 0.45], lid: 0.42 - peek * 0.2 + blink(f, [30, 58]), brow: 0.7, anger: -1.0, smile: -1, mouth: m * 1.15 }} />
    </Set3D>
  );
};

/** 8. "Pots can't die!" */
export const RageShot: React.FC = () => {
  const f = useCurrentFrame(), m = talk(f + 544);
  const s = go(f, 0, 6, 0, 1);
  const j = (n: number) => Math.sin(f * n) * 0.02 * s;
  return (
    <Set3D offset={544} cluck={go(f, 22, 38, 0, 1, (n) => n) % 1}>
      <Cam at={mix([0.1 + j(3.1), 1.6 + j(2.3), 3.5], [0.05 + j(3.1), 1.55 + j(2.3), 2.95], go(f, 0, 10, 0, 1))} to={[0, 1.62, 0]} fov={44} roll={0.06} />
      <Neighbor red={s} yaw={0.05} bob={Math.abs(Math.sin(f * 0.8)) * 0.03} lean={0.08} L={[0.72, 1.62 + Math.sin(f * 1.1) * 0.08, 0.42]} R={[-0.72, 1.62 - Math.sin(f * 1.1) * 0.08, 0.42]} modeL="fist" modeR="fist"
        head={[-0.06, j(2.7) * 3, j(3.3) * 3]} face={{ look: [0, 0], lid: 0, brow: -0.6, anger: 1.7, smile: -0.9, mouth: 0.25 + m * 1.1 }} />
    </Set3D>
  );
};

/** 9. "But you believed it had a baby." */
export const PunchShot: React.FC = () => {
  const f = useCurrentFrame(), m = f < 56 ? talk(f + 589) : 0;
  const k = go(f, 0, 95, 0, 1, (n) => n);
  const drop = go(f, 52, 60, 0, 1), down = go(f, 62, 68, 0, 1) - go(f, 80, 85, 0, 1);
  return (
    <Set3D offset={589}>
      <Cam at={mix([-0.12, 1.75, 6.8], [-0.05, 1.75, 6.3], k)} to={mix([0, 1.36, 0], [-0.04, 1.42, 0], k)} fov={41} />
      <Nasruddin position={[-0.74, 0, 0.3]} yaw={0.5 - go(f, 66, 74, 0, 0.35)} bob={m * 0.02} R={[-0.5, 0.72, 0.3]} L={mix([0.5, 0.95, 0.4], [0.5, 1.5, 0.6], go(f, 0, 10, 0, 1, out) - go(f, 60, 72, 0, 0.8))} modeL="point"
        head={[-0.03, go(f, 66, 74, 0.1, -0.1), 0.1 + Math.sin(f * 0.15) * 0.04]}
        face={{ look: [0.4 - go(f, 66, 74, 0, 0.4), 0.05], lid: 0.4 + blink(f, [28]), wink: go(f, 78, 81, 0, 1) - go(f, 88, 91, 0, 1), brow: 0.6, anger: 0.25, smile: 1, mouth: m }} />
      <Neighbor position={[0.76, 0, 0.0]} yaw={-0.42} red={go(f, 0, 50, 0.7, 0)} L={[0.3, 0.98, 0.84]} R={[-0.3, 0.98, 0.84]} modeL="fist" modeR="fist"
        head={[down * 0.3, -0.1 + down * 0.1, drop * 0.05]} face={{ look: [-0.35 * (1 - down), -down * 0.8], lid: go(f, 48, 54, 0.25, 0) + blink(f, [40, 74]), brow: -0.4 + drop * 1.7, anger: 1.1 - drop * 1.7, smile: -0.7, mouth: drop * 1.15 }}>
        <Pot position={[0, 0.93, 0.86]} rotation={[0.25, 0, Math.sin(f * 0.1) * 0.05]} scale={0.52} />
      </Neighbor>
    </Set3D>
  );
};

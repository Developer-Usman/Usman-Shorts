import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Cel, Toon, ToonBox } from "./cel";

export type V3 = [number, number, number];
export type CamT = { pos: V3; look: V3; fov?: number };
export const W = 1080, H = 1920;

/** Value over time in seconds: go(t, [[0, 1], [2, 5]]) with an eased step between keys. */
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const go = (t: number, keys: [number, number][], easing: (x: number) => number = ease) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++)
    if (t < keys[i][0]) return interpolate(t, [keys[i - 1][0], keys[i][0]], [keys[i - 1][1], keys[i][1]], { easing });
  return keys[keys.length - 1][1];
};
export const useT = (start: number) => {
  const { fps } = useVideoConfig();
  return (useCurrentFrame() + start) / fps;
};

const makeCam = (c: CamT) => {
  const cam = new THREE.PerspectiveCamera(c.fov ?? 45, W / H, 0.1, 200);
  cam.position.set(...c.pos);
  cam.lookAt(...c.look);
  cam.updateMatrixWorld();
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  return cam;
};
/** Screen position and pixels-per-unit of a world point. */
export const project = (c: CamT, p: V3) => {
  const cam = makeCam(c);
  const depth = -new THREE.Vector3(...p).applyMatrix4(cam.matrixWorldInverse).z;
  const v = new THREE.Vector3(...p).project(cam);
  return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, ppu: H / (2 * Math.tan(((c.fov ?? 45) * Math.PI) / 360) * depth) };
};
const Aim: React.FC<{ cam: CamT }> = ({ cam }) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...cam.pos);
  camera.lookAt(...cam.look);
  camera.updateMatrixWorld();
  return null;
};
export const Layer: React.FC<{ cam: CamT; children: React.ReactNode }> = ({ cam, children }) => (
  <ThreeCanvas width={W} height={H} flat camera={{ fov: cam.fov ?? 45, near: 0.1, far: 200 }} style={{ position: "absolute" }}>
    <Aim cam={cam} />
    {children}
  </ThreeCanvas>
);

/* ---------- textures drawn once in code ---------- */
const tex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, repeat = false) => {
  const el = document.createElement("canvas");
  el.width = w; el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
const INK = "#120a1c";
const asphalt = () => tex(512, 512, (c) => {
  c.fillStyle = "#656cae"; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    c.fillStyle = ["#5a60a0", "#7880c2", "#4f5592"][i % 3];
    const r = 1 + random("r" + i) * 3;
    c.beginPath(); c.ellipse(random("ax" + i) * 512, random("ay" + i) * 512, r * 1.6, r, 0, 0, 7); c.fill();
  }
}, true);
const paving = () => tex(512, 512, (c) => {
  c.fillStyle = "#f7d486"; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 200; i++) { c.fillStyle = "#eabf68"; c.fillRect(random("px" + i) * 512, random("py" + i) * 512, 7, 4); }
  c.strokeStyle = "#7d6a55"; c.lineWidth = 7; c.strokeRect(0, 0, 512, 512); c.beginPath(); c.moveTo(256, 0); c.lineTo(256, 512); c.stroke();
}, true);
const brickPit = (around = 1) => tex(256 * around, 1024, (c) => {
  for (let r = 0; r < 24; r++) for (let k = -1; k < 4 * around + 1; k++) {
    const d = 1 - r / 24;
    c.fillStyle = `rgb(${18 + 104 * d * d},${10 + 58 * d * d},${28 + 62 * d * d})`;
    c.fillRect(k * 64 + (r % 2) * 32 + 2, r * 43 + 2, 60, 39);
  }
});
const facade = (base: string, dark: string, seed: string) => tex(512, 768, (c) => {
  c.fillStyle = base; c.fillRect(0, 0, 512, 768);
  c.fillStyle = dark;
  for (let i = 0; i < 90; i++) c.fillRect(random(seed + i) * 500, random(seed + "y" + i) * 760, 34, 9);
  c.lineWidth = 11; c.strokeStyle = INK;
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
    const X = 48 + x * 150, Y = 50 + y * 185;
    c.fillStyle = "#fff4dc"; c.fillRect(X - 12, Y + 120, 136, 20); c.strokeRect(X - 12, Y + 120, 136, 20);
    c.fillStyle = random(seed + "w" + x + y) > 0.6 ? "#ffe08a" : "#8fd3f0"; c.fillRect(X, Y, 112, 120); c.strokeRect(X, Y, 112, 120);
    c.beginPath(); c.moveTo(X + 56, Y); c.lineTo(X + 56, Y + 120); c.stroke();
  }
});
const tread = (round: boolean, a: string, b: string) => tex(512, 512, (c) => {
  c.fillStyle = a; c.fillRect(0, 0, 512, 512);
  c.strokeStyle = b; c.lineWidth = 13;
  if (round) {
    for (const r of [225, 165, 105, 48]) { c.beginPath(); c.arc(256, 256, r, 0, 7); c.stroke(); }
    for (let i = 0; i < 16; i++) { const q = (i / 16) * Math.PI * 2; c.beginPath(); c.moveTo(256 + 105 * Math.cos(q), 256 + 105 * Math.sin(q)); c.lineTo(256 + 225 * Math.cos(q), 256 + 225 * Math.sin(q)); c.stroke(); }
  } else {
    c.strokeRect(26, 26, 460, 460);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { c.save(); c.translate(82 + i * 70, 82 + j * 70); c.rotate((i + j) % 2 ? 0.78 : -0.78); c.fillStyle = b; c.fillRect(-24, -7, 48, 14); c.restore(); }
  }
  c.fillStyle = INK; for (const x of [150, 362]) { c.beginPath(); c.ellipse(x, 256, 17, 26, 0, 0, 7); c.fill(); }
});

/** Hard-edged shape whose ink line is a slightly bigger copy, so the line has no gaps. */
const Hulled: React.FC<{ geo: THREE.BufferGeometry; hull: THREE.BufferGeometry; lit: string; shade: string; position?: V3; rotation?: V3 }> = ({ geo, hull, lit, shade, ...rest }) => (
  <group {...rest}><mesh geometry={hull}><meshBasicMaterial color={INK} side={THREE.BackSide} /></mesh><mesh geometry={geo}><Cel lit={lit} shade={shade} /></mesh></group>
);

/* ---------- lids ---------- */
const disc = new THREE.CylinderGeometry(1, 1, 0.16, 56), discHull = new THREE.CylinderGeometry(1.045, 1.045, 0.25, 56);
export const SquareLid: React.FC<{ position?: V3; yaw?: number; tilt?: number }> = ({ position, yaw = 0, tilt = 0 }) => {
  const map = useMemo(() => tread(false, "#ff7a45", "#c8452b"), []);
  return (
    <group position={position} rotation={[0, yaw, 0]}><group rotation={[tilt, 0, 0]}>
      <ToonBox size={[2, 0.16, 2]} lit="#ff7a45" shade="#a83a2c" ink={0.028} />
      {[1, -1].map((s) => <mesh key={s} position={[0, 0.083 * s, 0]} rotation={[-Math.PI / 2 * s, 0, 0]}><planeGeometry args={[1.98, 1.98]} /><meshBasicMaterial map={map} /></mesh>)}
    </group></group>
  );
};
export const RoundLid: React.FC<{ position?: V3; yaw?: number; tilt?: number; spin?: number }> = ({ position, yaw = 0, tilt = 0, spin = 0 }) => {
  const map = useMemo(() => tread(true, "#2fc4b2", "#14827f"), []);
  return (
    <group position={position} rotation={[0, yaw, 0]}><group rotation={[tilt, 0, 0]}><group rotation={[0, spin, 0]}>
      <Hulled geo={disc} hull={discHull} lit="#2fc4b2" shade="#0f6b70" />
      {[1, -1].map((s) => <mesh key={s} position={[0, 0.083 * s, 0]} rotation={[-Math.PI / 2 * s, 0, 0]}><circleGeometry args={[0.985, 56]} /><meshBasicMaterial map={map} /></mesh>)}
    </group></group></group>
  );
};

/* ---------- street ---------- */
export type Hole = { x: number; kind: "square" | "round" };
const Tree: React.FC<{ at: V3; s?: number; lit?: string; shade?: string }> = ({ at, s = 1, lit = "#6fcf4a", shade = "#2f8a4c" }) => (
  <group position={at} scale={s}>
    <Toon geo={trunk} lit="#a9683c" shade="#6a3a2c" ink={0.05} position={[0, 0.9, 0]} />
    {([[0, 2.5, 0, 1], [-0.75, 2.1, 0.1, 0.75], [0.8, 2.15, 0, 0.78], [0.1, 3.3, 0, 0.72]] as const).map(([x, y, z, r], i) => <Toon key={i} geo={ball} lit={lit} shade={shade} ink={0.05 / r} scale={r} position={[x, y, z]} />)}
  </group>
);
const trunk = new THREE.CylinderGeometry(0.17, 0.24, 1.9, 14);
export const ball = new THREE.SphereGeometry(1, 28, 20);
const BLD: [number, number, string, string, string][] = [
  [-12.4, 9, "#f2c14e", "#dba43a", "#a8742c"], [-7.2, 7.4, "#e4664f", "#c94f3e", "#8f3440"], [-2, 8.8, "#58aef0", "#4397dc", "#46709f"], [3.2, 7.2, "#ff86a6", "#e86a8c", "#a8557a"], [8.4, 9.2, "#f2c14e", "#dba43a", "#a8742c"], [13.6, 7.6, "#e4664f", "#c94f3e", "#8f3440"],
];
export const Street: React.FC<{ holes?: Hole[] }> = ({ holes = [] }) => {
  const maps = useMemo(() => ({ road: asphalt(), pave: paving(), pit: brickPit(), pitRound: brickPit(3), front: BLD.map((b, i) => facade(b[2], b[3], "f" + i)) }), []);
  const key = JSON.stringify(holes);
  const road = useMemo(() => {
    const s = new THREE.Shape([[-30, -9], [30, -9], [30, 2.6], [-30, 2.6]].map(([x, y]) => new THREE.Vector2(x, y)));
    for (const h of JSON.parse(key) as Hole[]) {
      const p = new THREE.Path();
      if (h.kind === "round") p.absarc(h.x, 0, 0.9, 0, Math.PI * 2, true);
      else { p.moveTo(h.x - 0.9, -0.9); p.lineTo(h.x - 0.9, 0.9); p.lineTo(h.x + 0.9, 0.9); p.lineTo(h.x + 0.9, -0.9); p.closePath(); }
      s.holes.push(p);
    }
    const g = new THREE.ShapeGeometry(s, 48);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 4);
    return g;
  }, [key]);
  const pave = useMemo(() => {
    const g = new THREE.PlaneGeometry(60, 5);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 24, uv.getY(i) * 2);
    return g;
  }, []);
  const roundRim = useMemo(() => {
    const s = new THREE.Shape(); s.absarc(0, 0, 1.17, 0, Math.PI * 2, false);
    const p = new THREE.Path(); p.absarc(0, 0, 0.9, 0, Math.PI * 2, true); s.holes.push(p);
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false, curveSegments: 48 });
  }, []);
  return (
    <group>
      <mesh geometry={road} rotation={[-Math.PI / 2, 0, 0]}><meshBasicMaterial map={maps.road} side={THREE.DoubleSide} /></mesh>
      {new Array(12).fill(0).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-22 + i * 4, 0.012, 2.6]}><planeGeometry args={[2.1, 0.26]} /><meshBasicMaterial color="#ffd84a" /></mesh>)}
      <ToonBox size={KERB} position={[0, 0.06, -2.75]} lit="#d8d3de" shade="#8d86a5" ink={0.03} />
      <mesh geometry={pave} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.19, -5.4]}><meshBasicMaterial map={maps.pave} /></mesh>
      {BLD.map(([x, h, , , side], i) => (
        <group key={i} position={[x, h / 2, -10.5]}>
          <ToonBox size={[5, h, 5]} lit={side} shade={side} ink={0.05} />
          <mesh position={[0, 0, 2.52]}><planeGeometry args={[4.98, h - 0.02]} /><meshBasicMaterial map={maps.front[i]} /></mesh>
          <ToonBox size={[5.4, 0.4, 5.4]} position={[0, h / 2, 0]} lit="#fff0d2" shade="#c7a98e" ink={0.04} />
        </group>
      ))}
      <Tree at={[-4.7, 0.2, -6.6]} s={1.1} /><Tree at={[5.4, 0.2, -6.4]} s={1.25} lit="#ffb43c" shade="#d9742e" /><Tree at={[-10.4, 0.2, -6.4]} s={1.2} lit="#ffb43c" shade="#d9742e" /><Tree at={[11, 0.2, -6.6]} s={1.1} />
      {holes.map((h) => (
        <group key={h.x} position={[h.x, 0, 0]}>
          {h.kind === "square" ? (
            <>
              <mesh position={[0, -3, 0]}><boxGeometry args={[1.8, 6, 1.8]} /><meshBasicMaterial map={maps.pit} side={THREE.BackSide} /></mesh>
              {[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, (i * Math.PI) / 2, 0]}><ToonBox size={RIM} position={[0.135, 0.03, 1.035]} lit="#c9cede" shade="#8288a3" ink={0.018} /></group>)}
            </>
          ) : (
            <>
              <mesh position={[0, -3, 0]}><cylinderGeometry args={[0.9, 0.9, 6, 48, 1, true]} /><meshBasicMaterial map={maps.pitRound} side={THREE.BackSide} /></mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}><ringGeometry args={[0.89, 1.205, 64]} /><meshBasicMaterial color={INK} /></mesh>
              <mesh geometry={roundRim} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><Cel lit="#c9cede" shade="#8288a3" /></mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.058, 0]}><ringGeometry args={[0.895, 0.925, 64]} /><meshBasicMaterial color={INK} /></mesh>
            </>
          )}
        </group>
      ))}
    </group>
  );
};
const KERB: V3 = [60, 0.3, 0.35];
const RIM: V3 = [2.07, 0.06, 0.27];

export const Shadow: React.FC<{ at: V3; r: number; o?: number }> = ({ at, r, o = 0.35 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={at}><circleGeometry args={[r, 36]} /><meshBasicMaterial color="#1a1230" transparent opacity={o} depthWrite={false} /></mesh>
);

/* ---------- truck: its near wheels run over z = 0 ---------- */
const wheel = new THREE.CylinderGeometry(0.62, 0.62, 0.5, 30), hub = new THREE.CylinderGeometry(0.34, 0.34, 0.54, 20);
export const Truck: React.FC<{ x: number; bump: number }> = ({ x, bump }) => (
  <group position={[x, bump, -1.05]}>
    <ToonBox size={[6.4, 0.3, 2]} position={[-0.4, 1, 0]} lit="#4a4668" shade="#2a2547" ink={0.04} />
    <ToonBox size={[4.7, 2.9, 2.5]} position={[-1.3, 2.65, 0]} lit="#8a5be0" shade="#51309c" ink={0.05} />
    <ToonBox size={[4.72, 0.5, 2.54]} position={[-1.3, 2.5, 0]} lit="#ffe08a" shade="#d09a4a" ink={0.02} />
    <ToonBox size={[1.7, 1.9, 2.3]} position={[2.15, 2.1, 0]} lit="#ffd23f" shade="#d08a2c" ink={0.05} />
    <ToonBox size={[0.9, 0.8, 2.34]} position={[2.45, 2.45, 0]} lit="#aee6f7" shade="#5f9dc4" ink={0.03} />
    <ToonBox size={[0.3, 0.35, 2.3]} position={[3.05, 1.05, 0]} lit="#e8e4f0" shade="#9a92b5" ink={0.04} />
    {[-2.7, -1.3, 2.1].map((wx) => [1.05, -1.05].map((z) => (
      <group key={wx + "" + z} position={[wx, 0.62 - bump, z]} rotation={[Math.PI / 2, -x / 0.62, 0]}>
        <Toon geo={wheel} lit="#3a3550" shade="#201a35" ink={0.05} /><Toon geo={hub} lit="#ffd23f" shade="#c98a2c" ink={0.03} />
        <mesh position={[0.18, 0.28, 0]}><cylinderGeometry args={[0.07, 0.07, 0.04, 10]} /><meshBasicMaterial color={INK} /></mesh>
        <mesh position={[-0.18, 0.28, 0]}><cylinderGeometry args={[0.07, 0.07, 0.04, 10]} /><meshBasicMaterial color={INK} /></mesh>
      </group>
    )))}
  </group>
);

/** Two-headed measuring arrow. */
const cone = new THREE.ConeGeometry(0.17, 0.34, 20), coneHull = new THREE.ConeGeometry(0.205, 0.42, 20);
export const Ruler: React.FC<{ len: number; color: string; dark: string; position?: V3; rotation?: V3 }> = ({ len, color, dark, position, rotation }) => {
  const size = useMemo<V3>(() => [Math.max(0.05, len - 0.6), 0.09, 0.09], [len]);
  if (len < 0.7) return null;
  return (
    <group position={position} rotation={rotation}>
      <ToonBox size={size} lit={color} shade={dark} ink={0.03} />
      {[1, -1].map((s) => <Hulled key={s} geo={cone} hull={coneHull} lit={color} shade={dark} position={[s * (len / 2 - 0.17), 0, 0]} rotation={[0, 0, -s * Math.PI / 2]} />)}
    </group>
  );
};

/** Water thrown out of a hole: p runs 0 to 1. */
export const Splash: React.FC<{ x: number; p: number }> = ({ x, p }) => p <= 0 || p >= 1 ? null : (
  <group position={[x, 0, 0]}>
    {new Array(16).fill(0).map((_, i) => {
      const a = random("sa" + i) * 6.28, r = random("sr" + i) * 1.5 * p, up = 0.7 + random("su" + i) * 1.3;
      return <Toon key={i} geo={ball} lit="#8fe0ff" shade="#3f8fd0" ink={0.25} scale={0.07 + random("ss" + i) * 0.1} position={[Math.cos(a) * r, up * 4 * p * (1 - p) - 0.2, Math.sin(a) * r]} />;
    })}
  </group>
);

export const Sky: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill style={{ background: "linear-gradient(#3f9fe8, #8fd0f5 55%, #d9f0fa)" }}>
    <svg viewBox="0 0 1080 1920">
      {[[120, 260, 1.2], [760, 170, 1], [480, 520, 0.8], [1050, 600, 1.1]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + t * 9} ${y}) scale(${s})`} fill="#fff" stroke="#c4e2f2" strokeWidth="8"><path d="M-150 50 C-215 50 -200 -30 -135 -25 C-130 -100 -30 -115 -5 -55 C45 -100 130 -60 115 -5 C185 -5 180 50 125 50Z" /></g>
      ))}
    </svg>
  </AbsoluteFill>
);

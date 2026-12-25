import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";

export type V3 = [number, number, number];
export type CamT = { pos: V3; look: V3; fov?: number };
export const W = 1080, H = 1920;

/** Value over time in seconds: go(t, [[0, 1], [2, 5]]) with an eased step between keys. */
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const lin = (x: number) => x;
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
/** Screen position and pixels-per-unit of a world point. */
export const project = (c: CamT, p: V3) => {
  const cam = new THREE.PerspectiveCamera(c.fov ?? 45, W / H, 0.1, 200);
  cam.position.set(...c.pos);
  cam.lookAt(...c.look);
  cam.updateMatrixWorld();
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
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
/** Soft studio reflections, so iron and varnish look real. */
const Reflections: React.FC<{ power: number }> = ({ power }) => {
  const gl = useThree((s) => s.gl), scene = useThree((s) => s.scene);
  const map = useMemo(() => {
    const p = new THREE.PMREMGenerator(gl);
    const t = p.fromScene(new RoomEnvironment(), 0.04).texture;
    p.dispose();
    return t;
  }, [gl]);
  scene.environment = map;
  scene.environmentIntensity = power;
  return null;
};
export type Light = { sun: string; power: number; from: V3; sky: string; ground: string; fill: number; env: number };
export const DAY: Light = { sun: "#ffe0a8", power: 3.6, from: [-6, 9, 7], sky: "#bfe0ff", ground: "#b0754a", fill: 0.9, env: 0.35 };
export const GLOOM: Light = { sun: "#ffc27a", power: 3.4, from: [5, 8, 6], sky: "#7fa0d8", ground: "#5a3a38", fill: 0.7, env: 0.22 };
export const SUNSET: Light = { sun: "#ff9a52", power: 4, from: [-9, 7, 5], sky: "#d8a0c8", ground: "#8a5a70", fill: 1.1, env: 0.3 };
export const LIFT: Light = { sun: "#fff0d8", power: 2.4, from: [0.8, 6, 5], sky: "#dff0ff", ground: "#a88a78", fill: 1, env: 0.75 };

export const Layer: React.FC<{ cam: CamT; light: Light; focus?: V3; blur?: number; children: React.ReactNode }> = ({ cam, light, focus = [0, 0, 0], blur = 0, children }) => {
  const target = useMemo(() => new THREE.Object3D(), []);
  target.position.set(...focus);
  return (
    <ThreeCanvas width={W} height={H} shadows={{ type: THREE.PCFSoftShadowMap }} camera={{ fov: cam.fov ?? 45, near: 0.1, far: 200 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1 }} style={{ position: "absolute", filter: blur ? `blur(${blur}px)` : undefined }}>
      <Aim cam={cam} /><Reflections power={light.env} />
      <hemisphereLight args={[light.sky, light.ground, light.fill]} />
      <primitive object={target} />
      <directionalLight castShadow target={target} position={[focus[0] + light.from[0], focus[1] + light.from[1], focus[2] + light.from[2]]} intensity={light.power} color={light.sun} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.03} shadow-radius={4}>
        <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 34]} />
      </directionalLight>
      {children}
    </ThreeCanvas>
  );
};

/* ---------- textures drawn once in code ---------- */
const cache = new Map<string, THREE.CanvasTexture>();
const tex = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, rx = 1, ry = 1) => {
  const id = `${key}/${rx}/${ry}`, hit = cache.get(id);
  if (hit) return hit;
  const el = document.createElement("canvas");
  el.width = w; el.height = h;
  draw(el.getContext("2d")!);
  const t = new THREE.CanvasTexture(el);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  cache.set(id, t);
  return t;
};
const planks = (base: string, dark: string, light: string, rx = 1, ry = 1) => tex("planks" + base, 512, 512, (c) => {
  for (let i = 0; i < 4; i++) {
    c.fillStyle = base; c.fillRect(0, i * 128, 512, 128);
    c.fillStyle = i % 2 ? "rgba(255,220,160,.1)" : "rgba(50,10,0,.12)"; c.fillRect(0, i * 128, 512, 128);
    for (let k = 0; k < 34; k++) {
      c.strokeStyle = random(`g${i}${k}`) > 0.5 ? dark : light; c.globalAlpha = 0.1 + random(`a${i}${k}`) * 0.25; c.lineWidth = 1 + random(`w${i}${k}`) * 2.5;
      const y = i * 128 + 6 + random(`y${i}${k}`) * 116, x = random(`x${i}${k}`) * 400;
      c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 60, y - 5, x + 130, y + 5, x + 90 + random(`l${i}${k}`) * 200, y); c.stroke();
    }
    c.globalAlpha = 1; c.fillStyle = "rgba(30,8,0,.75)"; c.fillRect(0, i * 128, 512, 5); c.fillRect(120 + i * 95, i * 128, 5, 128);
    for (const x of [106, 138]) { c.beginPath(); c.arc(x + i * 95, i * 128 + 64, 5, 0, 7); c.fill(); }
  }
}, rx, ry);
const bricks = (rx: number, ry: number) => tex("bricks", 512, 512, (c) => {
  c.fillStyle = "#5d4246"; c.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 10; r++) for (let k = -1; k < 5; k++) {
    const n = random(`b${r}${(k + 5) % 5}`);
    c.fillStyle = `hsl(${8 + n * 12} ${42 + n * 16}% ${30 + n * 13}%)`;
    c.beginPath(); c.roundRect(k * 102.4 + (r % 2) * 51 + 4, r * 51.2 + 4, 95, 44, 7); c.fill();
  }
}, rx, ry);
const ropeTex = (ry: number) => tex("rope", 64, 64, (c) => {
  c.fillStyle = "#d9a860"; c.fillRect(0, 0, 64, 64);
  c.strokeStyle = "#7c5024"; c.lineWidth = 9;
  for (const o of [-64, 0, 64]) { c.beginPath(); c.moveTo(0, o + 64); c.lineTo(64, o); c.stroke(); c.beginPath(); c.moveTo(0, o + 96); c.lineTo(64, o + 32); c.stroke(); }
}, 1, ry);
const marble = () => tex("marble", 512, 512, (c) => {
  for (let i = 0; i < 4; i++) { c.fillStyle = (i + (i >> 1)) % 2 ? "#29506a" : "#f3e6cf"; c.fillRect((i % 2) * 256, (i >> 1) * 256, 256, 256); }
  for (let i = 0; i < 24; i++) { c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 2; const x = random("m" + i) * 512, y = random("n" + i) * 512; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40, y + 30, x + 50, y + 90, x + 110, y + 100); c.stroke(); }
}, 9, 9);
const facade = (i: number) => tex("fac" + i, 256, 512, (c) => {
  c.fillStyle = ["#c9705a", "#d99a56", "#6b7fae", "#a7605f", "#e0b27c"][i]; c.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
    c.fillStyle = "rgba(40,16,36,.55)"; c.fillRect(14 + x * 61, 14 + y * 63, 44, 46);
    c.fillStyle = random(`f${i}${x}${y}`) > 0.42 ? "#ffd884" : "#3d4b78"; c.fillRect(18 + x * 61, 18 + y * 63, 36, 38);
    c.fillStyle = "rgba(40,16,36,.6)"; c.fillRect(34 + x * 61, 18 + y * 63, 4, 38);
    c.fillStyle = "rgba(255,235,200,.55)"; c.fillRect(10 + x * 61, 61 + y * 63, 52, 5);
  }
});
export const signTex = (text: string[], bg: string, fg: string) => tex("sign" + text.join() + bg, 1024, 512, (c) => {
  c.fillStyle = bg; c.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 260; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.07)"; c.fillRect(random("s" + i) * 1024, random("u" + i) * 512, 180, 3); }
  c.strokeStyle = fg; c.lineWidth = 10; c.strokeRect(24, 24, 976, 464);
  c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle";
  text.forEach((l, i) => {
    const size = Math.min(text.length === 1 ? 300 : 190, 1650 / l.length);
    c.font = `900 ${size}px Georgia, serif`;
    c.fillText(l, 512, text.length === 1 ? 268 : 160 + i * 205, 900);
  });
});

/* ---------- small parts ---------- */
type P3 = { position?: V3; rotation?: V3; scale?: number | V3 };
export const Box: React.FC<P3 & { s: V3; c?: string; map?: THREE.Texture; metal?: number; rough?: number }> = ({ s, c = "#fff", map, metal = 0, rough = 0.72, ...rest }) => (
  <mesh castShadow receiveShadow {...rest}><boxGeometry args={s} /><meshStandardMaterial color={c} map={map ?? null} metalness={metal} roughness={rough} /></mesh>
);
const IRON = { metalness: 0.75, roughness: 0.38 } as const;
/** Smooth tube through points; used for ropes and railings. */
export const Tube: React.FC<{ pts: V3[]; r?: number; rope?: boolean; c?: string }> = ({ pts, r = 0.07, rope = true, c = "#fff" }) => {
  const key = JSON.stringify(pts);
  const { geo, len } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3((JSON.parse(key) as V3[]).map((p) => new THREE.Vector3(...p)));
    return { geo: new THREE.TubeGeometry(curve, 48, r, 12), len: curve.getLength() };
  }, [key, r]);
  const map = useMemo(() => (rope ? ropeTex(1).clone() : null), [rope]);
  if (map) { map.rotation = Math.PI / 2; map.repeat.set(1, Math.max(1, Math.round(len * 5))); }
  return <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial color={c} map={map} roughness={0.85} /></mesh>;
};
/** Loose strands where a rope has been cut. */
export const Fray: React.FC<{ at: V3; up?: boolean }> = ({ at, up }) => (
  <group position={at} rotation={[up ? 0 : Math.PI, 0, 0]}>
    {new Array(9).fill(0).map((_, i) => <mesh key={i} castShadow position={[Math.cos(i * 0.7) * 0.07, 0.11, Math.sin(i * 0.7) * 0.07]} rotation={[Math.sin(i * 0.7) * 0.5, 0, -Math.cos(i * 0.7) * 0.5]}><cylinderGeometry args={[0.01, 0.018, 0.3, 6]} /><meshStandardMaterial color="#e8c078" /></mesh>)}
  </group>
);
/** Invisible body that throws a real shadow for a drawn person. */
export const Ghost: React.FC<{ at: V3; size?: number }> = ({ at, size = 2.2 }) => {
  const k = size / 985;
  const M = <meshBasicMaterial colorWrite={false} depthWrite={false} />;
  return (
    <group position={at}>
      <mesh castShadow position={[0, 745 * k, 0]}><sphereGeometry args={[150 * k, 20, 14]} />{M}</mesh>
      <mesh castShadow position={[0, 465 * k, 0]}><capsuleGeometry args={[100 * k, 130 * k, 6, 16]} />{M}</mesh>
      {[-45, 45].map((x) => <mesh key={x} castShadow position={[x * k, 170 * k, 0]}><cylinderGeometry args={[14 * k, 14 * k, 340 * k, 8]} />{M}</mesh>)}
    </group>
  );
};
export const Sign: React.FC<P3 & { text: string[]; bg?: string; fg?: string; w?: number }> = ({ text, bg = "#f2dfb4", fg = "#5a1f1c", w = 2.4, ...rest }) => (
  <group {...rest}>
    <Box s={[w + 0.14, w / 2 + 0.14, 0.1]} c="#5a3420" />
    <mesh position={[0, 0, 0.055]} receiveShadow><planeGeometry args={[w, w / 2]} /><meshStandardMaterial map={signTex(text, bg, fg)} roughness={0.8} /></mesh>
  </group>
);

/* ---------- the safety hoist ---------- */
export const POST = 1.75;
const PITCH = 0.32;
const Rack: React.FC<{ h: number; side: number }> = ({ h, side }) => {
  const geo = useMemo(() => {
    const s = new THREE.Shape(), n = Math.round(h / PITCH);
    s.moveTo(0, 0);
    // flat top on every tooth, so a spring end pushed in cannot slide down
    for (let i = 0; i < n; i++) { s.lineTo(0.07, i * PITCH); s.lineTo(0.24, (i + 1) * PITCH - 0.07); s.lineTo(0.24, (i + 1) * PITCH); s.lineTo(0.07, (i + 1) * PITCH); }
    s.lineTo(0, h); s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false });
  }, [h]);
  return <mesh geometry={geo} castShadow receiveShadow position={[side * (POST - 0.15), 0, side < 0 ? -0.15 : 0.15]} rotation={[0, side < 0 ? 0 : Math.PI, 0]}><meshStandardMaterial color="#7f8ca3" {...IRON} /></mesh>;
};
/** Three stacked leaves. bent: 1 = pulled into a bow by the rope, 0 = flat and jammed in the teeth. */
export const Spring: React.FC<{ bent: number; glow?: number }> = ({ bent, glow = 0 }) => {
  const L = 1.51 - bent * 0.2, N = 18;
  const y = (x: number) => 0.62 * bent * (1 - (x / L) ** 2);
  return (
    <group>
      {[0, 1, 2].map((k) => {
        const l = L * (1 - k * 0.27);
        return new Array(N).fill(0).map((_, i) => {
          const a = -l + (2 * l * i) / N, b = a + (2 * l) / N, dy = y(b) - y(a);
          return <mesh key={k + "-" + i} castShadow receiveShadow position={[(a + b) / 2, (y(a) + y(b)) / 2 - k * 0.075, 0]} rotation={[0, 0, Math.atan2(dy, b - a)]}><boxGeometry args={[Math.hypot(b - a, dy) + 0.012, 0.066, 0.3]} /><meshStandardMaterial color={["#e2552f", "#c94526", "#b03a22"][k]} emissive="#ff5a1c" emissiveIntensity={glow} metalness={0.5} roughness={0.35} /></mesh>;
        });
      })}
      <mesh castShadow position={[0, y(0) + 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.12, 0.04, 12, 24]} /><meshStandardMaterial color="#c9d2e2" {...IRON} /></mesh>
      <Box s={[0.24, 0.3, 0.38]} position={[0, y(0) - 0.07, 0]} c="#55617a" metal={0.7} rough={0.4} />
    </group>
  );
};
export const CAR = 3.35;
/** Posts, platform and spring. y = height of the platform floor. */
export const Hoist: React.FC<{ y: number; bent: number; h?: number; deck?: boolean; rope?: "taut" | "none"; glow?: number; load?: boolean; tilt?: number }> = ({ y, bent, h = 12.8, deck = true, rope = "taut", glow = 0, load = true, tilt = 0 }) => {
  const wood = planks("#a8683a", "#5b2d14", "#e0a868"), beam = planks("#8a5230", "#48210f", "#c98a54");
  const top = y + CAR + 0.1 + 0.62 * bent + 0.14;
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box s={[0.3, h, 0.46]} position={[s * (POST + 0.15), h / 2, 0]} map={beam} />
          <Rack h={h - 0.6} side={s} />
          <Box s={[0.75, 0.3, 1.5]} position={[s * (POST + 0.15), 0.15, 0]} c="#4d5870" metal={0.6} rough={0.45} />
          <Box s={[0.2, 3.2, 0.2]} position={[s * (POST + 0.95), 1.3, 0]} rotation={[0, 0, s * 0.52]} map={beam} />
        </group>
      ))}
      <Box s={[4.6, 0.42, 0.6]} position={[0, h, 0]} map={beam} />
      <mesh castShadow position={[0, h - 0.5, 0]} rotation={[0, 0, 0]}><torusGeometry args={[0.34, 0.1, 14, 32]} /><meshStandardMaterial color="#4d5870" {...IRON} /></mesh>
      {deck ? <group position={[0, h - 3.3, -0.95]}><Box s={[5, 0.16, 1.3]} map={wood} />{[-2.3, 2.3].map((x) => <Box key={x} s={[0.14, 1.1, 0.14]} position={[x, 0.6, -0.5]} map={beam} />)}<Box s={[4.7, 0.1, 0.1]} position={[0, 1.1, -0.5]} map={beam} /></group> : null}
      <group position={[0, y, 0]} rotation={[0, 0, tilt]}>
        <Box s={[3.1, 0.2, 2.3]} position={[0, -0.1, 0]} map={wood} />
        <Box s={[3.14, 0.1, 2.34]} position={[0, -0.23, 0]} c="#4d5870" metal={0.6} rough={0.4} />
        {[-1.36, 1.36].map((x) => <Box key={x} s={[0.14, CAR, 0.2]} position={[x, CAR / 2, 0]} map={beam} />)}
        <Box s={[2.86, 0.2, 0.34]} position={[0, CAR - 0.2, 0]} map={beam} />
        {load ? <><Barrel position={[-0.98, 0, -0.6]} /><Crate position={[0.93, 0.38, -0.62]} /></> : null}
        <group position={[0, CAR + 0.1, 0]}><Spring bent={bent} glow={glow} /></group>
      </group>
      {rope === "taut" ? <Tube pts={[[0, top, 0], [0, (top + h) / 2, 0], [0, h - 0.8, 0]]} /> : null}
    </group>
  );
};
export const Barrel: React.FC<P3> = (p) => (
  <group {...p}>
    <mesh castShadow receiveShadow position={[0, 0.46, 0]}><cylinderGeometry args={[0.34, 0.34, 0.92, 26]} /><meshStandardMaterial map={planks("#b5713c", "#5b2d14", "#e0a868", 4, 1)} roughness={0.7} /></mesh>
    {[0.16, 0.46, 0.76].map((y) => <mesh key={y} castShadow position={[0, y, 0]}><cylinderGeometry args={[0.36, 0.36, 0.07, 26]} /><meshStandardMaterial color="#5c677e" {...IRON} /></mesh>)}
  </group>
);
export const Crate: React.FC<P3 & { s?: number }> = ({ s = 0.76, ...p }) => (
  <group {...p}><Box s={[s, s, s]} map={planks("#d29552", "#7a4218", "#f2c98a")} />
    {[-1, 1].map((k) => <group key={k}><Box s={[s * 1.06, s * 0.14, s * 1.06]} position={[0, k * s * 0.45, 0]} c="#a86a34" /><Box s={[s * 0.14, s * 0.9, s * 1.06]} position={[k * s * 0.46, 0, 0]} c="#a86a34" /></group>)}
  </group>
);

/* ---------- places ---------- */
const Glow: React.FC<{ top: string; mid: string; low: string; z?: number; y?: number }> = ({ top, mid, low, z = -48, y = 14 }) => (
  <mesh position={[0, y, z]}><planeGeometry args={[150, 90]} /><meshBasicMaterial toneMapped={false} map={tex("glow" + top + mid, 8, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(0.72, low); c.fillStyle = g; c.fillRect(0, 0, 8, 512); })} /></mesh>
);
/** Far part of the glass fair hall, drawn on its own blurred layer. */
export const HallFar: React.FC = () => (
  <group>
    <Glow top="#3f8fe0" mid="#a8dcfa" low="#fff0cc" />
    {[-7, -12, -17, -22, -27].map((z) => (
      <group key={z} position={[0, 0, z]}>
        {[-1, 1].map((s) => <group key={s}><mesh castShadow position={[s * 7.2, 4.6, 0]}><cylinderGeometry args={[0.2, 0.26, 9.2, 14]} /><meshStandardMaterial color="#2c7f86" roughness={0.5} /></mesh>
          <mesh position={[s * 7.2, 9, 0]}><cylinderGeometry args={[0.5, 0.24, 0.6, 14]} /><meshStandardMaterial color="#f0bd4c" roughness={0.4} /></mesh>
          <mesh position={[s * 10.6, 9.2, 0]}><torusGeometry args={[3.4, 0.14, 8, 30, Math.PI]} /><meshStandardMaterial color="#2c7f86" /></mesh></group>)}
        <mesh position={[0, 9.2, 0]}><torusGeometry args={[7.2, 0.2, 10, 48, Math.PI]} /><meshStandardMaterial color="#2c7f86" roughness={0.5} /></mesh>
        <mesh position={[0, 9.2, 0]}><torusGeometry args={[6.7, 0.07, 8, 48, Math.PI]} /><meshStandardMaterial color="#f0bd4c" /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 4.3, 12.2, 0.3]}><planeGeometry args={[1.3, 3.4]} /><meshStandardMaterial color={(z + s) % 2 ? "#d8343c" : "#e9a92c"} side={THREE.DoubleSide} /></mesh>)}
      </group>
    ))}
    {[-1, 1].map((s) => <group key={s}><Box s={[3.4, 0.35, 22]} position={[s * 9, 4.6, -17]} c="#c98a54" /><Box s={[0.12, 0.12, 22]} position={[s * 7.35, 5.7, -17]} c="#f0bd4c" />
      {[0.35, 0.8, 1.25, 1.65, 2.05, 2.45, 2.79].map((a) => <mesh key={a} position={[Math.cos(a) * 7.2, 9.2 + Math.sin(a) * 7.2, -17]}><boxGeometry args={[0.1, 0.1, 21]} /><meshStandardMaterial color="#2c7f86" /></mesh>)}</group>)}
    {new Array(46).fill(0).map((_, i) => {
      const up = i % 3 === 0, x = up ? (i % 2 ? 1 : -1) * (7.9 + random("cx" + i)) : (random("cx" + i) - 0.5) * 12, z = -7 - random("cz" + i) * 14, y = up ? 4.8 : 0;
      return <group key={i} position={[x, y, z]}><mesh position={[0, 0.8, 0]}><capsuleGeometry args={[0.32, 0.8, 4, 10]} /><meshStandardMaterial color={["#b8323c", "#2f6fae", "#3f8a5c", "#7a4a9c", "#d08a2c"][i % 5]} /></mesh><mesh position={[0, 1.78, 0]}><sphereGeometry args={[0.32, 14, 10]} /><meshStandardMaterial color="#fff4e4" /></mesh><mesh position={[0, 2.16, 0]}><cylinderGeometry args={[0.24, 0.26, 0.4, 12]} /><meshStandardMaterial color="#2a2030" /></mesh></group>;
    })}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -20]}><planeGeometry args={[60, 44]} /><meshStandardMaterial map={planks("#b8824e", "#6a3818", "#ecc088", 10, 20)} /></mesh>
  </group>
);
export const HallFloor: React.FC = () => (
  <group>
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2.2]}><planeGeometry args={[40, 13]} /><meshStandardMaterial map={planks("#b8824e", "#6a3818", "#ecc088", 7, 6)} roughness={0.42} metalness={0.05} /></mesh>
    <Box s={[7, 0.1, 4.6]} position={[0, 0.05, 0]} c="#a8242f" rough={0.95} />
    {[-1, 1].map((s) => <group key={s}><Box s={[7, 0.02, 0.18]} position={[0, 0.105, s * 2]} c="#f0bd4c" /><Box s={[0.18, 0.02, 4.2]} position={[s * 3.2, 0.105, 0]} c="#f0bd4c" /></group>)}
  </group>
);
/** Dark brick warehouse with an ordinary, unsafe hoist. */
export const Warehouse: React.FC = () => (
  <group>
    <mesh receiveShadow position={[0, 6, -3.2]}><planeGeometry args={[26, 14]} /><meshStandardMaterial map={bricks(6, 3.4)} roughness={0.9} /></mesh>
    <mesh receiveShadow rotation={[0, Math.PI / 2, 0]} position={[-6, 6, 2]}><planeGeometry args={[14, 14]} /><meshStandardMaterial map={bricks(3.4, 3.4)} roughness={0.9} /></mesh>
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]}><planeGeometry args={[26, 16]} /><meshStandardMaterial map={planks("#8d5e42", "#3d1e14", "#c08a60", 5, 3)} roughness={0.6} /></mesh>
    {[-3.9, 4.1].map((x) => <group key={x} position={[x, 5.6, -3.15]}><mesh><planeGeometry args={[1.7, 2.7]} /><meshBasicMaterial toneMapped={false} color="#ffe2a0" /></mesh>{[-0.85, 0, 0.85].map((k) => <Box key={k} s={[0.12, 2.8, 0.14]} position={[k, 0, 0.05]} c="#3a2430" />)}{[-1.35, 0, 1.35].map((k) => <Box key={k} s={[1.8, 0.12, 0.14]} position={[0, k, 0.05]} c="#3a2430" />)}</group>)}
    {[-1.5, 1.5].map((x) => <Box key={x} s={[0.26, 9, 0.3]} position={[x, 4.5, -1.6]} map={planks("#6b4230", "#2d140c", "#a87450")} />)}
    <Box s={[3.6, 0.36, 0.5]} position={[0, 8.6, -1.6]} map={planks("#6b4230", "#2d140c", "#a87450")} />
    <mesh castShadow position={[0, 8.15, -1.6]}><torusGeometry args={[0.28, 0.09, 12, 28]} /><meshStandardMaterial color="#55617a" {...IRON} /></mesh>
    <Crate position={[-3.9, 0.55, -1.9]} s={1.1} /><Crate position={[-3.7, 1.55, -1.9]} s={0.85} rotation={[0, 0.3, 0]} /><Barrel position={[3.7, 0, -2]} scale={1.3} /><Barrel position={[4.6, 0, -1.4]} scale={1.3} />
  </group>
);
/** Elegant 1857 shop with an open iron elevator cage. */
export const Store: React.FC<{ y: number }> = ({ y }) => (
  <group>
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]}><planeGeometry args={[30, 18]} /><meshStandardMaterial map={marble()} roughness={0.16} metalness={0.1} /></mesh>
    <Box s={[26, 14, 0.2]} position={[0, 7, -3.6]} c="#2d7a74" rough={0.8} />
    <Box s={[26, 1.1, 0.3]} position={[0, 0.55, -3.5]} c="#7a4526" /><Box s={[26, 0.5, 0.6]} position={[0, 5.15, -3.4]} c="#f0c766" metal={0.4} rough={0.35} />
    {[-5.4, -2.35, 2.35, 5.4].map((x) => <group key={x}><mesh castShadow receiveShadow position={[x, 2.5, -2.9]}><cylinderGeometry args={[0.2, 0.25, 5, 22]} /><meshStandardMaterial color="#fff0d6" roughness={0.35} /></mesh><Box s={[0.7, 0.24, 0.7]} position={[x, 4.95, -2.9]} c="#f0c766" metal={0.4} rough={0.35} /><Box s={[0.7, 0.24, 0.7]} position={[x, 0.12, -2.9]} c="#f0c766" metal={0.4} rough={0.35} /></group>)}
    {[-3.9, 3.9].map((x) => <group key={x} position={[x, 0, -2.9]}>{[1.6, 2.5, 3.4].map((h) => <group key={h}><Box s={[2.2, 0.08, 0.6]} position={[0, h, 0]} c="#7a4526" />{[-0.75, -0.25, 0.25, 0.75].map((k, i) => <mesh key={k} castShadow position={[k, h + 0.24, 0]}><cylinderGeometry args={[0.15, 0.08 + (i % 2) * 0.06, 0.4, 18]} /><meshStandardMaterial color={["#4da3d8", "#fff4e0", "#e2676b", "#f2c14e"][(i + Math.round(h)) % 4]} roughness={0.12} metalness={0.15} /></mesh>)}</group>)}</group>)}
    <Sign text={["ELEVATOR", "1857"]} bg="#5a1424" fg="#ffd97a" w={2.7} position={[0, 6.05, -1.25]} />
    <Box s={[3.5, 0.16, 0.16]} position={[0, 5, -1.35]} c="#e8b84a" metal={0.7} rough={0.3} />{[-1.1, 1.1].map((x) => <Box key={x} s={[0.1, 0.5, 0.1]} position={[x, 5.2, -1.35]} c="#e8b84a" metal={0.7} rough={0.3} />)}
    <Box s={[3.9, 5.1, 0.1]} position={[0, 2.5, -3.42]} c="#1f3440" />
    {[-1, 1].map((s) => <Box key={s} s={[0.14, 5, 0.14]} position={[s * 1.62, 2.5, -1.35]} c="#e8b84a" metal={0.7} rough={0.3} />)}
    <group position={[0, y, -2.3]}>
      <Box s={[3.1, 0.14, 1.8]} position={[0, 0.07, 0]} c="#a8242f" /><Box s={[3.1, 0.2, 1.8]} position={[0, 3.3, 0]} c="#e8b84a" metal={0.7} rough={0.3} />
      {new Array(13).fill(0).map((_, i) => <Box key={i} s={[0.05, 3.1, 0.05]} position={[-1.5 + i * 0.25, 1.7, -0.85]} c="#e8b84a" metal={0.7} rough={0.3} />)}
      {[-1.5, 1.5].map((x) => <Box key={x} s={[0.09, 3.2, 0.09]} position={[x, 1.7, 0.85]} c="#e8b84a" metal={0.7} rough={0.3} />)}
      <Tube pts={[[0, 3.4, 0], [0, 6, 0], [0, 9, 0]]} />
    </group>
  </group>
);
/** Low town that stretches upward; k runs 0 to 1. */
export const City: React.FC<{ k: number; lift: number }> = ({ k, lift }) => {
  const rows: [number, number, number, number, number][] = [[-7.8, -3, 3.4, 12, 0], [-4.1, -4, 3.2, 17, 1], [4.3, -4, 3.4, 15, 3], [8, -3, 3.4, 11, 4], [-9.5, -11, 4, 22, 2], [-5, -12, 4, 26, 3], [0.2, -13, 4.4, 30, 0], [5.4, -12, 4, 24, 2], [10, -11, 4, 20, 1]];
  const own = 2.6 + 19 * go(k, [[0.05, 0], [0.8, 1]]);
  return (
    <group>
      <Glow top="#6a4aa8" mid="#ff9a78" low="#ffe09a" z={-60} y={20} />
      <mesh position={[5, 14, -58]}><circleGeometry args={[5.5, 48]} /><meshBasicMaterial color="#fff0b8" toneMapped={false} /></mesh>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}><planeGeometry args={[80, 60]} /><meshStandardMaterial color="#8a6078" roughness={0.6} /></mesh>
      {rows.map(([x, z, w, h, i], n) => {
        const g = 2 + (n % 3) * 0.5 + (h - 2) * go(k, [[0.06 + (n % 5) * 0.07, 0], [0.62 + (n % 5) * 0.07, 1]], Easing.out(Easing.back(1.1)));
        const m = facade(i).clone(); m.repeat.set(1, g / 7); 
        return <group key={n} position={[x, 0, z]}><Box s={[w, g, 3.4]} position={[0, g / 2, 0]} map={m} /><Box s={[w + 0.3, 0.3, 3.7]} position={[0, g, 0]} c="#ffd8a0" /></group>;
      })}
      {/* cutaway tower with a lit shaft */}
      <Box s={[3.6, own, 2.4]} position={[0, own / 2, -3.4]} c="#3c4f86" />
      <Box s={[0.5, own, 0.8]} position={[-1.5, own / 2, -2]} c="#e2705a" /><Box s={[0.5, own, 0.8]} position={[1.5, own / 2, -2]} c="#e2705a" />
      <mesh position={[0, own / 2, -2.18]}><planeGeometry args={[2.5, own - 0.2]} /><meshBasicMaterial color="#ffd27a" toneMapped={false} /></mesh>
      <Box s={[3.9, 0.36, 2.9]} position={[0, own, -3]} c="#ffd8a0" />
      {new Array(Math.floor(own / 1.9)).fill(0).map((_, i) => <group key={i}>{[-1, 1].map((s) => <Box key={s} s={[0.42, 0.12, 0.5]} position={[s * 1.04, 1.9 * (i + 1), -1.95]} c="#a8483c" />)}</group>)}
      <Tube r={0.05} pts={[[0, lift + 1.6, -1.8], [0, (lift + own) / 2 + 0.8, -1.8], [0, Math.max(lift + 1.7, own), -1.8]]} />
      <group position={[0, lift, -1.8]}><Box s={[1.5, 0.12, 0.8]} position={[0, 0.06, 0]} c="#5a2a24" /><Box s={[1.5, 0.12, 0.8]} position={[0, 1.6, 0]} c="#5a2a24" />{[-0.7, 0.7].map((x) => <Box key={x} s={[0.09, 1.5, 0.5]} position={[x, 0.8, 0]} c="#5a2a24" />)}</group>
    </group>
  );
};
/** Inside a lift today. */
export const Cabin: React.FC<{ floor: number }> = ({ floor }) => {
  const steel = { color: "#c3cfdd", metalness: 0.55, roughness: 0.32 } as const;
  return (
    <group>
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1]}><planeGeometry args={[6, 7]} /><meshStandardMaterial color="#7d5a48" roughness={0.35} /></mesh>
      {[-1.8, -0.6, 0.6, 1.8].map((x) => <mesh key={x} receiveShadow position={[x, 2, -1.6]}><boxGeometry args={[1.17, 4, 0.1]} /><meshStandardMaterial {...steel} color="#4fa3b8" /></mesh>)}
      {[-1, 1].map((s) => <group key={s}>{[-0.9, 0.35, 1.6, 2.85].map((z) => <mesh key={z} receiveShadow position={[s * 2.42, 2, z]}><boxGeometry args={[0.1, 4, 1.21]} /><meshStandardMaterial {...steel} color="#3f8ba6" /></mesh>)}</group>)}
      <mesh castShadow position={[0, 1.05, -1.42]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.05, 0.05, 4.4, 14]} /><meshStandardMaterial color="#f0d9a0" metalness={0.8} roughness={0.25} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4, 1]}><planeGeometry args={[6, 7]} /><meshStandardMaterial color="#e8edf2" /></mesh>
      {[-1.1, 1.1].map((x) => <mesh key={x} rotation={[Math.PI / 2, 0, 0]} position={[x, 3.98, 0]}><circleGeometry args={[0.32, 30]} /><meshBasicMaterial color="#fff8e0" toneMapped={false} /></mesh>)}
      <Box s={[1.72, 2.36, 0.09]} position={[-0.98, 2.35, -1.52]} c="#e8b84a" metal={0.6} rough={0.3} />
      <mesh position={[-0.98, 2.35, -1.47]}><planeGeometry args={[1.5, 2.14]} /><meshStandardMaterial color="#f6dfae" roughness={0.9} /></mesh>
      <Box s={[0.95, 0.5, 0.08]} position={[1.1, 3.55, -1.52]} c="#1c2230" />
      <mesh position={[1.1, 3.55, -1.47]}><planeGeometry args={[0.86, 0.43]} /><meshBasicMaterial toneMapped={false} map={signTex([String(floor)], "#141a28", "#ff8a3c")} /></mesh>
    </group>
  );
};

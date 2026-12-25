import React, { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import geo from "./geo.json";

const FAR = geo.far as Box, NEAR = geo.near as Box | null;
type Box = [number, number, number, number];

export type P = [number, number];
/** Map units: x = longitude, y = Web-Mercator latitude, both in degrees. */
export const ll = (lon: number, lat: number): P => [lon, (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI];
export const useT = () => { const { fps } = useVideoConfig(); return useCurrentFrame() / fps; };
export const go = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
export const lin = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** 0 -> 1 with a little overshoot, for stickers that pop on */
export const pop = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.9)) });

/** second, longitude, latitude, degrees across the screen, tilt, turn. Two keys at the same second = a cut. */
export type Key = [number, number, number, number, number, number];
const FOV = 35;
export type View = { m: THREE.Matrix4; px: number; c: [number, number, number]; at: (p: P) => { x: number; y: number; k: number } };
export const viewAt = (keys: Key[], t: number): View => {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  // part steady, part eased: the map never stands still
  const u = 0.4 * lin(t, a[0], b[0]) + 0.6 * go(t, a[0], b[0]), mix = (j: number) => a[j] + (b[j] - a[j]) * u;
  const width = Math.exp(Math.log(a[3]) + (Math.log(b[3]) - Math.log(a[3])) * u);
  const [ax, ay] = ll(a[1], a[2]), [bx, by] = ll(b[1], b[2]);
  // when zooming, move so that the target stays put instead of sliding past
  const s = Math.abs(b[3] - a[3]) < 0.01 * a[3] ? u : (width - a[3]) / (b[3] - a[3]);
  const x = ax + (bx - ax) * s + width * 0.03 * Math.sin(t * 0.9), y = ay + (by - ay) * s + width * 0.025 * Math.cos(t * 0.7);
  const tilt = ((mix(4) + 5 * Math.sin(t * 1.0)) * Math.PI) / 180, rot = ((mix(5) + 2.6 * Math.sin(t * 0.8)) * Math.PI) / 180;
  const d = (width * 1920) / 1080 / 2 / Math.tan((FOV * Math.PI) / 360);
  const cam = new THREE.PerspectiveCamera(FOV, 1080 / 1920, 0.05, 3000);
  const back = new THREE.Vector3(0, -Math.sin(tilt), Math.cos(tilt)).applyAxisAngle(new THREE.Vector3(0, 0, 1), rot).multiplyScalar(d);
  cam.up.set(-Math.sin(rot), Math.cos(rot), 0);
  cam.position.set(x, y, 0).add(back);
  cam.lookAt(x, y, 0);
  cam.updateMatrixWorld();
  const v = new THREE.Vector3();
  return {
    m: cam.matrixWorldInverse.clone(), px: 1080 / width, c: [x, y, width],
    at: ([px, py]) => { v.set(px, py, 0).applyMatrix4(cam.matrixWorldInverse); const k = d / Math.max(0.01, -v.z); v.applyMatrix4(cam.projectionMatrix); return { x: (v.x + 1) * 540, y: (1 - v.y) * 960, k }; },
  };
};

const VERT = "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
const FRAG = `varying vec2 u;uniform sampler2D map;uniform float old;uniform float feather;
void main(){vec3 c=texture2D(map,u).rgb;
 float sea=smoothstep(.1,.34,(c.b-max(c.r,c.g))/(c.b+.02));
 float g=dot(c,vec3(.3,.59,.11));vec3 deep=mix(vec3(.03,.15,.25),vec3(.17,.46,.54),smoothstep(.05,.42,g));
 c=mix(mix(vec3(g),c,1.25)*1.22+.03,deep,sea);
 vec3 land=mix(vec3(.44,.35,.23),vec3(.93,.82,.62),smoothstep(.05,.75,g));vec3 water=mix(vec3(.25,.43,.47),vec3(.47,.66,.66),smoothstep(.1,.5,g));
 c=mix(c,mix(land,water,sea),old);
 vec2 e=min(u,1.-u);float a=mix(1.,smoothstep(0.,.06,min(e.x,e.y)),feather);
 gl_FragColor=vec4(c,a);}`;
const Sheet: React.FC<{ file: string; box: Box; old: number; feather: number; order: number }> = ({ file, box: [x0, x1, y0, y1], old, feather, order }) => {
  const map = useLoader(THREE.TextureLoader, staticFile(file), undefined);
  const uniforms = useMemo(() => {
    const tex = map.clone();
    tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8; tex.needsUpdate = true;
    return { map: { value: tex }, old: { value: 0 }, feather: { value: feather } };
  }, [map, feather]);
  return (
    <mesh position={[(x0 + x1) / 2, (y0 + y1) / 2, 0]} renderOrder={order}>
      <planeGeometry args={[x1 - x0, y1 - y0]} />
      <shaderMaterial vertexShader={VERT} fragmentShader={FRAG} uniforms={uniforms} uniforms-old-value={old} transparent depthTest={false} depthWrite={false} />
    </mesh>
  );
};
const Cloud: React.FC<{ x: number; y: number; z: number; size: number; opacity: number }> = ({ x, y, z, size, opacity }) => {
  const map = useLoader(THREE.TextureLoader, staticFile("clouds.png"));
  return <mesh position={[x, y, z]} renderOrder={5}><planeGeometry args={[size, size]} /><meshBasicMaterial map={map} transparent opacity={opacity} depthTest={false} depthWrite={false} toneMapped={false} /></mesh>;
};
/** The satellite ground. `old` 0-1 turns it into a parchment map. */
export const Ground: React.FC<{ view: View; old: number; clouds: number }> = ({ view, old, clouds }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <ThreeCanvas width={1080} height={1920} flat linear camera={{ fov: FOV, near: 0.05, far: 3000, position: [0, 0, 0] }} style={{ background: "#0b2c40" }}>
        <group matrixAutoUpdate={false} matrix={view.m}>
          <Sheet file="far.jpg" box={FAR} old={old} feather={0} order={0} />
          {NEAR && <Sheet file="near.jpg" box={NEAR} old={old} feather={1} order={1} />}
          {clouds > 0 && [[-8, -30, 9, 60], [42, 8, 14, 70], [6, 26, 6, 60], [55, -45, 10, 70]].map(([x, y, z, s], i) => <Cloud key={i} x={x + t * (1.2 + i * 0.3)} y={y} z={z} size={s} opacity={clouds} />)}
          {/* thin clouds sliding across every map shot */}
          {[0, 1, 2].map((i) => { const w = view.c[2], u = (t * 0.13 + i / 3) % 1; return <Cloud key={"d" + i} x={view.c[0] + (u * 3.4 - 1.7) * w} y={view.c[1] + [0.55, -0.35, 0.05][i] * w} z={w * 0.12} size={w * 1.5} opacity={0.34 * Math.sin(u * Math.PI)} />; })}
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};

export const pathOf = (view: View, pts: P[], close = true) => pts.map((p, i) => { const q = view.at(p); return `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join("") + (close ? "Z" : "");
/** A country lifted off the map: tinted fill, bright border, soft shadow. */
export const Land: React.FC<{ view: View; rings: P[][]; fill: string; edge?: string; on: number; alpha?: number; glow?: number }> = ({ view, rings, fill, edge = "#fff", on, alpha = 0.78, glow = 0 }) => {
  if (on <= 0) return null;
  const d = rings.map((r) => pathOf(view, r)).join("");
  return (
    <g opacity={on}>
      <path d={d} fill="none" stroke="rgba(0,10,20,.55)" strokeWidth={9} strokeLinejoin="round" transform="translate(5 9)" />
      {glow > 0 && <path d={d} fill="none" stroke={fill} strokeWidth={34} strokeOpacity={0.35 * glow} strokeLinejoin="round" />}
      {glow > 0 && <path d={d} fill="none" stroke={edge} strokeWidth={16} strokeOpacity={0.4 * glow} strokeLinejoin="round" />}
      <path d={d} fill={fill} fillOpacity={alpha} stroke={edge} strokeWidth={4} strokeLinejoin="round" fillRule="evenodd" />
    </g>
  );
};

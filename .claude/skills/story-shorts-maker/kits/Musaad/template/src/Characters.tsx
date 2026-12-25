import React, { useMemo } from "react";
import * as THREE from "three";
import { cloth } from "./textures";

export type V3 = [number, number, number];
const v = (a: V3) => new THREE.Vector3(...a);
const C = THREE.MathUtils.clamp;

/** Tube along points whose radius changes along its length. */
export const sweep = (pts: V3[], radius: (t: number) => number, segs = 24, radial = 16) => {
  const curve = new THREE.CatmullRomCurve3(pts.map(v));
  const f = curve.computeFrenetFrames(segs, false);
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, p = curve.getPointAt(t), r = radius(t);
    for (let k = 0; k <= radial; k++) {
      const a = (k / radial) * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r;
      pos.push(p.x + f.normals[i].x * c + f.binormals[i].x * s, p.y + f.normals[i].y * c + f.binormals[i].y * s, p.z + f.normals[i].z * c + f.binormals[i].z * s);
      uv.push(k / radial, t);
    }
  }
  const w = radial + 1;
  for (let i = 0; i < segs; i++) for (let k = 0; k < radial; k++) {
    const a = i * w + k;
    idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};

/** Lathe with cloth folds that deepen towards the hem. */
const robe = (profile: [number, number][], folds: number, depth: number) => {
  const curve = new THREE.SplineCurve(profile.map(([r, y]) => new THREE.Vector2(r, y)));
  const g = new THREE.LatheGeometry(curve.getPoints(40), 96);
  const p = g.attributes.position, top = profile[profile.length - 1][1];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x);
    const k = Math.pow(1 - C(y / top, 0, 1), 1.3) * depth;
    const m = 1 + k * (Math.sin(a * folds) + 0.45 * Math.sin(a * folds * 1.7 + 1.3));
    p.setXYZ(i, x * m, y, z * m);
  }
  g.computeVertexNormals();
  return g;
};

/** Beard: a ball pulled to a point with combed strand grooves. */
const beardGeo = () => {
  const g = new THREE.SphereGeometry(1, 96, 64);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z);
    const low = C(-y, 0, 1), taper = 1 - 0.45 * low * low;
    const m = 1 + 0.045 * Math.sin(a * 17 + y * 5) + 0.03 * Math.sin(a * 31 - y * 7);
    p.setXYZ(i, x * taper * m, y * (1 + 0.25 * low) + 0.03 * Math.sin(a * 13) * low, z * taper * m);
  }
  g.computeVertexNormals();
  return g;
};

const Skin: React.FC<{ color: string }> = ({ color }) => (
  <meshPhysicalMaterial color={color} roughness={0.55} sheen={0.6} sheenRoughness={0.5} sheenColor="#ff9a6b" />
);
const Hair: React.FC<{ color: string }> = ({ color }) => <meshStandardMaterial color={color} roughness={0.8} />;
const Fabric: React.FC<{ map?: THREE.Texture; color?: string; repeat?: [number, number] }> = ({ map, color = "#fff", repeat = [1, 1] }) => {
  const tex = useMemo(() => {
    if (!map) return null;
    const t = map.clone();
    t.repeat.set(repeat[0], repeat[1]);
    t.needsUpdate = true;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, repeat[0], repeat[1]]);
  return <meshPhysicalMaterial map={tex} color={color} roughness={0.9} sheen={0.5} sheenRoughness={0.6} sheenColor="#ffe2b8" side={THREE.DoubleSide} />;
};

const Hand: React.FC<{ skin: string; side: number; mode: "open" | "fist" | "point" }> = ({ skin, side, mode }) => (
  <group>
    <mesh castShadow scale={[1, 1.05, 0.62]}><sphereGeometry args={[0.1, 24, 18]} /><Skin color={skin} /></mesh>
    {[-0.063, -0.021, 0.021, 0.063].map((x, i) => {
      const out = mode === "open" || (mode === "point" && i === (side > 0 ? 0 : 3));
      return (
        <mesh key={x} castShadow position={[x * 1.05, out ? 0.12 : 0.065, out ? 0 : 0.045]} rotation={[out ? 0.12 : 1.3, 0, out ? -x * 3 : 0]}>
          <capsuleGeometry args={[0.025, out ? 0.075 : 0.03, 6, 12]} /><Skin color={skin} />
        </mesh>
      );
    })}
    <mesh castShadow position={[-side * 0.1, 0.03, 0.03]} rotation={[0.2, 0, side * 0.75]}><capsuleGeometry args={[0.027, 0.05, 6, 12]} /><Skin color={skin} /></mesh>
  </group>
);

const Arm: React.FC<{ shoulder: V3; hand: V3; side: number; skin: string; map: THREE.Texture; cuff: string; mode: "open" | "fist" | "point"; twist?: number }> = ({ shoulder, hand, side, skin, map, cuff, mode, twist = 0 }) => {
  const s = v(shoulder), h = v(hand), d = h.clone().sub(s), len = d.length();
  const bend = 0.12 + Math.max(0, 0.75 - len) * 0.45;
  const mid = s.clone().lerp(h, 0.5).add(new THREE.Vector3(side * bend * 0.8, -bend, -0.05));
  const wrist = h.clone().sub(h.clone().sub(mid).normalize().multiplyScalar(0.12));
  const dir = h.clone().sub(mid).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const inner = s.clone().add(new THREE.Vector3(-side * 0.1, 0, 0));
  const sleeve = sweep([inner.toArray() as V3, s.toArray() as V3, mid.toArray() as V3, wrist.toArray() as V3], (t) => 0.165 - 0.035 * Math.sin(t * Math.PI) - 0.025 * t);
  return (
    <>
      <mesh castShadow receiveShadow geometry={sleeve}><Fabric map={map} repeat={[1, 1.4]} /></mesh>
      <mesh castShadow position={wrist} quaternion={q}><group rotation={[Math.PI / 2, 0, 0]} /><cylinderGeometry args={[0.142, 0.152, 0.07, 28, 1, true]} /><meshStandardMaterial color={cuff} roughness={0.7} side={THREE.DoubleSide} /></mesh>
      <group position={h} quaternion={q}><mesh castShadow position={[0, -0.12, 0]}><cylinderGeometry args={[0.062, 0.07, 0.22, 20]} /><Skin color={skin} /></mesh><group rotation={[0, twist, 0]}><Hand skin={skin} side={side} mode={mode} /></group></group>
    </>
  );
};

export type Face = {
  look?: [number, number];
  lid?: number;
  brow?: number; // >0 raised, <0 lowered
  anger?: number; // inner ends down (+) or up (-)
  mouth?: number;
  smile?: number; // -1..1
  wink?: number;
};

const Eye: React.FC<{ x: number; look: [number, number]; lid: number; skin: string; iris: string }> = ({ x, look, lid, skin, iris }) => (
  <group position={[x, 0.09, 0.375]}>
    <mesh><sphereGeometry args={[0.135, 32, 24]} /><meshPhysicalMaterial color="#fffaf0" roughness={0.12} clearcoat={1} /></mesh>
    <group rotation={[-look[1] * 0.45, look[0] * 0.55, 0]}>
      <mesh position={[0, 0, 0.105]} scale={[1, 1, 0.42]}><sphereGeometry args={[0.074, 28, 20]} /><meshPhysicalMaterial color={iris} roughness={0.15} clearcoat={1} /></mesh>
      <mesh position={[0, 0, 0.124]} scale={[1, 1, 0.45]}><sphereGeometry args={[0.043, 24, 16]} /><meshPhysicalMaterial color="#0d0605" roughness={0.05} clearcoat={1} /></mesh>
      <mesh position={[0.026, 0.028, 0.133]}><sphereGeometry args={[0.0125, 12, 10]} /><meshBasicMaterial color="#fff" /></mesh>
    </group>
    <mesh rotation={[-0.75 + C(lid, 0, 1) * 1.62, 0, 0]}><sphereGeometry args={[0.153, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={skin} roughness={0.6} side={THREE.DoubleSide} /></mesh>
    <mesh rotation={[Math.PI + 0.55 - C(lid - 0.5, 0, 1) * 0.5, 0, 0]}><sphereGeometry args={[0.141, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={skin} roughness={0.6} side={THREE.DoubleSide} /></mesh>
  </group>
);

export type Pose = {
  position?: V3;
  yaw?: number;
  lean?: number;
  tilt?: number;
  bob?: number;
  head?: V3;
  face?: Face;
  L?: V3; // the character's own left hand (+x)
  R?: V3;
  modeL?: "open" | "fist" | "point";
  modeR?: "open" | "fist" | "point";
  twistL?: number;
  twistR?: number;
  step?: number; // walk phase
  children?: React.ReactNode;
};

const Person: React.FC<Pose & { who: "nas" | "neighbor"; red?: number }> = ({ who, red = 0, position = [0, 0, 0], yaw = 0, lean = 0, tilt = 0, bob = 0, head = [0, 0, 0], face = {}, L = [0.55, 0.72, 0.18], R = [-0.55, 0.72, 0.18], modeL = "open", modeR = "open", twistL = 0, twistR = 0, step, children }) => {
  const nas = who === "nas";
  const { look = [0, 0], lid = 0.12, brow = 0, anger = 0, mouth = 0, smile = 0.4, wink = 0 } = face;
  const base = new THREE.Color(nas ? "#d99a6c" : "#c98352").lerp(new THREE.Color("#d8391f"), red * 0.65);
  const skin = `#${base.getHexString()}`;
  const hair = nas ? "#f1ece2" : "#2a1710";
  const robeMap = nas ? cloth("nas", "#2f6f68", "#3f8a7c", "motif") : cloth("nb", "#cf6b2c", "#e59a45", "stripe");
  const vestMap = nas ? cloth("nasv", "#ead9b5", "#dcc593", "stripe") : cloth("nbv", "#6b2340", "#d9a441", "motif");
  const geo = useMemo(() => ({
    body: nas
      ? robe([[0.6, 0.12], [0.54, 0.35], [0.46, 0.7], [0.41, 1.0], [0.36, 1.25], [0.2, 1.4], [0.05, 1.43]], 11, 0.075)
      : robe([[0.66, 0.12], [0.68, 0.35], [0.7, 0.62], [0.62, 0.92], [0.46, 1.2], [0.24, 1.38], [0.05, 1.42]], 9, 0.05),
    beard: beardGeo(),
  }), [nas]);
  const vest = useMemo(() => {
    const prof: [number, number][] = nas ? [[0.555, 0.42], [0.475, 0.72], [0.425, 1.0], [0.378, 1.25], [0.22, 1.41]] : [[0.735, 0.5], [0.725, 0.66], [0.645, 0.93], [0.48, 1.21], [0.26, 1.39]];
    const c = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y)));
    return new THREE.LatheGeometry(c.getPoints(30), 72, 0.42, Math.PI * 2 - 0.84);
  }, [nas]);
  const sash = nas ? 0.445 : 0.71, sashY = nas ? 0.88 : 0.68;
  const sw = step === undefined ? 0 : Math.sin(step);
  const m = C(mouth, 0, 1.4);
  const browY = (nas ? 0.29 : 0.265) + brow * (nas ? 0.05 : 0.03);
  const mW = nas ? 0.1 : 0.125;
  return (
    <group position={position} rotation={[0, yaw, 0]}>
      {[1, -1].map((s) => (
        <group key={s} position={[s * 0.2, 0.07 + Math.max(0, s * sw) * 0.09, 0.1 + s * sw * -0.2 + 0.08]} rotation={[-Math.max(0, s * sw) * 0.4, s * 0.12, 0]}>
          <mesh castShadow scale={[0.13, 0.09, 0.24]}><sphereGeometry args={[1, 28, 18]} /><meshStandardMaterial color={nas ? "#8c3a22" : "#54301a"} roughness={0.5} /></mesh>
          <mesh castShadow position={[0, 0.06, 0.22]} scale={[0.05, 0.07, 0.05]}><sphereGeometry args={[1, 16, 12]} /><meshStandardMaterial color={nas ? "#8c3a22" : "#54301a"} roughness={0.5} /></mesh>
        </group>
      ))}
      <group position={[0, bob, 0]} rotation={[lean, 0, tilt]}>
        <mesh castShadow receiveShadow geometry={geo.body}><Fabric map={robeMap} repeat={[3, 2]} /></mesh>
        <mesh castShadow receiveShadow geometry={vest}><Fabric map={vestMap} repeat={[3, 1.6]} /></mesh>
        <mesh castShadow position={[0, sashY, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 1.5]}><torusGeometry args={[sash, 0.055, 16, 64]} /><meshStandardMaterial color={nas ? "#b8452f" : "#2b6a78"} roughness={0.85} /></mesh>
        <Arm shoulder={[0.34, nas ? 1.2 : 1.14, 0]} hand={L} side={1} skin={skin} map={robeMap} cuff={nas ? "#e3c98d" : "#d9a441"} mode={modeL} twist={twistL} />
        <Arm shoulder={[-0.34, nas ? 1.2 : 1.14, 0]} hand={R} side={-1} skin={skin} map={robeMap} cuff={nas ? "#e3c98d" : "#d9a441"} mode={modeR} twist={twistR} />
        {children}
        <group position={[0, 1.8, 0.03]} rotation={head}>
          <mesh castShadow receiveShadow scale={nas ? [0.98, 1.04, 0.95] : [1.08, 1.02, 0.98]}><sphereGeometry args={[0.48, 56, 40]} /><Skin color={skin} /></mesh>
          {!nas && <mesh castShadow position={[0, -0.23, 0.06]} scale={[1.05, 0.72, 0.9]}><sphereGeometry args={[0.45, 48, 32]} /><Skin color={skin} /></mesh>}
          {[1, -1].map((s) => (
            <React.Fragment key={s}>
              <mesh castShadow position={[s * (nas ? 0.48 : 0.53), 0, 0]} scale={[0.5, 1, 0.8]}><sphereGeometry args={[0.12, 24, 18]} /><Skin color={skin} /></mesh>
              <mesh position={[s * 0.27, -0.12, 0.33]} scale={[1, 0.85, 0.75]}><sphereGeometry args={[0.15, 28, 20]} /><Skin color={`#${base.clone().lerp(new THREE.Color("#e8684a"), 0.35).getHexString()}`} /></mesh>
              <Eye x={s * 0.165} look={look} lid={s < 0 ? Math.max(lid, wink) : lid} skin={skin} iris={nas ? "#6b3f1c" : "#3f2412"} />
              <mesh castShadow geometry={sweep([[s * 0.06, browY - anger * 0.09, 0.485], [s * 0.17, browY + 0.045 + brow * 0.02, 0.475], [s * 0.3, browY + anger * 0.03, 0.4]], (t) => 0.036 * Math.sin(Math.PI * (0.12 + 0.8 * t)) + 0.008, 14, 12)}><Hair color={hair} /></mesh>
              <mesh castShadow geometry={sweep(nas
                ? [[0.0, -0.13, 0.5], [s * 0.1, -0.15, 0.52], [s * 0.22, -0.2 + smile * 0.05, 0.47], [s * 0.31, -0.25 + smile * 0.09, 0.38]]
                : [[0.0, -0.14, 0.51], [s * 0.13, -0.165, 0.54], [s * 0.28, -0.17 + smile * 0.05, 0.47], [s * 0.37, -0.08 + smile * 0.07, 0.4], [s * 0.36, 0.0 + smile * 0.05, 0.39]], (t) => (nas ? 0.06 : 0.068) * Math.sin(Math.PI * (0.32 + 0.66 * t)) + 0.004, 24, 14)}><Hair color={hair} /></mesh>
            </React.Fragment>
          ))}
          <mesh castShadow position={[0, -0.03, 0.5]} scale={[1, 0.95, 1]}><sphereGeometry args={[nas ? 0.095 : 0.11, 28, 20]} /><Skin color={`#${base.clone().lerp(new THREE.Color("#d8563a"), 0.22).getHexString()}`} /></mesh>
          {nas && <mesh castShadow receiveShadow geometry={geo.beard} position={[0, -0.37 - m * 0.03, 0.13]} scale={[0.43, 0.42, 0.37]}><Hair color={hair} /></mesh>}
          <group position={[0, -0.275 - m * 0.03, nas ? 0.507 : 0.47]} rotation={[0.12, 0, 0]}>
            <mesh scale={[mW * (1 - m * 0.18 + Math.max(0, smile) * 0.15), 0.02 + m * 0.085, 0.035]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#3a0f10" roughness={0.6} /></mesh>
            {m > 0.12 && <mesh position={[0, -m * 0.045, 0.016]} scale={[mW * 0.6, m * 0.036, 0.028]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#d2574d" roughness={0.4} /></mesh>}
            {m > 0.25 && <mesh position={[0, m * 0.058, 0.018]} scale={[mW * 0.62, 0.018, 0.022]}><sphereGeometry args={[1, 24, 12]} /><meshStandardMaterial color="#fff6e6" roughness={0.3} /></mesh>}
          </group>
          {nas ? (
            <group position={[0, 0.435, -0.09]} rotation={[-0.26, 0, 0]} scale={0.92}>
              {([[0, 0.45, 0.17, 0.1, 0.08], [0.17, 0.46, 0.18, -0.12, -0.1], [0.36, 0.4, 0.18, 0.1, 0.12], [0.52, 0.26, 0.17, -0.08, -0.08]] as const).map(([y, r, t, rx, rz]) => (
                <mesh key={y} castShadow receiveShadow position={[0, y, 0]} rotation={[Math.PI / 2 + rx, rz, 0]}><torusGeometry args={[r, t, 24, 72]} /><Fabric map={cloth("turban", "#f6ecd8", "#e6d6b5", "stripe")} repeat={[6, 1]} /></mesh>
              ))}
              <mesh castShadow position={[0, 0.5, 0]} scale={[1, 0.9, 1]}><sphereGeometry args={[0.28, 32, 20]} /><meshStandardMaterial color="#b8452f" roughness={0.8} /></mesh>
            </group>
          ) : (
            <group position={[0, 0.235, -0.03]} rotation={[-0.2, 0, 0]}>
              <mesh castShadow position={[0, -0.05, -0.12]} scale={[1.09, 0.75, 0.98]}><sphereGeometry args={[0.475, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.6]} /><Hair color={hair} /></mesh>
              <mesh castShadow position={[0, 0.2, -0.02]}><cylinderGeometry args={[0.36, 0.45, 0.26, 48]} /><Fabric map={cloth("cap", "#a8283a", "#efc35c", "motif")} repeat={[4, 0.6]} /></mesh>
              <mesh castShadow position={[0, 0.33, -0.02]} scale={[1, 0.35, 1]}><sphereGeometry args={[0.36, 40, 20]} /><meshStandardMaterial color="#a8283a" roughness={0.85} /></mesh>
              <mesh position={[0, 0.09, -0.02]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.45, 0.028, 12, 56]} /><meshStandardMaterial color="#efc35c" roughness={0.6} /></mesh>
            </group>
          )}
        </group>
      </group>
    </group>
  );
};

export const Nasruddin: React.FC<Pose> = (p) => <Person who="nas" {...p} />;
export const Neighbor: React.FC<Pose & { red?: number }> = (p) => <Person who="neighbor" {...p} />;

export const Pot: React.FC<{ position?: V3; rotation?: V3; scale?: number | V3 }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const geo = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(([[0.001, 0], [0.2, 0.0], [0.36, 0.1], [0.42, 0.28], [0.36, 0.46], [0.29, 0.54], [0.35, 0.6], [0.37, 0.61], [0.35, 0.625], [0.27, 0.54], [0.33, 0.45], [0.38, 0.28], [0.32, 0.12], [0.001, 0.05]] as const).map(([r, y]) => new THREE.Vector3(r, y, 0)));
    return new THREE.LatheGeometry(c.getPoints(90).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y)), 64);
  }, []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow geometry={geo}><meshStandardMaterial color="#d9743c" metalness={0.72} roughness={0.34} side={THREE.DoubleSide} /></mesh>
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.42, 0.014, 10, 64]} /><meshStandardMaterial color="#f0b25e" metalness={0.8} roughness={0.3} /></mesh>
      {[1, -1].map((s) => (
        <mesh key={s} castShadow position={[s * 0.41, 0.4, 0]} rotation={[0, 0, s * -0.5]}><torusGeometry args={[0.095, 0.022, 12, 32]} /><meshStandardMaterial color="#8a4a22" metalness={0.8} roughness={0.35} /></mesh>
      ))}
    </group>
  );
};

export const Chicken: React.FC<{ position: V3; yaw?: number; peck?: number; flap?: number; color?: string }> = ({ position, yaw = 0, peck = 0, flap = 0, color = "#f4ead8" }) => (
  <group position={position} rotation={[0, yaw, 0]}>
    {[1, -1].map((s) => <mesh key={s} position={[s * 0.07, 0.07, 0]}><cylinderGeometry args={[0.012, 0.012, 0.16, 8]} /><meshStandardMaterial color="#e08a2a" /></mesh>)}
    <mesh castShadow position={[0, 0.27, 0]} scale={[0.85, 0.9, 1.15]}><sphereGeometry args={[0.18, 32, 24]} /><Hair color={color} /></mesh>
    {[-0.35, 0, 0.35].map((a) => <mesh key={a} castShadow position={[a * 0.12, 0.4, -0.2]} rotation={[-0.7, 0, -a]} scale={[0.35, 1, 0.5]}><sphereGeometry args={[0.13, 20, 14]} /><Hair color="#8b3f22" /></mesh>)}
    {[1, -1].map((s) => <group key={s} position={[s * 0.14, 0.33, 0]} rotation={[0, 0, s * (0.2 + flap * 1.5)]}><mesh castShadow position={[0, -0.07, -0.02]} scale={[0.3, 0.8, 1]}><sphereGeometry args={[0.13, 20, 14]} /><Hair color="#d9b98c" /></mesh></group>)}
    <group position={[0, 0.36, 0.13]} rotation={[peck, 0, 0]}>
      <mesh castShadow position={[0, 0.08, 0.02]}><capsuleGeometry args={[0.075, 0.16, 8, 20]} /><Hair color={color} /></mesh>
      <mesh position={[0, 0.17, 0.11]} rotation={[Math.PI / 2, 0, 0]}><coneGeometry args={[0.03, 0.09, 14]} /><meshStandardMaterial color="#e8982d" /></mesh>
      {[0.05, 0, -0.05].map((z) => <mesh key={z} position={[0, 0.265 - Math.abs(z) * 0.4, z + 0.02]}><sphereGeometry args={[0.032, 14, 10]} /><meshStandardMaterial color="#cc2a24" /></mesh>)}
      <mesh position={[0, 0.1, 0.1]}><sphereGeometry args={[0.028, 14, 10]} /><meshStandardMaterial color="#cc2a24" /></mesh>
      {[1, -1].map((s) => <mesh key={s} position={[s * 0.06, 0.19, 0.055]}><sphereGeometry args={[0.018, 12, 10]} /><meshPhysicalMaterial color="#120805" roughness={0.1} clearcoat={1} /></mesh>)}
    </group>
  </group>
);

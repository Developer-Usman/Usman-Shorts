import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Chicken, sweep, type V3 } from "./Characters";
import { cloth, plaster, rug, sand } from "./textures";

const useBox = (w: number, h: number, d: number, r = 0.06) => useMemo(() => new RoundedBoxGeometry(w, h, d, 4, r), [w, h, d, r]);
const Box: React.FC<{ size: V3; at: V3; rot?: V3; color?: string; map?: THREE.Texture; bump?: THREE.Texture; r?: number; rough?: number }> = ({ size, at, rot = [0, 0, 0], color = "#fff", map, bump, r = 0.05, rough = 0.95 }) => (
  <mesh castShadow receiveShadow position={at} rotation={rot} geometry={useBox(...size, r)}>
    <meshStandardMaterial color={color} map={map ?? null} bumpMap={bump ?? null} bumpScale={1.5} roughness={rough} />
  </mesh>
);

const Env: React.FC<{ level: number }> = ({ level }) => {
  const gl = useThree((s) => s.gl);
  const tex = useMemo(() => new THREE.PMREMGenerator(gl).fromScene(new RoomEnvironment(), 0.04).texture, [gl]);
  const scene = useThree((s) => s.scene);
  scene.environmentIntensity = level;
  return <primitive object={tex} attach="environment" />;
};

const archShape = (w: number, h: number) => {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(-w / 2, h - w / 2);
  s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true);
  s.lineTo(w / 2, 0);
  s.closePath();
  return s;
};

const Door: React.FC<{ at: V3; rot?: V3 }> = ({ at, rot = [0, 0, 0] }) => {
  const [frame, leaf] = useMemo(() => {
    const o = archShape(1.75, 2.85);
    o.holes.push(archShape(1.4, 2.62) as unknown as THREE.Path);
    return [new THREE.ExtrudeGeometry(o, { depth: 0.16, bevelSize: 0.03, bevelThickness: 0.03, curveSegments: 32 }), new THREE.ExtrudeGeometry(archShape(1.42, 2.63), { depth: 0.05, bevelEnabled: false, curveSegments: 32 })];
  }, []);
  return (
    <group position={at} rotation={rot}>
      <mesh castShadow receiveShadow geometry={frame}><meshStandardMaterial color="#e8c990" roughness={0.9} /></mesh>
      <mesh receiveShadow geometry={leaf}><meshStandardMaterial color="#1f7f86" roughness={0.75} /></mesh>
      {[-0.47, -0.16, 0.16, 0.47].map((x) => <Box key={x} size={[0.27, 2.0, 0.05]} at={[x, 1.03, 0.07]} color={x === -0.16 || x === 0.47 ? "#278f95" : "#1b747b"} r={0.02} rough={0.7} />)}
      {[0.5, 1.65].map((y) => <Box key={y} size={[1.3, 0.12, 0.05]} at={[0, y, 0.11]} color="#5b341c" r={0.02} />)}
      {[0.5, 1.65].map((y) => [-0.5, -0.25, 0, 0.25, 0.5].map((x) => <mesh key={`${x}${y}`} position={[x, y, 0.145]}><sphereGeometry args={[0.025, 12, 10]} /><meshStandardMaterial color="#e0a94c" metalness={0.8} roughness={0.35} /></mesh>))}
      <mesh castShadow position={[0.45, 1.1, 0.14]}><torusGeometry args={[0.08, 0.018, 12, 28]} /><meshStandardMaterial color="#e0a94c" metalness={0.8} roughness={0.35} /></mesh>
    </group>
  );
};

const Jar: React.FC<{ at: V3; s?: number; color?: string }> = ({ at, s = 1, color = "#b5673a" }) => {
  const g = useMemo(() => new THREE.LatheGeometry(new THREE.SplineCurve([[0.14, 0], [0.27, 0.2], [0.31, 0.45], [0.2, 0.72], [0.13, 0.82], [0.18, 0.9], [0.13, 0.9]].map(([a, b]) => new THREE.Vector2(a, b))).getPoints(40), 40), []);
  return <mesh castShadow receiveShadow geometry={g} position={at} scale={s}><meshStandardMaterial color={color} roughness={0.8} side={THREE.DoubleSide} /></mesh>;
};

const Palm: React.FC<{ at: V3; f: number }> = ({ at, f }) => {
  const [trunk, leaf] = useMemo(() => {
    const t = sweep([[0, 0, 0], [0.12, 1.5, 0], [0.05, 3, 0], [0.25, 4.4, 0]], (k) => 0.2 - 0.07 * k + 0.018 * Math.sin(k * 90), 90, 14);
    const l = new THREE.PlaneGeometry(0.62, 2.1, 12, 24);
    const p = l.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) + 1.05, k = y / 2.1;
      const saw = 0.72 + 0.28 * Math.abs(Math.sin(k * 40));
      p.setXYZ(i, x * Math.sin(Math.PI * (0.08 + 0.9 * k)) * saw, 0.5 * Math.sin(k * 2.4) - k * k * 1.15 - Math.abs(x) * 0.6, y * 0.86);
    }
    l.computeVertexNormals();
    return [t, l];
  }, []);
  return (
    <group position={at}>
      <mesh castShadow geometry={trunk}><meshStandardMaterial color="#8d6238" roughness={0.95} /></mesh>
      {Array.from({ length: 13 }, (_, i) => (
        <mesh key={i} castShadow geometry={leaf} position={[0.25, 4.4, 0]} rotation={[(i % 3) * 0.16 - 0.2 + Math.sin(f * 0.05 + i) * 0.035, (i / 13) * Math.PI * 2, 0, "YXZ"]}><meshStandardMaterial color={["#5d8f38", "#78a63f", "#477a33"][i % 3]} roughness={0.75} side={THREE.DoubleSide} /></mesh>
      ))}
    </group>
  );
};

export const World: React.FC<{ f: number; dusk?: boolean; cluck?: number; chickens?: boolean }> = ({ f, dusk = false, cluck = 0, chickens = true }) => {
  const wall = plaster("wall", "#e0b67c"), wallB = plaster("wall", "#e0b67c", true), wall2 = plaster("side", "#d6a468");
  const ground = useMemo(() => { const t = sand().clone(); t.repeat.set(5, 5); t.needsUpdate = true; return t; }, []);
  const rugTex = rug();
  return (
    <>
      <Env level={dusk ? 0.16 : 0.26} />
      <color attach="background" args={[dusk ? "#f0a765" : "#79b9de"]} />
      <fog attach="fog" args={[dusk ? "#eaa569" : "#e9d3ab", 9, 34]} />
      <hemisphereLight args={[dusk ? "#d98a78" : "#cfe6ff", "#b9834a", dusk ? 0.5 : 0.7]} />
      <directionalLight castShadow position={dusk ? [-6, 4.2, 4] : [-4.5, 7.5, 5]} intensity={dusk ? 2.9 : 3.1} color={dusk ? "#ff9048" : "#ffdfae"} shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={5}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.1, 26]} />
      </directionalLight>
      <directionalLight position={[5, 3, -3]} intensity={0.9} color={dusk ? "#8fa6ff" : "#ffe6c0"} />

      <mesh position={[0, 6, -22]}><planeGeometry args={[70, 34]} /><shaderMaterial fog={false} uniforms={{ a: { value: new THREE.Color(dusk ? "#5a6fa8" : "#2f86c6") }, b: { value: new THREE.Color(dusk ? "#ffb264" : "#cfe7ee") } }} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader={"uniform vec3 a;uniform vec3 b;varying vec2 u;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.32,.85,u.y)),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"} /></mesh>
      {[[-6, 8.6, 1.5], [2.5, 10, 1.9], [8, 8, 1.3]].map(([x, y, s], i) => (
        <group key={i} position={[x + f * 0.004, y, -20]} scale={s}>{[[-1, 0, 0.6], [-0.3, 0.25, 0.8], [0.5, 0.15, 0.7], [1.15, -0.05, 0.5]].map(([a, b, r]) => <mesh key={a} position={[a, b, 0]} scale={[1.2, 0.7, 0.4]}><sphereGeometry args={[r, 24, 16]} /><meshStandardMaterial color={dusk ? "#ffd3a4" : "#fff"} emissive={dusk ? "#c97840" : "#9fb4c4"} emissiveIntensity={0.5} roughness={1} fog={false} /></mesh>)}</group>
      ))}

      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[40, 40]} /><meshStandardMaterial map={ground} roughness={1} /></mesh>
      <mesh receiveShadow position={[0.1, 0.018, 0.5]} rotation={[-Math.PI / 2, 0, Math.PI / 2 + 0.06]}><planeGeometry args={[2.5, 4.1]} /><meshStandardMaterial map={rugTex} roughness={0.95} /></mesh>

      {/* the neighbor's house */}
      <Box size={[9, 3.7, 0.5]} at={[0, 1.85, -2.6]} map={wall} bump={wallB} r={0.12} />
      <Box size={[9.2, 0.24, 0.7]} at={[0, 3.74, -2.6]} color="#e9c48c" r={0.1} />
      {[-3.6, -2.9, -2.2, -1.5, -0.8, -0.1, 0.6, 1.3, 2.0, 2.7, 3.4].map((x) => <mesh key={x} castShadow position={[x, 3.35, -2.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.075, 0.085, 0.55, 16]} /><meshStandardMaterial color="#6d4324" roughness={0.9} /></mesh>)}
      <Door at={[1.35, 0, -2.36]} />
      {/* window with shutters */}
      <group position={[-1.35, 1.75, -2.33]}>
        <Box size={[1.0, 1.15, 0.12]} at={[0, 0, 0]} color="#5b341c" r={0.04} />
        <Box size={[0.8, 0.95, 0.1]} at={[0, 0, 0.03]} color="#2a1810" r={0.02} />
        {[-0.2, 0, 0.2].map((x) => <Box key={x} size={[0.035, 0.95, 0.04]} at={[x, 0, 0.09]} color="#7a4a28" r={0.01} />)}
        {[1, -1].map((s) => <Box key={s} size={[0.44, 1.05, 0.06]} at={[s * 0.72, 0, 0.13]} rot={[0, s * -0.35, 0]} color="#1f7f86" r={0.02} />)}
        <Box size={[1.35, 0.1, 0.34]} at={[0, -0.64, 0.12]} color="#7a4a28" r={0.03} />
        {[-0.4, 0, 0.4].map((x, i) => <group key={x} position={[x, -0.47, 0.16]}><mesh castShadow><cylinderGeometry args={[0.11, 0.08, 0.2, 20]} /><meshStandardMaterial color="#b5673a" roughness={0.8} /></mesh>{Array.from({ length: 9 }, (_, k) => <mesh key={k} castShadow position={[(random(`a${i}${k}`) - 0.5) * 0.24, 0.14 + random(`b${i}${k}`) * 0.18, (random(`c${i}${k}`) - 0.5) * 0.2]}><sphereGeometry args={[0.055, 12, 10]} /><meshStandardMaterial color={k % 3 ? "#5c8f3a" : ["#e0476a", "#f2b33d", "#e0476a"][i]} roughness={0.8} /></mesh>)}</group>)}
      </group>
      {/* striped awning over the door */}
      <group position={[1.35, 3.12, -1.75]} rotation={[0.42, 0, 0]}>
        <mesh castShadow receiveShadow rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.3, 1.25, 1, 1]} /><meshStandardMaterial map={cloth("awning", "#f3e2bd", "#c2402f", "stripe")} roughness={0.9} side={THREE.DoubleSide} /></mesh>
        {Array.from({ length: 9 }, (_, i) => <mesh key={i} castShadow position={[-1.02 + i * 0.255, -0.06, 0.62]}><circleGeometry args={[0.128, 20, Math.PI, Math.PI]} /><meshStandardMaterial color={i % 2 ? "#f3e2bd" : "#c2402f"} side={THREE.DoubleSide} roughness={0.9} /></mesh>)}
      </group>
      {/* side house and lane */}
      <group position={[-4.3, 0, 0.2]} rotation={[0, 0.25, 0]}>
        <Box size={[0.6, 4.6, 6]} at={[0, 2.3, 0]} map={wall2} bump={wallB} r={0.12} />
        <Box size={[0.3, 1.1, 0.8]} at={[0.24, 2.7, 0.2]} color="#3b2214" r={0.05} />
      </group>
      <group position={[4.5, 0, 0.4]} rotation={[0, -0.25, 0]}><Box size={[0.6, 2.4, 6]} at={[0, 1.2, 0]} map={wall2} bump={wallB} r={0.12} /></group>
      <Box size={[4, 6.4, 3]} at={[-5, 3.2, -7]} map={wall2} r={0.15} />
      <Box size={[3.4, 5.6, 3]} at={[4.6, 2.8, -7.5]} map={wall} r={0.15} />
      <mesh position={[4.6, 5.6, -7.5]}><sphereGeometry args={[1.35, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2c8f93" roughness={0.45} /></mesh>
      <Palm at={[-1.9, 0, -5]} f={f} />
      <Palm at={[2.6, -0.6, -5.4]} f={f + 40} />

      <Jar at={[-0.35, 0, -2.0]} s={1.05} />
      <Jar at={[-2.5, 0, -1.95]} s={1.3} color="#a5572f" />
      <Jar at={[-2.95, 0, -1.4]} s={0.8} color="#c98350" />
      <Jar at={[2.75, 0, -1.9]} s={1.15} color="#a5572f" />
      {/* woven basket of oranges */}
      <group position={[3.0, 0, -1.0]}><mesh castShadow position={[0, 0.17, 0]}><cylinderGeometry args={[0.36, 0.27, 0.34, 32]} /><meshStandardMaterial map={cloth("basket", "#c58b45", "#8e5a26", "stripe")} roughness={0.95} /></mesh>{Array.from({ length: 11 }, (_, i) => <mesh key={i} castShadow position={[Math.cos(i * 2.4) * 0.07 * Math.sqrt(i), 0.4 + (i < 4 ? 0.07 : 0), Math.sin(i * 2.4) * 0.07 * Math.sqrt(i)]}><sphereGeometry args={[0.095, 20, 14]} /><meshStandardMaterial color="#ee8a21" roughness={0.6} /></mesh>)}</group>
      {/* bunting-like washing line */}
      {[-3.1, -2.5].map((x, i) => <mesh key={x} castShadow position={[x, 2.75, -1.95]} rotation={[Math.sin(f * 0.07 + i) * 0.07, 0, 0]}><planeGeometry args={[0.5, 0.75]} /><meshStandardMaterial color={["#d9603b", "#f0d9a4", "#d9603b"][i]} side={THREE.DoubleSide} roughness={0.9} /></mesh>)}
      {chickens && <>
        <Chicken position={[-1.75, Math.abs(Math.sin(cluck * Math.PI)) * 0.55, -1.0]} yaw={0.9 + Math.sin(f * 0.03) * 0.3} peck={cluck ? 0 : Math.max(0, Math.sin(f * 0.22)) * 1.1} flap={cluck ? Math.abs(Math.sin(f * 1.5)) : 0} />
        <Chicken position={[2.35, 0, -0.75]} yaw={-1 + Math.sin(f * 0.04) * 0.4} peck={Math.max(0, Math.sin(f * 0.19 + 2)) * 1.1} color="#c9793f" />
      </>}
    </>
  );
};

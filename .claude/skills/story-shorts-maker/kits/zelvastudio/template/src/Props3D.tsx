import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { Cel, Ink, Toon, ToonBox } from "./cel";

const bodyGeo = new THREE.LatheGeometry(
  [
    [0, -2.6], [0.45, -2.6], [0.62, -2.2], [0.62, 1.1], [0.55, 1.7], [0.34, 2.4], [0.12, 2.85], [0, 2.95],
  ].map(([x, y]) => new THREE.Vector2(x, y)),
  28,
);
const bandGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.42, 28);
const noseGeo = new THREE.LatheGeometry(
  [[0.6, 1.3], [0.57, 1.72], [0.36, 2.42], [0.14, 2.88], [0, 2.99]].map(([x, y]) => new THREE.Vector2(x, y)),
  28,
);
const flameGeo = new THREE.LatheGeometry(
  [[0, -4.2], [0.18, -2.4], [0.46, -0.9], [0.42, -0.2], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)),
  18,
);
const ball = new THREE.SphereGeometry(1, 22, 16);

export const Missile: React.FC<{ frame: number; seed: number; roll?: number }> = ({ frame, seed, roll = 0 }) => {
  const f = 0.85 + random(`fl${seed}${Math.floor(frame / 2)}`) * 0.45;
  return (
    <group rotation={[0, roll, 0]}>
      <Toon geo={bodyGeo} lit="#ffe9cf" shade="#5b4bb5" ink={0.075} />
      <Toon geo={bandGeo} lit="#f0503c" shade="#7a1f6b" ink={0.03} position={[0, 0.6, 0]} />
      <Toon geo={bandGeo} lit="#2b2368" shade="#1a1444" ink={0.03} position={[0, -1.5, 0]} />
      <Toon geo={noseGeo} lit="#f0503c" shade="#7a1f6b" ink={0.05} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI) / 2 + 0.6, 0]}>
          <ToonBox size={[0.75, 1.15, 0.09]} position={[0.9, -2.2, 0]} rotation={[0, 0, 0.32]} lit="#f0503c" shade="#7a1f6b" ink={0.04} />
        </group>
      ))}
      <group position={[0, -2.55, 0]} scale={[1.05, f, 1.05]}>
        <mesh geometry={flameGeo}>
          <Ink width={0.16} color="#ff8a3a" />
        </mesh>
        <mesh geometry={flameGeo} scale={[0.7, 0.75, 0.7]}>
          <meshBasicMaterial color="#ffe27a" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

/** Rolling sea of cartoon clouds, travelling toward the camera. */
export const CloudSea: React.FC<{
  travel: number; y: number; lit: string; shade: string; rows?: number; seed?: string; light?: [number, number, number];
}> = ({ travel, y, lit, shade, rows = 12, seed = "c", light = [-0.35, 0.75, -0.1] }) => {
  const puffs = useMemo(
    () =>
      new Array(rows * 9).fill(0).map((_, i) => {
        const row = Math.floor(i / 9);
        return {
          x: ((i % 9) - 4) * 4.6 + (random(seed + "x" + i) - 0.5) * 3.4,
          z0: row * 5.2 + random(seed + "z" + i) * 3,
          y: (random(seed + "y" + i) - 0.5) * 1.5,
          r: 2.1 + random(seed + "r" + i) * 1.9,
        };
      }),
    [rows, seed],
  );
  const depth = rows * 5.2;
  return (
    <group position={[0, y, 0]}>
      {puffs.map((p, i) => {
        const z = -(((p.z0 - travel) % depth) + depth) % depth - 5;
        return (
          <group key={i} position={[p.x, p.y, z]} scale={[p.r * 1.25, p.r * 0.85, p.r]}>
            <mesh geometry={ball}>
              <Ink width={0.045} color="#2a1a5e" />
            </mesh>
            <mesh geometry={ball}>
              <Cel lit={lit} shade={shade} light={light} edge={0.32} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

const dishGeo = new THREE.SphereGeometry(1.1, 26, 10, 0, Math.PI * 2, 0, 1.1);
const tubeGeo = new THREE.CylinderGeometry(0.75, 0.75, 2.3, 24);
export const Satellite: React.FC = () => (
  <group>
    <Toon geo={tubeGeo} lit="#ffd9a8" shade="#4a3aa0" ink={0.07} />
    <Toon geo={bandGeo} lit="#f0503c" shade="#7a1f6b" ink={0.04} scale={1.22} position={[0, 0.65, 0]} />
    <Toon geo={dishGeo} lit="#fff2dd" shade="#7a67c9" ink={0.06} position={[0, -2.2, 0]} />
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 2.7, 0, 0]} rotation={[0.35, 0, 0]}>
        <ToonBox size={[3.4, 1.5, 0.12]} lit="#3f63e0" shade="#26217a" ink={0.05} />
        {[-1.1, 0, 1.1].map((x) => (
          <mesh key={x} position={[x, 0, 0.08]}>
            <boxGeometry args={[0.07, 1.5, 0.03]} />
            <meshBasicMaterial color="#120a1c" toneMapped={false} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.08]}>
          <boxGeometry args={[3.4, 0.07, 0.03]} />
          <meshBasicMaterial color="#120a1c" toneMapped={false} />
        </mesh>
      </group>
    ))}
  </group>
);

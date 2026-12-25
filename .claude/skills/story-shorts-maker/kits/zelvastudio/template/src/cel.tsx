import React, { useMemo } from "react";
import * as THREE from "three";

// Flat two-tone "ink and paint" shading: one lit colour, one shadow colour.
export const Cel: React.FC<{ lit: string; shade: string; light?: [number, number, number]; edge?: number }> = ({
  lit,
  shade,
  light = [-0.6, 0.55, 0.6],
  edge = 0.05,
}) => {
  const key = light.join();
  const args = useMemo<[THREE.ShaderMaterialParameters]>(
    () => [
      {
        uniforms: {
          lit: { value: new THREE.Color(lit) },
          shade: { value: new THREE.Color(shade) },
          dir: { value: new THREE.Vector3(...light).normalize() },
          edge: { value: edge },
        },
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 lit; uniform vec3 shade; uniform vec3 dir; uniform float edge; varying vec3 vN;
          void main(){ gl_FragColor = vec4(dot(normalize(vN),dir) > edge ? lit : shade, 1.0);
          #include <colorspace_fragment>
          }`,
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lit, shade, key, edge],
  );
  return <shaderMaterial key={args[0] as unknown as string} args={args} />;
};

export const Ink: React.FC<{ width?: number; color?: string }> = ({ width = 0.07, color = "#120a1c" }) => {
  const args = useMemo<[THREE.ShaderMaterialParameters]>(
    () => [
      {
        side: THREE.BackSide,
        uniforms: { w: { value: width }, c: { value: new THREE.Color(color) } },
        vertexShader: `uniform float w; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normalize(normal) * w,1.0); }`,
        fragmentShader: `uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.0);
          #include <colorspace_fragment>
          }`,
      },
    ],
    [width, color],
  );
  return <shaderMaterial args={args} />;
};

/** A mesh drawn twice: an ink hull, then the flat colours. */
export const Toon: React.FC<{
  geo: THREE.BufferGeometry;
  lit: string;
  shade: string;
  ink?: number;
  light?: [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
}> = ({ geo, lit, shade, ink = 0.07, light, ...rest }) => (
  <group {...rest}>
    <mesh geometry={geo}>
      <Ink width={ink} />
    </mesh>
    <mesh geometry={geo}>
      <Cel lit={lit} shade={shade} light={light} />
    </mesh>
  </group>
);

// Soft-cornered box so the ink hull has no gaps at the corners.
export const roundBox = (w: number, h: number, d: number) => {
  const g = new THREE.BoxGeometry(w, h, d);
  const p = g.attributes.position;
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3(Math.sign(p.getX(i)), Math.sign(p.getY(i)), Math.sign(p.getZ(i))).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
};
const flat = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

/** Box with crisp faces and a closed ink outline. */
export const ToonBox: React.FC<{
  size: [number, number, number];
  lit: string;
  shade: string;
  ink?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}> = ({ size, lit, shade, ink = 0.06, ...rest }) => {
  const [hull, face] = useMemo(() => [roundBox(...size), flat(...size)], [size]);
  return (
    <group {...rest}>
      <mesh geometry={hull}>
        <Ink width={ink * 1.7} />
      </mesh>
      <mesh geometry={face}>
        <Cel lit={lit} shade={shade} />
      </mesh>
    </group>
  );
};

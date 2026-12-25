import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";

export type V3 = [number, number, number];
export type CamT = { pos: V3; look: V3; fov?: number; roll?: number };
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
export const useT = (start: number) => { const { fps } = useVideoConfig(); return (useCurrentFrame() + start) / fps; };
/** The hill rises towards the viewer. */
export const SLOPE = 0.2;
export const hill = (z: number) => z * SLOPE;
const aim = (cam: THREE.PerspectiveCamera, c: CamT) => { cam.position.set(...c.pos); cam.up.set(Math.sin(c.roll ?? 0), Math.cos(c.roll ?? 0), 0); cam.lookAt(...c.look); cam.updateMatrixWorld(); };
/** Screen position and pixels-per-unit of a world point. */
export const project = (c: CamT, p: V3) => {
  const cam = new THREE.PerspectiveCamera(c.fov ?? 45, W / H, 0.1, 200);
  aim(cam, c);
  cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
  const depth = -new THREE.Vector3(...p).applyMatrix4(cam.matrixWorldInverse).z;
  const v = new THREE.Vector3(...p).project(cam);
  return { x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, ppu: H / (2 * Math.tan(((c.fov ?? 45) * Math.PI) / 360) * depth) };
};
const Aim: React.FC<{ cam: CamT }> = ({ cam }) => { const camera = useThree((s) => s.camera); aim(camera as THREE.PerspectiveCamera, cam); return null; };
export const Layer: React.FC<{ cam: CamT; children: React.ReactNode }> = ({ cam, children }) => (
  <ThreeCanvas width={W} height={H} flat linear camera={{ fov: cam.fov ?? 45, near: 0.1, far: 200 }} style={{ position: "absolute" }}><Aim cam={cam} />{children}</ThreeCanvas>
);

const NOISE = `float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+17.1;a*=.5;}return s;}`;
type U = Record<string, number | THREE.Vector3>;
const Shader: React.FC<{ vert: string; frag: string; u: U; add?: boolean; solid?: boolean }> = ({ vert, frag, u, add, solid }) => {
  const m = useMemo(() => new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: NOISE + frag, uniforms: Object.fromEntries(Object.keys(u).map((k) => [k, { value: u[k] }])), transparent: !solid, depthWrite: !!solid, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }), []); // eslint-disable-line react-hooks/exhaustive-deps
  for (const k of Object.keys(u)) m.uniforms[k].value = u[k];
  return <primitive object={m} attach="material" />;
};
const UV = "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";

/** Smoke-filled sky. day 0 = burning night, 1 = cold morning after. */
export const Sky: React.FC<{ t: number; day?: number }> = ({ t, day = 0 }) => (
  <mesh position={[0, 14, -48]} renderOrder={-5}><planeGeometry args={[130, 80]} />
    <Shader solid vert={UV} u={{ t, day }} frag={`varying vec2 u;uniform float t,day;void main(){vec2 p=u*vec2(9.,6.);float s=fb(p+vec2(t*.12,-t*.3)+fb(p*1.4-t*.15)*1.3);
      float low=(1.-smoothstep(.3,.75,u.y));vec3 n=mix(vec3(.035,.02,.05),vec3(.95,.27,.05),low*smoothstep(.25,.75,s));n=mix(n,vec3(.05,.025,.045),smoothstep(.45,.8,s)*.8);
      vec3 d=mix(vec3(.30,.50,.80),vec3(1.,.74,.45),(1.-smoothstep(.3,.62,u.y)));d=mix(d,vec3(.52,.53,.66),smoothstep(.4,.75,s)*.6);float r1=.335+.10*fb(vec2(u.x*7.,3.)),r2=.275+.09*fb(vec2(u.x*11.,8.));d=mix(d,vec3(.62,.52,.62),(1.-smoothstep(-.002,.002,u.y-r1)));d=mix(d,vec3(.40,.36,.50),(1.-smoothstep(-.002,.002,u.y-r2)));gl_FragColor=vec4(mix(n,d,day),1.);}`} /></mesh>
);
/** burn = radius of the black patch around `c`; fire = z of the big fire front (for its light); day as in Sky. */
export type Hill = { t: number; burn?: number; c?: [number, number]; fire?: number; day?: number };
const BURN = `uniform float t,burn,fire,day;uniform vec3 c;float black(vec2 p){float d=length(p-c.xy);return 1.-smoothstep(-.1,.35,d-burn+(fb(p*1.6)-.5)*1.1);}
 vec3 lit(vec3 k,vec2 p){float g=1.7/(1.+max(0.,p.y-fire)*.16)*smoothstep(-30.,-9.,p.y-fire);float fl=.88+.12*sin(t*17.)*sin(t*11.3);return mix(k*(vec3(.16,.13,.28)+vec3(1.5,.62,.2)*g*fl),k*vec3(1.35,1.18,1.12),day);}`;
const hillU = ({ t, burn = 0, c = [0, 0], fire = -12, day = 0 }: Hill): U => ({ t, burn, fire, day, c: new THREE.Vector3(c[0], c[1], 0) });
const BLADES = 15000;
export const Ground: React.FC<Hill> = (p) => {
  const blades = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-0.035, 0, 0, 0.035, 0, 0, 0, 1, 0]), 3));
    const m = new THREE.InstancedMesh(g, undefined, BLADES), o = new THREE.Object3D();
    for (let i = 0; i < BLADES; i++) {
      const near = i % 3 > 0, x = (random("gx" + i) - 0.5) * (near ? 14 : 44), z = near ? 9 - random("gz" + i) * 15 : 6 - random("gz" + i) * 34;
      o.position.set(x, hill(z), z); o.rotation.set(0, (random("gr" + i) - 0.5) * 1.6, 0); o.scale.set(1.1, 0.32 + random("gs" + i) * 0.5, 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    }
    m.frustumCulled = false;
    return m;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2 - Math.atan(SLOPE), 0, 0]} position={[0, hill(-15), -15]}><planeGeometry args={[110, 66]} />
        <Shader solid u={hillU(p)} vert="varying vec2 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xz;gl_Position=projectionMatrix*viewMatrix*q;}" frag={`varying vec2 w;${BURN}void main(){float n=fb(w*2.2),b=black(w);vec3 k=mix(vec3(.34,.25,.10),vec3(.62,.47,.20),n);vec3 a=mix(vec3(.03,.03,.04),vec3(.15,.14,.16),fb(w*4.))*(1.+day*2.1);
          vec3 o=lit(mix(k,a,b),w);float e=smoothstep(.68,.82,fb(w*5.+vec2(0.,t*.12)))*b*(1.-day);o=mix(o,o*vec3(.55,.6,.8),b*(1.-day));o+=vec3(1.,.28,.03)*e*.8;gl_FragColor=vec4(o,1.);}`} /></mesh>
      <primitive object={blades}><Shader solid u={hillU(p)} vert={`varying vec2 w;varying float h;${NOISE}${BURN}void main(){vec4 o=instanceMatrix*vec4(0.,0.,0.,1.);w=o.xz;h=position.y;vec4 q=instanceMatrix*vec4(position,1.);float b=black(w);float keep=(1.-b*.97)*smoothstep(2.6,4.2,distance(cameraPosition,o.xyz));q.y=mix(o.y,q.y,keep);q.x+=h*h*(.16*sin(t*5.+o.x*1.3+o.z)+.12)*(1.-b);gl_Position=projectionMatrix*viewMatrix*modelMatrix*q;}`} frag={`varying vec2 w;varying float h;${BURN}void main(){vec3 k=mix(vec3(.26,.18,.07),vec3(.98,.74,.32),h);k=mix(k,vec3(.05),black(w));gl_FragColor=vec4(lit(k,w),1.);}`} /></primitive>
    </group>
  );
};
/** One sheet of flames, standing on `at`. */
export const Flame: React.FC<{ at: V3; w: number; h: number; t: number; seed?: number; power?: number; ry?: number }> = ({ at, w, h, t, seed = 0, power = 1, ry = 0 }) => (power <= 0.02 ? null : (
  <mesh position={[at[0], at[1] + h / 2 - 0.12 * h, at[2]]} rotation={[0, ry, 0]} renderOrder={2 + at[2] * 0.01}><planeGeometry args={[w, h]} />
    <Shader vert={UV} u={{ t, seed, power, r: w / h }} frag={`varying vec2 u;uniform float t,seed,power,r;void main(){vec2 p=vec2(u.x*r*3.4+seed*7.3,u.y*1.7-t*1.7);float n=fb(p+vec2(fb(p*1.3+seed)*1.1,0.));
      float m=min(.5/r,.34),edge=smoothstep(0.,m,u.x)*smoothstep(0.,m,1.-u.x);float f=(n*1.75+.55-u.y*1.95/power)*edge-(1.-edge)*.5-(1.-smoothstep(0.,.16,u.y))*(1.1-n*.6)-smoothstep(.72,1.,u.y)*.9;
      vec3 k=mix(vec3(.55,.04,.01),vec3(1.,.33,.02),smoothstep(.05,.32,f));k=mix(k,vec3(1.,.72,.12),smoothstep(.3,.6,f));k=mix(k,vec3(1.,.97,.68),smoothstep(.62,1.,f));gl_FragColor=vec4(k,smoothstep(.02,.2,f));}`} /></mesh>
));
/** The big front: three ragged rows of fire. */
export const Front: React.FC<{ z: number; h: number; t: number }> = ({ z, h, t }) => <>{[0, 1, 2].map((r) => [-3, -2, -1, 0, 1, 2, 3].map((i) => { const zz = z - 3 + r * 1.6; return <Flame key={r + "/" + i} at={[i * 5.6 + r * 1.9, hill(zz) - 0.3, zz]} w={9.5} h={h * (1.15 - r * 0.24) * (0.85 + random("fh" + r + i) * 0.4)} t={t + i} seed={i + r * 5 + 11} />; }))}</>;
/** Flames standing on the edge of the burnt patch. */
export const Ring: React.FC<{ c: [number, number]; r: number; h: number; t: number; power?: number; from?: number; to?: number }> = ({ c, r, h, t, power = 1, from = 0, to = 1 }) => {
  const n = Math.max(5, Math.round(r * 5.5));
  return <>{Array.from({ length: n }, (_, i) => { const a = (from + ((to - from) * (i + 0.5)) / n) * Math.PI * 2, z = c[1] - Math.sin(a) * r; return <Flame key={i} at={[c[0] + Math.cos(a) * r, hill(z), z]} w={Math.max(0.5, h * 0.95)} h={h * (0.75 + random("rh" + i) * 0.5)} t={t * 1.25 + i} seed={i + 40} power={power} />; })}</>;
};
export const Trees: React.FC<{ day?: number; burnt?: boolean }> = ({ day = 0, burnt }) => (
  <>{Array.from({ length: 26 }, (_, i) => {
    const x = (random("tx" + i) - 0.5) * (burnt ? 26 : 62), z = burnt ? -7 - random("tz" + i) * 14 : -21 - random("tz" + i) * 18, s = (burnt ? 5 : 3.4) + random("ts" + i) * 4, k = day ? "#1d1a26" : "#120a10";
    return <group key={i} position={[x, hill(z), z]}><mesh position={[0, s * 0.5, 0]}><cylinderGeometry args={[0.05, 0.16, s, 6]} /><meshBasicMaterial color={k} /></mesh>
      {burnt ? [0.4, 0.58, 0.74].map((h, j) => <mesh key={j} position={[(j % 2 ? -1 : 1) * s * 0.06, s * (h + 0.04), 0]} rotation={[0, 0, j % 2 ? 0.95 : -0.95]}><cylinderGeometry args={[0.012, 0.05, s * 0.15, 5]} /><meshBasicMaterial color={k} /></mesh>)
        : [0, 1, 2].map((j) => <mesh key={j} position={[0, s * (0.42 + j * 0.24), 0]}><coneGeometry args={[s * (0.24 - j * 0.055), s * 0.42, 9]} /><meshBasicMaterial color={k} /></mesh>)}</group>;
  })}</>
);
/** Thirteen plain crosses stand on the real hillside. */
export const Crosses: React.FC = () => (
  <>{Array.from({ length: 13 }, (_, i) => {
    const z = 1.6 - Math.floor(i / 3) * 2.3 - random("cz" + i) * 0.8, x = [-1.3, 0.05, 1.35][i % 3] * (1 + Math.floor(i / 3) * 0.3) + (random("cx" + i) - 0.5) * 0.4;
    return <group key={i} position={[x, hill(z), z]} rotation={[0, (random("ca" + i) - 0.5) * 0.4, (random("cb" + i) - 0.5) * 0.09]}>
      <mesh position={[0, 0.6, 0]}><boxGeometry args={[0.13, 1.25, 0.11]} /><meshBasicMaterial color="#f1eef2" /></mesh><mesh position={[0, 0.84, 0]}><boxGeometry args={[0.68, 0.13, 0.115]} /><meshBasicMaterial color="#dcd8e2" /></mesh>
      <mesh position={[0.068, 0.6, 0.002]}><boxGeometry args={[0.012, 1.25, 0.112]} /><meshBasicMaterial color="#8c8aa0" /></mesh></group>;
  })}</>
);

import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { CloudSea, Missile, Satellite } from "./Props3D";
import { ToonBox } from "./cel";
import { Mouth, OfficerBack, OfficerFront } from "./Officer";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const io = Easing.bezier(0.6, 0, 0.25, 1);
const out = Easing.bezier(0.16, 1, 0.3, 1);
const Y = new THREE.Vector3(0, 1, 0);

/** Sets the camera from the frame; nothing moves by itself. */
const Cam: React.FC<{ pos: [number, number, number]; look: [number, number, number]; roll?: number }> = ({ pos, look, roll = 0 }) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...pos);
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(...look);
  camera.updateMatrixWorld();
  return null;
};

const Canvas3D: React.FC<{ children: React.ReactNode; fov?: number; style?: React.CSSProperties }> = ({ children, fov = 55, style }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} flat camera={{ fov, near: 0.1, far: 300, position: [0, 0, 0] }} style={{ position: "absolute", ...style }}>
      {children}
    </ThreeCanvas>
  );
};

/** Hand-drawn wobble: the ink line changes slightly every 3 frames. */
export const Boil: React.FC<{ id: string; amount?: number; children: React.ReactNode }> = ({ id, amount = 7, children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ filter: `url(#${id})`, scale: "1.03" }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={Math.floor(frame / 3) % 5} />
          <feDisplacementMap in="SourceGraphic" scale={amount} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {children}
    </AbsoluteFill>
  );
};

const shake = (frame: number, amt: number, s = "s") =>
  `${(random(s + "x" + frame) - 0.5) * amt}px ${(random(s + "y" + frame) - 0.5) * amt}px`;

/* ---------- 1. Five missiles ---------- */
export const MissileScene: React.FC = () => {
  const frame = useCurrentFrame();
  const dir = useMemo(() => new THREE.Vector3(-0.16, -0.2, 1).normalize(), []);
  const q = useMemo(() => new THREE.Quaternion().setFromUnitVectors(Y, dir), [dir]);
  const s = interpolate(frame, [0, 30, 45], [4, 14, 20.5], { ...clamp, easing: Easing.linear });
  const bases: [number, number, number][] = [
    [2.6, 2.2, -21], [-1.7, 5.6, -25], [5.6, 6.6, -28], [0.8, 10.4, -33], [8.4, 11.4, -36],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#4a3fc4 0%, #b765b8 34%, #ff9a6b 58%, #ffc27a 72%)", translate: shake(frame, interpolate(frame, [20, 42], [5, 34], clamp)) }}>
      <div style={{ position: "absolute", left: 90, top: 610, width: 620, height: 620, borderRadius: 999, background: "#ffe08a" }} />
      <Boil id="b1">
        <Canvas3D>
          <Cam pos={[interpolate(frame, [0, 45], [-1.6, 0.6], clamp), interpolate(frame, [0, 45], [1.6, -0.6], clamp), 0]} look={[0, interpolate(frame, [0, 45], [1.6, 0.4], clamp), -20]} roll={interpolate(frame, [0, 45], [-0.13, 0.12], clamp)} />
          <CloudSea travel={frame * 0.55} y={-8.2} lit="#ffb184" shade="#5146b8" rows={13} />
          {bases.map((b, i) => {
            const k = s * (1 - i * 0.03);
            const p = b.map((v, j) => v + dir.getComponent(j) * k) as [number, number, number];
            return (
              <group key={i} position={[p[0] + Math.sin(frame / 5 + i) * 0.12, p[1] + Math.cos(frame / 4 + i * 2) * 0.12, p[2]]} quaternion={q}>
                <Missile frame={frame} seed={i} roll={frame * 0.03 + i} />
              </group>
            );
          })}
        </Canvas3D>
      </Boil>
      <AbsoluteFill style={{ background: "#120a1c", opacity: interpolate(frame, [41, 44], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

/* ---------- 2. Bunker ---------- */
export const DOTS: [number, number][] = [[540, 1010], [330, 790], [765, 750], [255, 470], [830, 430]];

const RadarScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 4) % 2 === 0;
  return (
    <svg viewBox="0 0 1000 1000" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <rect width="1000" height="1000" fill="#2a0f3f" />
      {[1, 2, 3, 4, 5].map((r) => (
        <circle key={r} cx="500" cy="620" r={r * 120} fill="none" stroke="#7a2f7d" strokeWidth="7" />
      ))}
      {[0, 30, 60, 90, 120, 150].map((a) => (
        <line key={a} x1="-300" x2="1300" y1="620" y2="620" stroke="#7a2f7d" strokeWidth="4" transform={`rotate(${a} 500 620)`} />
      ))}
      <path d="M500 620 L1250 420 A776 776 0 0 1 1250 820Z" fill="#ff5a3c" opacity="0.28" transform={`rotate(${frame * 9} 500 620)`} />
      {DOTS.map(([x, y], i) => {
        const px = 500 + (x - 540) * 1.05;
        const py = 620 + (y - 1010) * 0.86;
        const on = frame > i * 3 - 8;
        return on ? (
          <g key={i}>
            <path d={`M${px} ${py} L${px + 20} ${py - 130}`} stroke="#ffb05a" strokeWidth="9" strokeDasharray="20 14" />
            <circle cx={px} cy={py} r={blink ? 58 : 40} fill="none" stroke="#ff4a36" strokeWidth="9" />
            <path d={`M${px} ${py + 32} L${px - 26} ${py - 22} L${px + 26} ${py - 22}Z`} fill="#ffe27a" stroke="#ff4a36" strokeWidth="8" />
          </g>
        ) : null;
      })}
    </svg>
  );
};

const Room3D: React.FC<{ cam: [number, number, number]; look: [number, number, number]; alarm: number }> = ({ cam, look, alarm }) => (
  <Canvas3D>
    <Cam pos={cam} look={look} />
    {/* floor, ceiling, walls */}
    <ToonBox size={[30, 0.4, 40]} position={[0, -5, -8]} lit="#3a3296" shade="#241d5e" />
    <ToonBox size={[30, 0.4, 40]} position={[0, 11, -8]} lit="#2a2470" shade="#1d1750" />
    <ToonBox size={[0.4, 16, 40]} position={[-9, 3, -8]} lit={alarm > 0.5 ? "#c8405a" : "#4d44b4"} shade="#2a2470" />
    <ToonBox size={[0.4, 16, 40]} position={[9, 3, -8]} lit="#4d44b4" shade="#2a2470" />
    {[-1, 1].map((s) =>
      [0, 1, 2].map((r) => (
        <group key={`${s}${r}`} position={[s * 5.6, -3.4, -14 + r * 5]}>
          <ToonBox size={[4.6, 2.6, 2]} lit="#ff9a6b" shade="#4d3aa0" />
          <ToonBox size={[4.4, 1.6, 0.4]} position={[0, 1.9, -0.6]} rotation={[-0.4, 0, 0]} lit="#ffc27a" shade="#5a3fa8" />
          {[-1.5, -0.8, 0, 0.8, 1.5].map((x, i) => (
            <mesh key={x} position={[x, 0.5 + (i % 2) * 0.4, 1.06]}>
              <circleGeometry args={[0.18, 14]} />
              <meshBasicMaterial color={(i + r) % 2 ? "#ffe27a" : "#ff4a36"} toneMapped={false} />
            </mesh>
          ))}
        </group>
      )),
    )}
    {[-6.4, 6.4].map((x) => (
      <group key={x} position={[x, 8.6, -12]}>
        <mesh>
          <sphereGeometry args={[0.8, 20, 14]} />
          <meshBasicMaterial color={alarm > 0.5 ? "#ff6a4a" : "#a02050"} toneMapped={false} />
        </mesh>
      </group>
    ))}
  </Canvas3D>
);

const alarmAt = (f: number) => (Math.sin((f / 24) * Math.PI * 4) > 0 ? 1 : 0);

export const BunkerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pull = interpolate(frame, [0, 24], [0, 1], { ...clamp, easing: out });
  const whip = interpolate(frame, [24, 32], [0, 1], { ...clamp, easing: io });
  const alarm = alarmAt(frame);
  const screenW = interpolate(pull, [0, 1], [2300, 850]);
  const back = whip < 0.5;
  const blur = Math.sin(whip * Math.PI) * 60;
  const push = interpolate(frame, [28, 60], [1, 1.32], { ...clamp, easing: Easing.bezier(0.3, 0, 0.4, 1) });
  return (
    <AbsoluteFill style={{ background: "#1d1750", overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: blur > 1 ? `blur(${blur / 3}px)` : undefined, translate: shake(frame, 7) }}>
        {back ? (
          <AbsoluteFill style={{ translate: `${-whip * 2400}px 0px` }}>
            <Boil id="b2">
              <Room3D cam={[0, 2.5, interpolate(pull, [0, 1], [-8, 9])]} look={[0, 2.6, -28]} alarm={alarm} />
              <div style={{ position: "absolute", left: 540 - screenW / 2, top: interpolate(pull, [0, 1], [960, 640]) - screenW / 2, width: screenW, height: screenW, border: "16px solid #120a1c", borderRadius: 60, overflow: "hidden", boxShadow: "0 0 0 14px #ff9a6b, 0 0 0 26px #120a1c" }}>
                <RadarScreen />
              </div>
            </Boil>
            <Boil id="b3" amount={9}>
              <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920, overflow: "visible" }}>
                <g transform={`translate(${540 - 515 * 1.05} ${interpolate(pull, [0, 1], [2100, 960])}) scale(1.05)`}>
                  <OfficerBack />
                </g>
              </svg>
            </Boil>
          </AbsoluteFill>
        ) : (
          <AbsoluteFill style={{ translate: `${(1 - whip) * 2400}px 0px` }}>
            <AbsoluteFill style={{ filter: "blur(9px)", scale: String(1.1 + (push - 1) * 0.3) }}>
              <Room3D cam={[2, 1.5, 6]} look={[-3, 2.5, -20]} alarm={alarm} />
            </AbsoluteFill>
            <Boil id="b4" amount={9}>
              <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920, scale: String(push), transformOrigin: "50% 48%" }}>
                <g transform="translate(35 330) scale(0.98)">
                  <OfficerFront
                    mouth={frame > 46 ? "worry" : "tight"}
                    look={[interpolate(frame, [30, 38, 42, 48, 52], [-26, -26, 26, 26, 0], clamp), interpolate(frame, [48, 52], [-6, 6], clamp)]}
                    lid={frame >= 43 && frame <= 45 ? 0.9 : 0.12}
                    brow={interpolate(frame, [36, 50], [0.1, 1], clamp)}
                    sweat={interpolate(frame, [34, 60], [0.05, 0.6], clamp)}
                    tilt={interpolate(frame, [30, 60], [-4, 2], clamp)}
                  />
                </g>
              </svg>
            </Boil>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#ff3a2a", mixBlendMode: "soft-light", opacity: alarm * 0.5 }} />
      <AbsoluteFill style={{ background: "#120a1c", opacity: interpolate(frame, [0, 3], [1, 0], clamp) }} />
    </AbsoluteFill>
  );
};

/* ---------- 3. "False alarm!" ---------- */
export const ShoutScene: React.FC = () => {
  const frame = useCurrentFrame();
  const talk: Mouth[] = ["tight", "open", "shout", "shout", "open", "tight", "open", "shout", "shout", "shout", "open", "shout", "open", "open", "tight"];
  const mouth = talk[Math.min(talk.length - 1, Math.floor(frame / 2))];
  const punch = interpolate(frame, [0, 6, 30], [1.12, 1.42, 1.56], { ...clamp, easing: out });
  return (
    <AbsoluteFill style={{ background: "#ff8a4a", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920 }}>
        <rect width="1080" height="1920" fill="#ff8f5e" />
        <path d="M0 0 H1080 V760 L0 1330Z" fill="#ffb87a" />
        <path d="M1080 700 V1920 H300Z" fill="#c04a78" />
      </svg>
      <Boil id="b5" amount={10}>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920, scale: String(punch), transformOrigin: "50% 45%", translate: shake(frame, mouth === "shout" ? 16 : 5, "sh"), rotate: `${interpolate(frame, [0, 30], [-3, 2], clamp)}deg` }}>
          <g transform={`translate(${interpolate(frame, [0, 6], [-70, 0], { ...clamp, easing: out })} 190) scale(0.98)`}>
            <OfficerFront phone mouth={mouth} look={[-4, 2]} lid={mouth === "shout" ? 0.02 : 0.15} brow={-0.55} sweat={interpolate(frame, [0, 30], [0.6, 0.85], clamp)} tilt={mouth === "shout" ? -3 : 1} />
          </g>
        </svg>
      </Boil>
    </AbsoluteFill>
  );
};

/* ---------- 4. Half sure: into the eye ---------- */
export const EyeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 24, 39], [1.75, 2.25, 26], { ...clamp, easing: Easing.bezier(0.55, 0, 0.6, 1) });
  const look = interpolate(frame, [0, 5, 7, 12, 14, 19, 22], [0, 0, -30, -30, 28, 28, 0], clamp);
  const cx = interpolate(frame, [10, 28], [512, 398], { ...clamp, easing: io });
  const cy = interpolate(frame, [10, 28], [700, 627], { ...clamp, easing: io });
  return (
    <AbsoluteFill style={{ background: "#2a2470", overflow: "hidden" }}>
      <Boil id="b6" amount={9}>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920, translate: shake(frame, 6, "e") }}>
          <g transform={`translate(540 ${interpolate(frame, [10, 34], [900, 960], clamp)}) scale(${z}) translate(${-cx} ${-cy})`}>
            <OfficerFront mouth="worry" look={[look, 2]} lid={frame === 13 || frame === 14 ? 0.8 : 0.05} brow={1.1} sweat={interpolate(frame, [0, 26], [0.1, 0.9], clamp)} dots={frame > 15} pupil={interpolate(frame, [15, 26], [25, 34], clamp)} />
          </g>
        </svg>
      </Boil>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, transparent 45%, rgba(42,30,130,.45))" }} />
      <AbsoluteFill style={{ background: "#120a1c", opacity: interpolate(frame, [31, 36], [0, 1], clamp) }} />
      {frame > 28 ? <Dots opacity={interpolate(frame, [30, 36], [0, 1], clamp)} spread={interpolate(frame, [28, 39], [0.35, 1], { ...clamp, easing: out })} /> : null}
    </AbsoluteFill>
  );
};

const Dots: React.FC<{ opacity: number; spread: number }> = ({ opacity, spread }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920, opacity }}>
    {DOTS.map(([x, y], i) => (
      <g key={i} transform={`translate(${540 + (x - 540) * spread} ${800 + (y - 800) * spread})`}>
        <circle r="48" fill="#ff4a36" opacity="0.35" />
        <circle r="24" fill="#ff4a36" />
        <circle r="10" fill="#ffe27a" />
      </g>
    ))}
  </svg>
);

/* ---------- 5. Sunlight on clouds ---------- */
const HALF = Math.tan((55 / 2) * (Math.PI / 180));
const Glint: React.FC<{ s: number; spin: number }> = ({ s, spin }) => (
  <g transform={`scale(${s}) rotate(${spin})`}>
    <circle r="86" fill="#ffd56a" opacity="0.4" />
    <path d="M0 -170 Q14 -14 170 0 Q14 14 0 170 Q-14 14 -170 0 Q-14 -14 0 -170Z" fill="#fff4c9" stroke="#ff9a4a" strokeWidth="7" strokeLinejoin="round" />
    <path d="M0 -84 Q10 -10 84 0 Q10 10 0 84 Q-10 10 -84 0 Q-10 -10 0 -84Z" fill="#ffe27a" transform="rotate(45)" />
  </g>
);

export const SunScene: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = 34; // "sunlight"
  const day = interpolate(frame, [turn - 4, turn + 10], [0, 1], { ...clamp, easing: io });
  const cam = interpolate(frame, [0, 70], [1.28, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  const depth = 21;
  const sunY = interpolate(day, [0, 1], [1500, 640]);
  const sat = interpolate(frame, [turn + 4, 70], [0, 1], { ...clamp, easing: out });
  return (
    <AbsoluteFill style={{ background: "#120a1c", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(cam) }}>
        <AbsoluteFill style={{ background: "linear-gradient(#1f1a66 0%, #4a2f9a 45%, #a83f86 72%)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(#4466e8 0%, #a97be0 32%, #ff9f74 56%, #ffd08a 70%)", opacity: day }} />
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920 }}>
          <g transform={`translate(540 ${sunY}) rotate(${frame * 0.5})`} opacity={day}>
            {new Array(14).fill(0).map((_, i) => (
              <path key={i} d="M-34 -300 L0 -1700 L150 -1700 L34 -300Z" fill="#ffe9a8" opacity="0.3" transform={`rotate(${(i * 360) / 14})`} />
            ))}
          </g>
          <circle cx="540" cy={sunY} r="290" fill="#fff0b8" opacity={day} />
          <circle cx="540" cy={sunY} r="235" fill="#ffdc6e" opacity={day} />
        </svg>
        <Boil id="b7">
          <Canvas3D>
            <Cam pos={[0, 0, 0]} look={[0, 0, -10]} />
            <CloudSea travel={frame * 0.16} y={-9.4} lit={day > 0.5 ? "#ffd9a8" : "#b0527f"} shade={day > 0.5 ? "#7d68d8" : "#30267e"} rows={11} seed="k" light={[0, 0.8, -0.25]} />
            {DOTS.map(([x, y], i) => {
              const gone = interpolate(frame, [turn - 5 + i * 1.5, turn + i * 1.5], [1, 0], { ...clamp, easing: Easing.in(Easing.quad) });
              if (gone <= 0) return null;
              return (
                <group key={i} position={[((x - 540) / 960) * HALF * depth, ((960 - y) / 960) * HALF * depth, -depth]} rotation={[1.05 + Math.sin(frame / 6 + i) * 0.05, 0, (x - 540) / 2600]} scale={0.62 * gone * interpolate(frame, [0, 8], [0.4, 1], { ...clamp, easing: out })}>
                  <Missile frame={frame} seed={i} roll={i + frame * 0.03} />
                </group>
              );
            })}
          </Canvas3D>
        </Boil>
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", width: 1080, height: 1920 }}>
          {DOTS.map(([x, y], i) => {
            const t0 = turn - 1 + i * 1.5;
            const pop = interpolate(frame, [t0, t0 + 4, t0 + 9], [0, 1.25, 0.85], clamp);
            const drop = interpolate(frame, [t0 + 5, t0 + 20], [0, 1], { ...clamp, easing: io });
            const [tx, ty] = [[540, 1290], [300, 1370], [790, 1385], [130, 1270], [945, 1265]][i];
            const tw = 1 + 0.18 * Math.sin(frame * 0.9 + i * 2);
            return pop > 0 ? (
              <g key={i} transform={`translate(${interpolate(drop, [0, 1], [x, tx])} ${interpolate(drop, [0, 1], [y, ty])})`}>
                <Glint s={pop * tw * interpolate(drop, [0, 1], [1, 0.8])} spin={frame * 1.2} />
              </g>
            ) : null;
          })}
        </svg>
      </AbsoluteFill>
      {sat > 0 ? (
        <Boil id="b8" amount={9}>
          <Canvas3D>
            <Cam pos={[0, 0, 0]} look={[0, 0, -10]} />
            <group position={[interpolate(sat, [0, 1], [7, 1.3]), interpolate(sat, [0, 1], [6, 3.3]), -9]} rotation={[0.35, -0.45 + frame * 0.006, interpolate(sat, [0, 1], [0.9, 0.42])]} scale={0.66}>
              <Satellite />
            </group>
          </Canvas3D>
        </Boil>
      ) : null}
      {frame < 7 ? (
        <AbsoluteFill style={{ background: "#120a1c", opacity: interpolate(frame, [0, 6], [1, 0], clamp) }}>
          <Dots opacity={1} spread={1} />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ background: "#ffc25a", mixBlendMode: "screen", opacity: interpolate(frame, [turn - 3, turn, turn + 8], [0, 0.85, 0], clamp) }} />
    </AbsoluteFill>
  );
};

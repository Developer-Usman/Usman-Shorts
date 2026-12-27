import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { __ART__ } from "./Art";
import mouths from "./mouth.json";

const M = mouths as number[];
const ez = (f: number, a: number, b: number, x: number, y: number, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
type Cam = [number, number, number];
/** Painted place behind, inked people in front. The camera glides from one framing to the next; `push` = frames in which it moves. */
const Shot: React.FC<{ bg: string; from: Cam; to: Cam; push?: [number, number]; flat?: boolean; bz?: number; bx?: number; by?: number; blur?: number; night?: [number, number, number]; tint?: string; over?: React.ReactNode; children: React.ReactNode }> = ({ bg, from, to, push, flat, bz = 1, bx = 0, by = 0, blur = 1.5, night, tint, over, children }) => {
  const f = useCurrentFrame(), { durationInFrames: n } = useVideoConfig();
  const k = push ? ez(f, push[0], push[1], 0, 0.86) + 0.14 * (f / n) : f / n, v = from.map((a, i) => a + (to[i] - a) * k);
  const d = flat ? 1 : 0.55, z = 1 + (v[2] - 1) * d, fl = 1 + Math.sin(f * 0.9) * 0.025 + Math.sin(f * 2.3) * 0.015;
  return <AbsoluteFill style={{ backgroundColor: "#2b1a12", overflow: "hidden" }}>
    <AbsoluteFill style={{ filter: `blur(${blur}px)`, transform: `scale(${z}) translate(${-v[0] * d}px, ${-v[1] * d}px)` }}><Img src={staticFile(`bg-${bg}.webp`)} style={{ position: "absolute", left: -210, top: -290, width: 1500, height: 2500, maxWidth: "none", transform: `translate(${bx}px, ${by}px) scale(${bz})` }} /></AbsoluteFill>
    {tint ? <AbsoluteFill style={{ mixBlendMode: "multiply", backgroundColor: tint }} /> : null}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${v[2].toFixed(4)}) translate(${(-540 - v[0]).toFixed(2)} ${(-960 - v[1]).toFixed(2)})`}>{children}</g></svg>
    {night ? <><AbsoluteFill style={{ mixBlendMode: "multiply", background: `radial-gradient(circle ${night[2] * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, #fff8e6 0, #fff2da 26%, #fce0c0 52%, #f2d8c2 78%, #e6cebc 100%)` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", background: `radial-gradient(circle ${night[2] * 0.42 * fl}px at ${540 + (night[0] - 540 - v[0]) * v[2]}px ${960 + (night[1] - 960 - v[1]) * v[2]}px, rgba(255,176,74,.62), rgba(255,140,50,.18) 45%, transparent)` }} /></> : null}{over}
  </AbsoluteFill>;
};
/** The same drawing as a soft shadow on the wall. */
export const Shade: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 0.42 }) => <g style={{ filter: "brightness(0) sepia(1) blur(7px)", opacity: o }}>{children}</g>;
type S = React.FC<{ start: number }>;
export const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;
const lid = (f: number, at: number, base = 0.18) => (f >= at && f < at + 3 ? 1 : f === at - 1 || f === at + 3 ? 0.55 : base);
export const breathe = (f: number, o = 0) => Math.sin(f * 0.13 + o) * 1.1;


const cut = (f: number, at: number, A: React.ReactNode, B: React.ReactNode) => f < at ? A : <Sequence from={at}>{B}</Sequence>;
export const cut3 = (f: number, a: number, b: number, A: React.ReactNode, B: React.ReactNode, C: React.ReactNode) => f < a ? A : f < b ? <Sequence from={a}>{B}</Sequence> : <Sequence from={b}>{C}</Sequence>;
/** Lamp on the shelf of the room, with its glow. */
export const ShelfLamp: React.FC<{ f: number; x?: number; y?: number; s?: number }> = ({ f, x = 200, y = 884, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx="50" cy="-50" r={150 + Math.sin(f * 0.8) * 5} fill="#ffb650" opacity=".3" style={{ filter: "blur(26px)" }} /><Lamp f={f} /></g>;
const NIGHT = "#c2b6c4";

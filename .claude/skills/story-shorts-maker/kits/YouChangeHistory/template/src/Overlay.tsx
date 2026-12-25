import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Poppins";
import { loadFont as loadBlack } from "@remotion/google-fonts/ArchivoBlack";
import lines from "./captions.json";

const { fontFamily } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const { fontFamily: black } = loadBlack("normal", { weights: ["400"], subsets: ["latin"] });
const INK = "#120a1c";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (age: number) => interpolate(age, [0, 0.1, 0.2], [0.3, 1.1, 1], clamp);

const LINES = lines as [string, number, number][];
/** Small white captions; a speech bubble takes their place while someone talks. */
export const Captions: React.FC<{ hide: [number, number][] }> = ({ hide }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const l = LINES.find(([, a, b]) => t >= a && t < b);
  if (!l || hide.some(([a, b]) => t >= a && t < b)) return null;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 1370, wordSpacing: "0.14em", textAlign: "center", fontFamily, fontWeight: 800, fontSize: 80, lineHeight: 1.1, color: "#fff", WebkitTextStroke: `17px ${INK}`, paintOrder: "stroke fill", strokeLinejoin: "round", textShadow: "0 7px 0 rgba(18,10,28,.55)", scale: String(interpolate(t - l[1], [0, 0.1], [0.88, 1], clamp)) }}>{l[0]}</div>
  );
};

/** Two-line headline: white first, yellow second. */
export const Big: React.FC<{ t: number; at: number; end?: number; white?: string; yellow?: string; size?: number; top?: number; left?: number }> = ({ t, at, end = 99, white, yellow, size = 150, top = 190, left = 0 }) => {
  if (t < at || t >= end) return null;
  return (
    <div style={{ position: "absolute", left, width: 1080, top, textAlign: "center", fontFamily, fontWeight: 900, wordSpacing: "0.12em", fontSize: size, lineHeight: 1.04, WebkitTextStroke: `${size * 0.19}px ${INK}`, paintOrder: "stroke fill", strokeLinejoin: "round", scale: String(pop(t - at)) }}>
      {white ? <div style={{ color: "#fff" }}>{white}</div> : null}
      {yellow ? <div style={{ color: "#ffd83d" }}>{yellow}</div> : null}
    </div>
  );
};

/** Curved red arrow whose tip sits at x, y. */
export const Arrow: React.FC<{ t: number; at: number; end?: number; x: number; y: number; flip?: boolean }> = ({ t, at, end = 99, x, y, flip }) => {
  if (t < at || t >= end) return null;
  const n = 12 * Math.sin((t - at) * 11);
  const d = "M250 -330 C250 -190 175 -105 88 -62 L122 -2 L-6 0 L46 -116 L74 -84 C140 -128 178 -200 174 -330 Q212 -366 250 -330Z";
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${x + (flip ? -n : n)} ${y - n}) scale(${(flip ? -1 : 1) * pop(t - at)} ${pop(t - at)})`} strokeLinejoin="round">
        <path d={d} fill="#e8322f" stroke={INK} strokeWidth="38" /><path d={d} fill="#e8322f" stroke="#fff" strokeWidth="20" /><path d={d} fill="#e8322f" />
      </g>
    </svg>
  );
};

/** Speech bubble with its tail pointing to tailX. */
export const Bubble: React.FC<{ t: number; at: number; end?: number; small: string; big: string; tailX: number; top?: number }> = ({ t, at, end = 99, small, big, tailX, top = 190 }) => {
  if (t < at || t >= end) return null;
  return (
    <AbsoluteFill style={{ transformOrigin: `${tailX}px ${top + 400}px`, scale: String(pop(t - at)) }}>
      <div style={{ position: "absolute", left: 100, width: 880, top, boxSizing: "border-box", border: `14px solid ${INK}`, borderRadius: 74, background: "#fff", padding: "38px 20px", textAlign: "center", fontFamily: black, fontSize: 82, lineHeight: 1.22, color: INK }}>{small}<br /><span style={{ fontSize: 116 }}>{big}</span></div>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><path d={`M${tailX - 55} ${top + 319} L${tailX + 5} ${top + 425} L${tailX + 58} ${top + 319}`} fill="#fff" stroke={INK} strokeWidth="14" strokeLinejoin="round" /><path d={`M${tailX - 49} ${top + 312} h100`} stroke="#fff" strokeWidth="13" /></svg>
    </AbsoluteFill>
  );
};

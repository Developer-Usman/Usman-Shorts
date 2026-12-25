import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import lines from "./captions.json";
import { loadFont } from "@remotion/google-fonts/Jost";

const { fontFamily } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });

// [text, start, end] in seconds, written by styles/tools/voice.py
const LINES = lines as [string, number, number][];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const line = LINES.find(([, a, b]) => t >= a && t < b);
  if (!line) return null;
  const age = t - line[1];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1485, textAlign: "center", fontFamily, fontWeight: 800, fontSize: 104, lineHeight: 1.1, color: "#f2c53d", WebkitTextStroke: "20px #120a1c", paintOrder: "stroke fill", strokeLinejoin: "round", opacity: interpolate(age, [0, 0.08], [0.2, 1], { extrapolateRight: "clamp" }), scale: String(interpolate(age, [0, 0.12], [0.9, 1], { extrapolateRight: "clamp" })) }}>
      {line[0]}
    </div>
  );
};

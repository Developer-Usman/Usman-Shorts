import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import words from "./captions.json";
import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });

// [word, start, end] in seconds, written by styles/tools/voice.py
const WORDS = words as [string, number, number][];

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame + 0.5) / fps;
  const word = WORDS.find(([, a, b]) => t >= a && t < b);
  if (!word) return null;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: 1370, textAlign: "center", fontFamily, fontWeight: 800, fontSize: word[0].length > 13 ? 96 : 112, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "18px #1c0f08", paintOrder: "stroke fill", strokeLinejoin: "round", textShadow: "0 8px 18px rgba(0,0,0,.45)", scale: String(interpolate(t - word[1], [0, 0.1], [0.86, 1], { extrapolateRight: "clamp" })) }}>
      {word[0]}
    </div>
  );
};

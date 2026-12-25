import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import lines from "./captions.json";

const { fontFamily } = loadFont("normal", { weights: ["900"], subsets: ["latin"] });
const LINES = lines as [string, number, number][];
/** One to three words at a time, small and white with a thick black edge. */
export const Captions: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const l = LINES.find(([, a, b]) => t >= a && t < b);
  if (!l) return null;
  return <div style={{ position: "absolute", left: 60, right: 60, top: 1330, textAlign: "center", wordSpacing: "0.12em", fontFamily, fontWeight: 900, fontSize: 78, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "18px #0c0810", paintOrder: "stroke fill", strokeLinejoin: "round", textShadow: "0 8px 10px rgba(0,0,0,.45)" }}>{l[0]}</div>;
};

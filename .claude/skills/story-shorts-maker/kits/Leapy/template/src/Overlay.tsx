import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import lines from "./captions.json";

const { fontFamily } = loadFont("normal", { weights: ["900"], subsets: ["latin"] });
const LINES = lines as [string, number, number][];
/** One to three words at a time, rounded white letters with a thick black edge. */
export const Captions: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const l = LINES.find(([, a, b]) => t >= a && t < b);
  if (!l) return null;
  return <div style={{ position: "absolute", left: 60, right: 60, top: 1385, textAlign: "center", wordSpacing: "0.1em", fontFamily, fontWeight: 900, fontSize: 92, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "19px #0b070e", paintOrder: "stroke fill", strokeLinejoin: "round", textShadow: "0 8px 12px rgba(0,0,0,.55)" }}>{l[0]}</div>;
};

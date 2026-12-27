import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
/** Paper finish: blotchy paper, fine grain, dark corners, a few slow specks of dust. */
export const Finish: React.FC = () => {
  const f = useCurrentFrame(), g = Math.floor(f / 3);
  return <>
    <AbsoluteFill style={{ mixBlendMode: "soft-light", opacity: 0.26 }}><Img src={staticFile("paper.png")} style={{ width: 1080, height: 1920 }} /></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(random("x" + i) * 1080 + Math.sin(f / 40 + i) * 24 + f * 0.4) % 1080} cy={(random("y" + i) * 1920 + 1920 - f * (0.3 + random("s" + i) * 0.7)) % 1920} r={1.5 + random("r" + i) * 2.5} fill="#ffe6b0" opacity={0.15 + 0.25 * Math.abs(Math.sin(f / 26 + i))} />)}</svg>
    <AbsoluteFill style={{ overflow: "hidden", mixBlendMode: "overlay", opacity: 0.34 }}><Img src={staticFile("grain.png")} style={{ position: "absolute", width: 1200, height: 2100, maxWidth: "none", left: -random("a" + g) * 110, top: -random("b" + g) * 170 }} /></AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 48%, transparent 52%, rgba(40,18,8,.55) 100%)" }} />
  </>;
};

import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Flame, Hands, INK, Key, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover picture: the wife, one tear, the key; Amma as a shadow by the fire. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <Img src={staticFile("bg-kitchen.webp")} style={{ position: "absolute", left: -330, top: -420, width: 1700, maxWidth: "none", filter: "blur(5px) brightness(.62)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(circle 620px at 190px 1150px, rgba(255,160,60,.75), transparent)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(130 1420) scale(1.15)" style={{ filter: "blur(2px)" }}><Flame f={7} /></g>
    <g style={{ filter: "brightness(0) sepia(1) blur(4px)" }} opacity=".85" transform="translate(270 1520) scale(-.86 .86)"><Person who="maa" noShadow near={[150, -580]} lean={5} /></g>
  </svg>
  <div style={{ position: "absolute", top: 190, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", color: "#f2c14e", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 118, color: "#f3e6c8" }}>Every night</div><div style={{ fontSize: 300, marginTop: -4 }}>Cruel?</div></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Hands.Provider value="wrap"><g transform="translate(700 2850) scale(-2.24 2.24)"><Person who="bahu" lid={0.25} look={0.1} lookY={0} brow="worry" mood="sad" tear={0.5} nod={2} near={[70, -560]} nearTurn={-24} prop={<g transform="translate(30 4) rotate(-62) scale(.7)"><Key /></g>} /></g></Hands.Provider></svg>
  <Finish />
</AbsoluteFill>;

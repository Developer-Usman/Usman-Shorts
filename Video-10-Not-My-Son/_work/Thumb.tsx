import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BigArm, INK, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover: the smiling stranger, a mother's finger at the bare place on his head, her face behind. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#1b1512" }}>
  <Img src={staticFile("bg-aangan.webp")} style={{ position: "absolute", left: -330, top: -420, width: 1760, maxWidth: "none", filter: "brightness(.55) saturate(1.2) blur(7px)" }} />
  <AbsoluteFill style={{ background: "linear-gradient(#120d1acc, #1c140c00 52%)" }} />
  <AbsoluteFill style={{ mixBlendMode: "screen", background: "radial-gradient(circle 780px at 560px 1100px, rgba(255,170,70,.55), transparent)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(250 2560) scale(1.95)"><Person who="maa" noShadow nod={-2} look={0.9} lookY={-0.2} lid={0.04} brow="worry" mood="sad" near={[-40, -430]} far={[92, -420]} /></g>
    <g transform="translate(800 2720) scale(-2 2)"><Person who="nakli" noShadow nod={2} look={-0.1} lid={0.14} brow="up" mood="smile" near={[-60, -430]} /></g>
    <g transform="translate(1040 765) rotate(56) scale(.86)"><BigArm who="maa" finger /></g>
  </svg>
  <Finish />
  <div style={{ position: "absolute", top: 190, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 130, color: "#f3e6c8" }}>Where is the</div><div style={{ fontSize: 290, marginTop: 4, whiteSpace: "nowrap", color: "#f2c14e" }}>Scar?</div></div></AbsoluteFill>;

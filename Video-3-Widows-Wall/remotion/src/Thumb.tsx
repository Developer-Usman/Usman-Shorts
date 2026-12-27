import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Brick, INK, Lamp, MudWall, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover: he hides a brick in his shawl; behind him, over the wall, the widow with her lamp has seen him all along. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#1b1512" }}>
  <Img src={staticFile("bg-sehan.webp")} style={{ position: "absolute", left: -430, top: -330, width: 1900, maxWidth: "none", filter: "brightness(.8) saturate(1.2) blur(2px)" }} />
  <AbsoluteFill style={{ mixBlendMode: "multiply", background: "radial-gradient(circle 900px at 250px 1080px, #fff, #8a83a0 60%, #4c4a68)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(225 1960) scale(1.18)"><Person who="bewa" noShadow look={0.9} lid={0.22} brow="calm" near={[110, -640]} nearHand="open" nearTurn={24} /></g><MudWall x0={-420} x1={1500} y={1330} y2={2100} /><g transform="translate(395 1190) scale(1.15)"><Lamp f={4} /></g></svg>
  <AbsoluteFill style={{ mixBlendMode: "screen", background: "radial-gradient(circle 620px at 440px 1110px, rgba(255,160,60,.6), transparent)" }} />
  <div style={{ position: "absolute", top: 165, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", color: "#f2c14e", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 118, color: "#f3e6c8" }}>She let him</div><div style={{ fontSize: 270, marginTop: -4 }}>Steal?</div></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(770 2545) scale(1.82)"><Person who="mistri" lid={0.04} look={-0.8} brow="worry" mood="sad" nod={3} near={[70, -520]} nearHand="flat" nearTurn={-10} /><g transform="translate(40 -560) rotate(-12) scale(.86)"><Brick /></g></g></svg>
  <Finish />
</AbsoluteFill>;

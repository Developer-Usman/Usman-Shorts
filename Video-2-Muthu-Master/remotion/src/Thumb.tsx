import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Baby, INK, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover picture: old Muthu in a man's shirt; on the wall behind, the shadow of a mother with a baby. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <Img src={staticFile("bg-wall.webp")} style={{ position: "absolute", left: -330, top: -300, width: 1700, maxWidth: "none", filter: "brightness(.8) saturate(1.15)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(circle 900px at 330px 1130px, rgba(255,178,80,.7), transparent), linear-gradient(rgba(40,18,8,.55), transparent 45%)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g style={{ filter: "brightness(0) blur(5px)" }} opacity=".8" transform="translate(150 2130) scale(1.5)"><Person who="ma" noShadow nod={14} near={[190, -500]} nearHand="flat" far={[230, -540]} /><g transform="translate(262 -592) rotate(-14) scale(.95)"><Baby up={0.8} /></g></g></svg>
  <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", color: "#f2c14e", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 112, color: "#f3e6c8" }}>Whose</div><div style={{ fontSize: 244, marginTop: -2 }}>Shadow?</div></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(815 2560) scale(-1.95 1.95)"><Person who="master" lid={0.1} look={-0.1} brow="worry" mood="sad" nod={3} near={[24, -598]} nearHand="flat" nearTurn={-16} /></g></svg>
  <Finish />
</AbsoluteFill>;

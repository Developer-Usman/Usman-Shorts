import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { INK, Lantern, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover: the old man outside at night with his lantern, fist up to knock; through the gap in the lit door the wife watches in fear. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#1b1512" }}>
  <Img src={staticFile("bg-barf.webp")} style={{ position: "absolute", left: -700, top: -420, width: 1900, maxWidth: "none", filter: "brightness(.85) saturate(1.2) blur(3px)" }} />
  <AbsoluteFill style={{ background: "linear-gradient(#1c2238cc, #1c223822 60%)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <rect x="690" y="560" width="420" height="1500" fill="#ffc25a" stroke={INK} strokeWidth="14" />
    <g transform="translate(905 2010) scale(-1.2 1.2)"><Person who="bahu" noShadow look={0.7} lid={0} brow="worry" mood="sad" near={[70, -640]} nearHand="flat" /></g>
    <path d="M985 540 H1200 V2060 H985Z" fill="#6b3f27" stroke={INK} strokeWidth="14" /><path d="M985 820 H1200 V900 H985Z" fill="#4a4038" stroke={INK} strokeWidth="10" /><circle cx="1035" cy="860" r="13" fill="#8a7a68" stroke={INK} strokeWidth="6" />
    <path d="M640 520 H1200 V600 H640Z M640 520 H716 V2060 H640Z" fill="#54301d" stroke={INK} strokeWidth="14" />
  </svg>
  <AbsoluteFill style={{ mixBlendMode: "screen", background: "radial-gradient(circle 620px at 800px 1100px, rgba(255,160,60,.22), transparent)" }} />
  <div style={{ position: "absolute", top: 165, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", color: "#f2c14e", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 112, color: "#f3e6c8" }}>Every night he asks</div><div style={{ fontSize: 270, marginTop: -4 }}>Awake?</div></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(330 2560) scale(1.86)"><Person who="susar" noShadow lid={0.05} look={0.9} brow="worry" mood="sad" nod={-2} far={[205, -760]} farHand="fist" near={[60, -500]} nearHand="fist" /></g>
    <g transform="translate(442 1640) scale(1.5)"><Lantern f={4} /></g>
    {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={random("tx" + i) * 1080} cy={560 + random("ty" + i) * 1360} r={4 + random("tr" + i) * 7} fill="#eef0ee" opacity={random("tx" + i) * 1080 > 620 || (random("tx" + i) * 1080 > 230 && random("ty" + i) * 1360 > 230 && random("ty" + i) * 1360 < 780) ? 0 : 0.8} />)}
  </svg>
  <AbsoluteFill style={{ mixBlendMode: "screen", background: "radial-gradient(circle 520px at 450px 1720px, rgba(255,150,50,.45), transparent)" }} />
  <Finish />
</AbsoluteFill>;

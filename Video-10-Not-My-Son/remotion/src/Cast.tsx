import React from "react";
import { AbsoluteFill } from "remotion";
import { LOOK, Person, Who } from "./Art";
/** Every person of the story on one sheet. */
export const Cast: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#d2a068" }}><svg viewBox="0 0 2400 2000" width="2400" height="2000">{(Object.keys(LOOK) as Who[]).map((w, i) => { const x = 170 + (i % 8) * 290, y = 600 + Math.floor(i / 8) * 640; return <g key={w}><g transform={`translate(${x} ${y}) scale(.52)`}><Person who={w} scar={w === "ladka"} mouth={i % 4 === 1 ? 0.5 : 0} /></g><text x={x} y={y + 38} textAnchor="middle" fontSize="28" fontFamily="Georgia" fill="#2b1a12">{w}</text></g>; })}</svg></AbsoluteFill>;

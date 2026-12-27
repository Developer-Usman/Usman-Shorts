import React from "react";
import { AbsoluteFill } from "remotion";
import { Arms, LOOK, Person, Pose, Who } from "./Art";
/** Every person, pose and arm position on one sheet: look at it before writing scenes. */
export const Cast: React.FC = () => { const W = Object.keys(LOOK) as Who[], P: [Pose, Who, number][] = [["stand", "mistri", 0], ["walk", "karim", 0.9], ["run", "mistri", 1.1], ["run", "larka", 2.4], ["sit", "motu", 0], ["floor", "bewa", 0], ["floor", "baba", 0], ["kneel", "mistri", 0], ["walk", "bewa", 1]], A: Arms[] = ["rest", "belt", "chest", "pray", "think", "weep", "give", "stop", "point", "up"];
  const T = (x: number, y: number, t: string) => <text x={x} y={y} textAnchor="middle" fontSize="26" fontFamily="Georgia" fill="#2b1a12">{t}</text>;
  return <AbsoluteFill style={{ backgroundColor: "#d2a068" }}><svg viewBox="0 0 2400 2900" width="2400" height="2900">
    {W.map((w, i) => { const x = 150 + (i % 9) * 262, y = 560 + Math.floor(i / 9) * 600; return <g key={w}><g transform={`translate(${x} ${y}) scale(.46)`}><Person who={w} mouth={i % 4 === 1 ? 0.5 : 0} mood={i % 3 === 0 ? "smile" : "calm"} /></g>{T(x, y + 36, w)}</g>; })}
    {P.map(([p, w, ph], i) => <g key={i}><g transform={`translate(${150 + i * 262} 1740) scale(.42)`}><Person who={w} pose={p} walk={ph} /></g>{T(150 + i * 262, 1778, p)}</g>)}
    {A.map((a, i) => <g key={a}><g transform={`translate(${130 + i * 236} 2310) scale(.42)`}><Person who={i % 2 ? "karim" : "bewa"} arms={a} lid={a === "weep" ? 1 : 0.2} mood={a === "weep" ? "sad" : "calm"} nod={a === "weep" ? 10 : 0} /></g>{T(130 + i * 236, 2346, a)}</g>)}
    <g transform="translate(700 2790) scale(.5)"><Person who="shohar" pose="lie" lid={1} /></g>{T(430, 2840, "lie")}
    <g transform="translate(1100 2810) scale(.4)"><Person who="baba" arms="hug" lid={1} mood="smile" /></g><g transform="translate(1208 2810) scale(-.4 .4)"><Person who="mistri" arms="hug" lid={1} mood="sad" /></g>{T(1150, 2846, "hug")}
    <g transform="translate(1600 2810) scale(.44)"><Person who="khala" pose="kneel" arms="hug" lid={0.6} mood="smile" /></g><g transform="translate(1760 2810) scale(-.44 .44)"><Person who="darzi" arms="hug" mood="smile" /></g>
  </svg></AbsoluteFill>; };

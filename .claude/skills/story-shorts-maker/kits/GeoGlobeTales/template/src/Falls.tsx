import React from "react";
import { AbsoluteFill, random } from "remotion";
import { go, lin, useT } from "./Map";
import { Boat, Chancellor, Put } from "./Stickers";

const EDGE = 610, TOP = 800, POOL = 1560;
const rocks = (seed: string, x0: number, x1: number, y0: number, y1: number, n: number) => Array.from({ length: n }, (_, i) => { const r = (k: string) => random(seed + k + i); return { x: x0 + r("x") * (x1 - x0), y: y0 + r("y") * (y1 - y0), w: 40 + r("w") * 130, h: 60 + r("h") * 190, l: r("l") }; });
const FACE = rocks("cliff", 0, 560, 860, 1560, 46), FAR = rocks("far", 760, 1100, 900, 1600, 26);
const Bush: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => <g fill={c}>{[[-60, 0, 46], [-18, -26, 58], [36, -8, 50], [74, 8, 34]].map(([a, b, r], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={r * s} />)}</g>;
/** Side view of the falls. at(u) = the boat's path: river, over the lip, down. */
export const FallsScene: React.FC<{ close?: boolean; captain?: boolean; from: number; tip: number; drop: number; measure?: number }> = ({ close, captain, from, tip, drop, measure }) => {
  const t = useT(), s = t - from, f = Math.max(0, t - drop);
  const zoom = close ? go(t, from, drop + 0.5, 1.28, 1.5) : go(t, from, from + 4.5, 1.0, 1.22), falling = f > 0;
  const lean = go(t, tip, drop, 0, 1), bx = go(t, from, tip, close ? 330 : 240, close ? 560 : 420) + lean * 90 + f * 45, by = TOP + 10 + lean * 14 + 1250 * f * f;
  const rot = Math.sin(s * 3) * 2 + lean * (18 + Math.sin(t * 9) * 5) + (falling ? Math.min(75, f * 95) : 0);
  const camY = falling && close ? go(t, drop + 0.15, drop + 1.1, 0, -420) : 0;
  const cx = close ? 600 : 540, cy = close ? 800 : 960;
  const splash = lin(f, 0.72, 0.8) * lin(f, 0.95, 1.5, 1, 0);
  return (
    <AbsoluteFill style={{ background: "#7cc4ee" }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8fd6" /><stop offset=".45" stopColor="#a8dcf4" /></linearGradient>
          <linearGradient id="rock" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4c352c" /><stop offset="1" stopColor="#8b6044" /></linearGradient>
          <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a87b56" /><stop offset="1" stopColor="#4a3a38" /></linearGradient>
          <linearGradient id="fall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59b8dc" /><stop offset=".25" stopColor="#d3f1fa" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
          <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4fb5d6" /><stop offset="1" stopColor="#1c6f9c" /></linearGradient>
          <linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5aa9c4" /><stop offset=".2" stopColor="#8cc6d8" /><stop offset=".55" stopColor="#c4e4ee" /></linearGradient>
          <radialGradient id="mist"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .012" numOctaves="4" seed="3" /><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.5 -.62" /><feComposite operator="in" in2="SourceGraphic" /></filter>
          <clipPath id="sheet"><path d={`M${EDGE - 26} ${TOP}Q${EDGE + 34} ${TOP + 4} ${EDGE + 46} ${TOP + 90}L${EDGE + 76} ${POOL + 40}H${EDGE - 130}V${TOP + 60}Z`} /></clipPath>
          <clipPath id="dry"><rect x={-400} y={-800} width={1900} height={POOL + 850} /></clipPath>
        </defs>
        <g transform={`translate(540 ${960 + camY}) scale(${zoom}) translate(${-cx} ${-cy})`}>
          <rect x={-400} y={-600} width={1900} height={2000} fill="url(#sky)" />
          {[[120, 330, 1], [760, 240, 1.3], [980, 470, 0.8]].map(([x, y, k], i) => <g key={i} fill="#fff" opacity={0.85} transform={`translate(${x + t * 9} ${y}) scale(${k})`}><ellipse rx={130} ry={34} /><ellipse cx={-34} cy={-26} rx={60} ry={42} /><ellipse cx={40} cy={-20} rx={48} ry={34} /></g>)}
          <path d="M-400 700Q-100 610 200 680T760 650T1500 690V900H-400Z" fill="#6f9a5a" /><path d="M-400 750Q0 680 380 745T1500 730V900H-400Z" fill="#4c7f43" />
          <path d="M790 790L830 770Q1000 752 1500 760V2400H860L800 1500Z" fill="url(#far)" /><path d="M790 790L830 770Q1000 752 1500 760V2400H860L800 1500Z" filter="url(#grain)" opacity={0.55} />
          {FAR.map((r, i) => <rect key={i} x={r.x + 60} y={r.y} width={r.w * 0.5} height={r.h} rx={12} fill={r.l > 0.5 ? "#c0946b" : "#3b2c2b"} opacity={0.2} />)}
          <path d="M560 806H842L880 2400H560Z" fill="url(#curtain)" />
          {Array.from({ length: 30 }, (_, i) => { const y = ((random("q" + i) * 900 + t * (420 + random("z" + i) * 200)) % 900) + 760; return <rect key={i} x={640 + i * 7} y={Math.max(808, y)} width={4 + random("m" + i) * 5} height={70 + random("n" + i) * 130} rx={4} fill="#fff" opacity={0.4} />; })}
          {[860, 980, 1100].map((x, i) => <Bush key={x} x={x} y={756} s={0.8 + i * 0.15} c={i % 2 ? "#3a7a38" : "#4b9443"} />)}
          <path d="M-400 800H584Q640 806 640 880L650 2400H-400Z" fill="url(#rock)" /><path d="M-400 840H600L640 2400H-400Z" filter="url(#grain)" opacity={0.65} />
          {FACE.map((r, i) => <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} rx={14} fill={r.l > 0.5 ? "#b88460" : "#2f211d"} opacity={0.17} />)}
          <path d={`M-400 ${POOL}H1500V2400H-400Z`} fill="#2d8bb0" />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${700 + ((i * 97 + t * 60) % 420)} ${POOL + 60 + i * 46}h${70 + i * 14}`} stroke="#bfeaf5" strokeWidth={9} strokeLinecap="round" opacity={0.6} />)}
          <path d={`M-400 ${TOP - 14}H${EDGE - 34}Q${EDGE + 24} ${TOP - 8} ${EDGE + 46} ${TOP + 90}H-400Z`} fill="url(#river)" />
          {Array.from({ length: 12 }, (_, i) => { const x = ((i * 137 + t * 260) % 980) - 420; return <path key={i} d={`M${x} ${TOP + 6 + (i % 5) * 16}h${60 + (i % 3) * 30}`} stroke="#d8f4fb" strokeWidth={7} strokeLinecap="round" opacity={0.7} />; })}
          <g clipPath="url(#sheet)">
            <rect x={400} y={TOP - 10} width={400} height={900} fill="url(#fall)" />
            {Array.from({ length: 34 }, (_, i) => { const y = ((random("v" + i) * 1000 + t * (820 + random("s" + i) * 420)) % 1000) + TOP - 160; return <rect key={i} x={478 + i * 6.4} y={y} width={5 + random("w" + i) * 8} height={90 + random("h" + i) * 190} rx={5} fill={i % 3 ? "#fff" : "#7cc7e2"} opacity={0.75} />; })}
          </g>
          {captain && <g opacity={0.5} fill="none" strokeWidth={13}>{["#ff6b6b", "#ffb04a", "#ffe66b", "#7de08a", "#69b7ff", "#a98bff"].map((c, i) => <path key={c} d={`M${690 + i * 12} 1560A${330 - i * 12} ${430 - i * 12} 0 0 1 1100 ${1110 + i * 13}`} stroke={c} />)}</g>}
          <g clipPath="url(#dry)"><Put x={bx} y={by} s={close ? 0.92 : 0.8} r={rot}>{f < 0.95 && <Boat t={t}>{captain && <Put x={-32} y={-96} s={0.62}><Chancellor t={t} worry={lean} /></Put>}</Boat>}</Put></g>
          {splash > 0 && Array.from({ length: 16 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * random("a" + i)), v = 330 + random("b" + i) * 380, u = f - 0.7; return <circle key={i} cx={780 + Math.cos(a) * v * u} cy={POOL + 10 - Math.sin(a) * v * u * 1.5 + 900 * u * u} r={12 + random("c" + i) * 20} fill="#fff" opacity={splash} />; })}
          {Array.from({ length: 9 }, (_, i) => { const u = (t * 0.28 + i / 9) % 1; return <circle key={i} cx={560 + (i * 83) % 260 + Math.sin(t + i) * 24} cy={POOL + 60 - u * 480} r={130 + u * 130} fill="url(#mist)" opacity={0.75 * (1 - u)} />; })}
          <Bush x={40} y={786} s={0.7} c="#3a7a38" /><Bush x={-60} y={800} s={1} c="#4b9443" />
          {measure !== undefined && t > measure && <g opacity={lin(t, measure, measure + 0.25)}>
            <path d={`M730 ${TOP}h64M730 ${POOL}h64M762 ${TOP}V${TOP + (POOL - TOP) * go(t, measure, measure + 0.9)}`} stroke="#ffe14a" strokeWidth={9} strokeLinecap="round" />
          </g>}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

p="src/Places.tsx"; t=open(p).read()
new='''/** Muthu's tea shop at dawn: cream over green-blue wall, jars on a shelf, bananas, an open front with morning light. */
const TeaShop = <g><R c="#d0a066" /><Marks y0={-200} y1={800} c="#ae7d49" n={70} /><R c="#5f7f78" y={860} h={700} /><Marks y0={880} y1={1500} c="#45625c" n={80} /><path d="M-210 846 H1290 V876 H-210Z" fill="#8f5a38" {...line(5, 0.7)} />
  <path d="M-210 -290 H1290 V40 H-210Z" fill="#7a3d28" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-210 + i * 96} -290 V20 q48 60 96 0 V-290`} fill={i % 2 ? "#8f4a30" : "#7f4029"} {...line(5, 0.6)} />)}<path d="M-210 74 H1290 V122 H-210Z" fill="#55301e" {...line(6)} />
  <path d="M700 250 H1290 V1500 H700Z" fill="#f0cf8f" {...line(8, 0.8)} /><circle cx="960" cy="800" r="250" fill="#f8e2ac" /><path d="M700 1010 Q900 930 1290 990 V1500 H700Z" fill="#b98a50" {...line(4, 0.4)} />{[790, 1130].map((x, i) => <g key={x}><path d={`M${x} 1200 Q${x + 26} 900 ${x + 8} ${590 + i * 60} h22 Q${x + 54} 900 ${x + 36} 1200Z`} fill="#7d5133" {...line(5, 0.7)} />{[-160, -120, -75, -30, 10].map((a) => <path key={a} transform={`translate(${x + 18} ${594 + i * 60}) rotate(${a})`} d="M0 0 Q90 -56 176 26 Q84 0 0 16Z" fill="#5e6b38" {...line(4, 0.7)} />)}</g>)}<path d="M664 230 H716 V1500 H664Z" fill="#6b4028" {...line(6)} />
  <path d="M-210 600 H560 V636 H-210Z" fill="#6b4028" {...line(6)} />{[[-90, "#b5542f"], [50, "#d8b266"], [190, "#8a5a34"], [330, "#c79a45"], [470, "#a8472f"]].map(([x, c]) => <g key={x}><path d={`M${(x as number) - 50} 600 V480 q0 -26 26 -28 h48 q26 2 26 28 V600Z`} fill="#d9cba4" {...line(5)} /><path d={`M${(x as number) - 44} 596 V${520} h88 V596Z`} fill={c as string} /><path d={`M${(x as number) - 34} 452 v-30 h68 v30Z`} fill="#8d2f2a" {...line(5)} /></g>)}
  <path d="M120 122 V230" {...line(8)} />{[0, 1, 2].map((r) => [-44, -22, 0, 22, 44].map((x) => <path key={`${r}${x}`} transform={`translate(${120 + x * 1.1} ${230 + r * 52}) rotate(${-x * 0.5})`} d="M-12 0 Q-20 50 0 84 Q20 50 12 0Z" fill={r % 2 ? "#c79a45" : "#d6ad55"} {...line(4, 0.8)} />))}
  <Floor y={1500} c="#a8764a" /><path d="M716 1500 H1290 L900 2210 H300Z" fill="#ffe7ad" opacity=".22" /></g>;
/** A bare plastered wall in lamp light, for shadows. */
const Wall = <g><R c="#d39c5e" /><Marks y0={-280} y1={1560} c="#b07a45" n={90} w={120} /><path d="M-210 -60 H1290 V20 H-210Z" fill="#6b4028" {...line(6)} /><path d="M-90 300 q40 30 24 90 t30 80 M1010 900 q-30 40 -10 90 t-26 70" fill="none" {...line(4, 0.4)} /><path d="M-210 1500 H1290 V1560 H-210Z" fill="#8f5a38" {...line(5, 0.6)} /><Floor y={1560} c="#7b4f31" /></g>;
'''
i=t.index("export const PLACES"); t=t[:i]+new+t[i:]
t=t.replace("forest: Forest }","forest: Forest, teashop: TeaShop, wall: Wall }")
open(p,"w").write(t)
c=open("src/Cast.tsx").read().replace('who="hill"','who="g1"').replace("/ 9) * 600; return <g key={w}","/ 9) * 560; return <g key={w}")
open("src/Cast.tsx","w").write(c)
s=open("src/Shots.tsx").read(); v=open("../../Video-1-Kitchen-Lock-English/remotion/src/Shots.tsx").read()
a=v.index("const M = mouths"); b=v.index("const Bag:")
head='''import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Baby, INK, ink, Lamp, P2, Person, Steam, Tea, Tumbler, Who } from "./Art";
'''
body=v[a:b].replace("const M = mouths as number[];\n","").replace("const useTalk = (start: number) => M[start + useCurrentFrame()] ?? 0;\n","")
shots=r'''/** Shop counter: top edge at y, brass boiler on the left, glasses in a row. */
const Counter: React.FC<{ f: number; y: number }> = ({ f, y }) => <g><path d={`M150 ${y} H930 V${y + 620} H150Z`} fill="#8a4f30" {...ink(9)} /><path d={`M118 ${y - 34} H962 V${y + 22} H118Z`} fill="#b57d4c" {...ink(8)} />{[280, 410, 540, 670, 800].map((x) => <path key={x} d={`M${x} ${y + 26} V${y + 616}`} {...ink(5)} opacity=".5" />)}<path d={`M150 ${y + 24} H930 V${y + 80} H150Z`} fill={INK} opacity=".25" />
  <g transform={`translate(262 ${y - 34})`}><path d="M-84 0 V-180 Q-84 -236 0 -240 Q84 -236 84 -180 V0Z" fill="#c08a3e" {...ink(8)} /><path d="M-80 -4 V-180 Q-78 -226 -30 -236 Q-52 -120 -44 -4Z" fill="#7d5522" opacity=".7" /><path d="M-84 -150 H84 M-84 -40 H84" {...ink(5)} /><path d="M50 -170 V-60" stroke="#ecd193" strokeWidth="9" strokeLinecap="round" /><path d="M-30 -240 Q0 -276 30 -240" fill="#c08a3e" {...ink(7)} /><path d="M84 -70 H124 V-44" fill="none" {...ink(15)} /><g transform="translate(0 -262)"><Steam f={f} s={0.9} o={0.6} /></g></g>
  {[600, 690, 780, 870].map((x) => <g key={x} transform={`translate(${x} ${y - 34}) scale(.82)`}><Tea /></g>)}</g>;
/** A customer with a glass: drinks, lowers it, nods. */
const Guest: React.FC<{ who: Who; x: number; y: number; s: number; flip?: boolean; f: number; o: number }> = ({ who, x, y, s, flip, f, o }) => { const d = Math.max(0, Math.sin(f * 0.13 + o)), h: P2 = [96 + d * 8, -560 - d * 150]; return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Person who={who} lid={lid(f, 8 + Math.round(o * 9), 0.2 + d * 0.35)} look={0.7} mood={o % 2 < 1 ? "smile" : "calm"} mouth={d < 0.1 ? Math.max(0, Math.sin(f * 0.7 + o)) * 0.4 : 0} nod={3 - d * 9} lean={2} near={h} nearTurn={-10} prop={<g transform={`rotate(${flip ? 0 : 0}) translate(34 34)`}><g transform="rotate(62)"><Tea full={0.8} /></g></g>} /></g>; };

/** 1. Everybody's Master: he pulls the tea in a long arc, the men drink. */
export const Master: S = () => {
  const f = useCurrentFrame(), p = 0.5 - 0.5 * Math.cos(f * 0.21 + 1.1), n: P2 = [112, -690 - p * 250], q: P2 = [250, -500 + p * 40];
  const a: P2 = [n[0] + 78, n[1] - 6], b: P2 = [q[0] + 42, q[1] - 70];
  return <Shot bg="teashop" from={[0, 40, 1]} to={[10, -30, 1.24]}>
    <Guest who="g5" x={90} y={1620} s={0.86} f={f} o={2.6} /><Guest who="g3" x={985} y={1620} s={0.86} flip f={f} o={0.4} /><Guest who="g6" x={250} y={1640} s={0.86} f={f} o={4.2} />
    <g transform="translate(500 1850) scale(1.16)">
      <Person who="master" lid={lid(f, 30, 0.22)} look={0.6} lookY={0.35 - p * 0.5} mood="smile" nod={2 - p * 5} near={n} nearHand="fist" nearTurn={-6} far={q} farHand="fist" />
      <g transform="scale(.95)"><path d={`M${a[0]} ${a[1]} Q${a[0] + 26} ${(a[1] + b[1]) / 2 - 60} ${b[0]} ${b[1] + 60}`} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} Q${a[0] + 26} ${(a[1] + b[1]) / 2 - 60} ${b[0]} ${b[1] + 60}`} fill="none" stroke="#c98a52" strokeWidth="12" strokeLinecap="round" /><g transform={`translate(${a[0] - 6} ${a[1] - 4}) rotate(${104 + p * 10})`}><Tumbler /></g><g transform={`translate(${b[0]} ${b[1] + 96}) scale(1.05)`}><Tea full={0.35 + 0.6 * Math.min(1, f / 50)} /></g></g>
    </g>
    <Counter f={f} y={1430} />
    <Guest who="g1" x={40} y={1900} s={1.02} f={f} o={1.2} /><Guest who="g4" x={1050} y={1900} s={1.04} flip f={f} o={3.1} />
  </Shot>;
};
/** 2. A careful glance: nobody must know. */
export const Glance: S = () => {
  const f = useCurrentFrame(), g = ez(f, 5, 13, 0, 1) - ez(f, 27, 36, 0, 1);
  return <Shot bg="teashop" bz={1.5} bx={-60} by={160} blur={6} from={[-10, 20, 1]} to={[16, -40, 1.22]}>
    <g style={{ filter: "blur(4px)" }}><Guest who="g2" x={960} y={1980} s={1.25} flip f={f} o={1.8} /><Guest who="g1" x={70} y={2000} s={1.25} f={f} o={0.2} /></g>
    <g transform="translate(520 2760) scale(2.5)"><Person who="master" lid={lid(f, 22, 0.24 + g * 0.1)} look={0.7 - g * 1.6} lookY={0.1} brow={g > 0.4 ? "worry" : "calm"} mood={g > 0.4 ? "calm" : "smile"} nod={3 + g * 4 + breathe(f)} lean={g * -2} near={[-6 + g * 22, -520 - g * 96]} nearHand="fist" nearTurn={-16} /></g>
  </Shot>;
};
/** 3. The shadow on the wall tells the truth: a woman with a baby. */
export const Shadow: S = () => {
  const f = useCurrentFrame(), k = ez(f, 0, 9, 0.25, 1), r = Math.sin(f * 0.2) * 4;
  return <Shot bg="wall" from={[20, -20, 1]} to={[-24, 10, 1.17]} night={[830, 1230, 1650]}>
    <g opacity={k * 0.8} style={{ filter: "brightness(.12) sepia(1) blur(5px)" }} transform={`translate(${330 - r * 2} ${1700 - f}) scale(1.42)`}><Person who="ma" noShadow lid={0.7} mood="smile" nod={12 + r * 0.5} near={[190, -500 + r]} nearHand="flat" far={[230, -540]} /><g transform={`translate(262 ${-592 + r * 2}) rotate(${-14 + r}) scale(.92)`}><Baby up={0.5 + Math.sin(f * 0.3) * 0.5} /></g></g>
    <g transform="translate(905 1800) scale(-.86 .86)"><Person who="master" lid={0.55} look={0.4} lookY={0.7} mood="smile" nod={10 + r * 0.5} near={[150, -520 + r]} nearHand="flat" far={[180, -560]} farHand="flat" /></g>
    <g transform="translate(620 1640) scale(1.15)"><path d="M-110 14 H110 V300 H-110Z" fill="#6b4028" {...ink(8)} /><path d="M-134 8 H134 V44 H-134Z" fill="#8f5a38" {...ink(7)} /><Lamp f={f} /></g>
  </Shot>;
};
'''
open("src/Shots.tsx","w").write(head+"\n"+body+"\n"+shots)
v=open("../../Video-1-Kitchen-Lock-English/remotion/src/Composition.tsx").read()
import re
v=v.replace('import { Thumb } from "./Thumb";\n','').replace('<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} />','').replace("LockShort","MuthuShort")
i=v.index('  ["1 She locks up"'); j=v.index('];\nconst Fade')
v=v[:i]+'  ["1 The Master", S.Master],\n  ["2 The glance", S.Glance],\n  ["3 The shadow", S.Shadow],\n'+v[j:]
open("src/Composition.tsx","w").write(v)

v3=open("../Video-3-Widows-Wall/remotion/src/Shots.tsx").read()
core=v3[v3.index("const M = mouths"):v3.index("const YARD:")]
core=core.replace("/** The same drawing as a soft shadow on the wall. */\nexport const Shade","/** The same drawing as a soft shadow on the wall. */\nexport const Shade")
head='''import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BigArm, Body, INK, ink, Knock, Lantern, LOOK, P2, Palm, Person } from "./Art";
import mouths from "./mouth.json";

'''
new='''/** Falling snow in front of the picture; `wind` = sideways speed, `n` = flakes. */
const Snow: React.FC<{ f: number; n?: number; wind?: number; s?: number }> = ({ f, n = 60, wind = 2, s = 1 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{Array.from({ length: n }, (_, i) => { const v = 5 + random("sv" + i) * 9, r = (3.5 + random("sr" + i) * 6) * s, x = ((random("sx" + i) * 1300 + f * wind * (0.6 + random("sw" + i)) + Math.sin(f * 0.07 + i) * 26) % 1300 + 1300) % 1300 - 110, y = (random("sy" + i) * 2050 + f * v) % 2050 - 60; return <ellipse key={i} cx={x} cy={y} rx={r + Math.abs(wind) * 0.2} ry={r} fill="#ece6da" opacity={0.45 + random("so" + i) * 0.4} />; })}</svg>;
/** How far a knock has pushed: 1 at the hit, gone 4 frames later. */
const hit = (f: number, at: number[]) => at.reduce((a, t) => a + (f >= t && f < t + 4 ? 1 - (f - t) / 4 : 0), 0);
/** The fist: draws back before each hit and is on the wood at the hit (0 = on the wood, 1 = back). */
const back = (f: number, at: number[], n = 4) => { let b = 1; for (const t of at) { if (f >= t - n && f <= t) b = Math.min(b, Math.pow((t - f) / n, 0.7)); if (f > t && f < t + n) b = Math.min(b, (f - t) / n); } return b; };
/** The door very close: planks, an iron band with nails, the ring. The gap between the two leaves is at x = 640. */
const Wood: React.FC<{ glow?: number }> = ({ glow = 0 }) => <g><rect x="-500" y="-500" width="2100" height="2900" fill="#87563a" />{[-360, -140, 90, 330, 860, 1090, 1310].map((x, i) => <g key={x}><rect x={x} y="-500" width={i === 3 ? 310 : 224} height="2900" fill={i % 2 ? "#7c4d30" : "#91603e"} /><path d={`M${x} -500 V2400`} {...ink(9)} opacity=".8" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x + 40 + k * 42} ${-300 + random("wa" + i + k) * 500} q${-18 + random("wb" + i + k) * 36} 340 0 ${600 + random("wc" + i + k) * 900}`} fill="none" stroke="#54301d" strokeWidth={4 + (k % 2) * 3} opacity=".55" strokeLinecap="round" />)}</g>)}<ellipse cx="200" cy="820" rx="30" ry="52" fill="#54301d" opacity=".7" /><ellipse cx="980" cy="1380" rx="26" ry="46" fill="#54301d" opacity=".7" />
  <path d="M628 -500 H654 V2400 H628Z" fill={INK} />{glow ? <path d="M634 -500 H648 V2400 H634Z" fill="#ffc766" opacity={glow} /> : null}{[420, 1560].map((y) => <g key={y}><path d={`M-500 ${y} H1600 V${y + 120} H-500Z`} fill="#4c3d33" {...ink(10)} /><path d={`M-500 ${y + 18} H1600`} stroke="#7a6858" strokeWidth="8" opacity=".7" />{[-60, 160, 400, 560, 730, 900, 1120].map((x) => <circle key={x} cx={x} cy={y + 60} r="22" fill="#6b5a4b" {...ink(6)} />)}</g>)}</g>;
/** Low string bed seen from the side; mattress top at y = 0, from x = 0 to w. */
const Bed: React.FC<{ w: number }> = ({ w }) => <g>{[40, w - 70].map((x) => <path key={x} d={`M${x} 60 h34 l-5 150 h-24Z`} fill="#4b2b1b" {...ink(7)} />)}<path d={`M0 58 H${w} V104 H0Z`} fill="#6b4028" {...ink(7)} /><path d={`M8 0 Q${w / 2} -14 ${w - 8} 0 Q${w + 6} 34 ${w - 8} 64 H8 Q-8 34 8 0Z`} fill="#cdbb98" {...ink(7)} /><path d={`M20 34 Q${w / 2} 46 ${w - 20} 34`} fill="none" {...ink(3.5)} opacity=".45" /></g>;

/** 1. Three knocks in the lantern light; an old man at a door in the snow; inside, her eyes open. */
const KNOCKS = [5, 12, 19, 25];
const Fist: React.FC = () => { const f = useCurrentFrame(), b = back(f, KNOCKS), h = hit(f, KNOCKS), sw = Math.sin(f * 0.24) * 5;
  return <Shot bg="table" from={[-90, 110, 1.02]} to={[90, 0, 1.5]} night={[210, 1180, 1500]} over={<Snow f={f} n={26} wind={5} />}>
    <g transform={`translate(${h * 9} ${h * 3})`}><Wood /></g>
    {h > 0 ? <g opacity={h} fill="none" stroke="#ffe6b0" strokeWidth="9" strokeLinecap="round">{[-50, -15, 20, 55].map((a) => <path key={a} transform={`translate(650 900) rotate(${a})`} d={`M${70 + (1 - h) * 40} 0 h${50 + h * 30}`} />)}</g> : null}
    <g style={{ filter: "blur(9px)" }} opacity=".34"><g transform={`translate(${600 - b * 130} ${950 + b * 60}) rotate(${-b * 12}) scale(1.02)`}><path d="M-250 120 L-1000 760 L-820 1010 L-90 318 Q40 160 20 -30 Q-120 -110 -250 120Z" fill={INK} /></g></g>
    <g transform={`translate(${612 - b * 190} ${880 + b * 60}) rotate(${-b * 14}) scale(1.06)`}><Knock who="susar" /></g>
    <g transform={`translate(150 1040) rotate(${sw}) scale(2.1)`}><Lantern f={f} /></g></Shot>; };
const AtDoor: React.FC = () => { const f = useCurrentFrame(), K = [24, 31, 38], b = back(f, K), k = 0.8, x = 410, y = 1585;
  return <Shot bg="dalan" from={[-50, 150, 1]} to={[60, 40, 1.5]} night={[540, 1230, 1150]} over={<Snow f={f + 90} n={80} wind={4} />}>
    <g transform={`translate(${x} ${y}) scale(${k})`}><Person who="susar" lean={7 + breathe(f)} nod={ez(f, 6, 18, 9, 1)} look={0.8} lid={lid(f, 14, 0.24)} brow="worry" near={[196 - b * 70, -700 + b * 26]} nearBend={1} nearHand="fist" nearTurn={-30} far={[150, -470]} farHand="fist" /></g>
    <g transform={`translate(${x + 178 * k} ${y - 438 * k}) rotate(${Math.sin(f * 0.2) * 5}) scale(.72)`}><Lantern f={f} /></g></Shot>; };
const Wakes: React.FC = () => { const f = useCurrentFrame(), o = ez(f, 5, 8, 1, 0), t = ez(f, 5, 10, 0, 1);
  return <Shot bg="kamra" from={[-40, -60, 1.02]} to={[30, 40, 1.4]} bz={1.7} by={-200} blur={8} night={[640, 1000, 1350]}><path d="M905 -200 H925 V1300 H905Z" fill="#ffcf7a" opacity={0.55 + Math.sin(f * 0.6) * 0.12} style={{ filter: "blur(7px)" }} />
    <path d="M-300 1330 Q540 1270 1400 1330 V2500 H-300Z" fill="#cdbb98" {...ink(9)} /><path d="M150 1290 Q120 1040 330 1010 Q600 960 850 1040 Q950 1180 880 1320 Q520 1400 150 1290Z" fill="#e0d2b4" {...ink(9)} /><path d="M210 1240 Q240 1100 330 1060 M820 1090 Q870 1190 830 1280" fill="none" {...ink(5)} opacity=".4" />
    <g transform={`translate(${1790 + t * 8} ${1330 - t * 26}) rotate(${t * 2.4})`}><g transform="scale(1.55)"><Person who="bahu" pose="lie" noShadow lid={Math.max(0, o)} look={ez(f, 9, 14, 0, 0.9)} lookY={ez(f, 9, 14, 0, 0.5)} brow={f > 5 ? "up" : "calm"} mouth={ez(f, 7, 12, 0, 0.16)} /></g></g>
    <path d="M770 1500 Q760 1130 930 1060 Q1140 1000 1500 1040 V2500 H700Z" fill="#8a4a3a" {...ink(10)} /><path d="M830 1480 Q830 1210 970 1130 M960 1500 Q980 1290 1120 1190" fill="none" {...ink(5)} opacity=".5" /><path d="M772 1430 Q790 1150 940 1084 Q1140 1030 1500 1066" fill="none" stroke="#c79a45" strokeWidth="16" opacity=".85" /></Shot>; };
export const Knocks: S = () => { const f = useCurrentFrame(); return f < 46 ? <Fist /> : f < 85 ? <Sequence from={46}><AtDoor /></Sequence> : <Sequence from={85}><Wakes /></Sequence>; };

/** 2. His hand goes to the ring of the door, stops, and sinks again. */
export const NeverIn: S = () => { const f = useCurrentFrame(), r = ez(f, 0, 11, 0, 1), d = ez(f, 15, 27, 0, 1), hx = 110 + r * 100 - d * 70, hy = -470 - r * 150 + d * 120;
  return <Shot bg="dalan" from={[90, 30, 1.24]} to={[10, 90, 1.5]} bz={1.55} bx={-40} by={-120} blur={3.5} night={[330, 1560, 1500]} over={<Snow f={f + 150} n={50} wind={3} s={1.2} />}>
    <g transform="translate(400 2040) scale(1.42)"><Person who="susar" lean={6 - d * 5} nod={ez(f, 14, 26, 6, 15)} look={0.7} lookY={ez(f, 13, 22, 0.1, 0.9)} lid={ez(f, 13, 24, 0.18, 0.5)} brow="worry" mood="sad" far={[hx, hy]} farHand="open" farTurn={ez(f, 14, 24, -8, 24)} near={[-86, -450]} /></g>
    <g transform={`translate(${290 + Math.sin(f * 0.22) * 3} 1436) rotate(${Math.sin(f * 0.22) * 4}) scale(1.25)`}><Lantern f={f} /></g></Shot>; };

/** 3. He leans to the gap in the door; inside she sits up, the light lies under the door. */
const Leans: React.FC = () => { const f = useCurrentFrame(), l = ez(f, 0, 26, 0, 1);
  return <Shot bg="table" from={[-60, 20, 1]} to={[50, -70, 1.4]} night={[330, 1440, 1700]} over={<Snow f={f + 180} n={24} wind={4} s={1.3} />}><g transform="translate(330 0)"><Wood /></g>
    <g transform={`translate(${330 + l * 70} 2590) scale(2.12)`}><Person who="susar" noShadow lean={l * 5} nod={4 - l * 6} look={0.8} lookY={ez(f, 8, 16, 0.6, -0.1)} lid={lid(f, 17, 0.2)} brow="worry" far={[176, -590 - l * 50]} farHand="flat" farTurn={-46} near={[-30, -640]} mouth={ez(f, 24, 30, 0, 0.18)} /></g>
    <g transform={`translate(${282 + l * 84} ${1300 + l * 4}) rotate(${Math.sin(f * 0.2) * 4}) scale(1.6)`}><Lantern f={f} /></g></Shot>; };
const Listens: React.FC = () => { const f = useCurrentFrame(), g = 0.75 + Math.sin(f * 0.7) * 0.12;
  return <Shot bg="kamra" from={[-60, 260, 1.2]} to={[0, 300, 1.52]} night={[800, 1340, 1150]}><path d="M650 1384 H990 L1080 1530 H560Z" fill="#ffc766" opacity={g * 0.4} style={{ filter: "blur(14px)" }} /><path d="M652 1378 H988 V1392 H652Z" fill="#ffe2a0" opacity={g} />
    <g transform="translate(-60 1640)"><Bed w={760} /></g><g transform="translate(330 1650) scale(.96)"><Person who="bahu" pose="floor" noShadow lean={ez(f, 0, 10, -8, 3)} nod={ez(f, 2, 12, 8, -3)} look={0.9} lid={lid(f, 15, 0.06)} brow="up" near={[60, -610]} nearHand="fist" far={[100, -590]} /></g>
    <g transform="translate(0 -14)"><path d="M60 1660 Q70 1440 300 1420 Q420 1330 470 1420 Q640 1480 660 1660 Q360 1700 60 1660Z" fill="#8a4a3a" {...ink(8)} /><path d="M80 1620 Q360 1660 646 1620" fill="none" stroke="#c79a45" strokeWidth="13" opacity=".85" /><path d="M210 1650 Q230 1520 310 1450 M470 1650 Q480 1540 450 1450" fill="none" {...ink(4.5)} opacity=".5" /></g></Shot>; };
export const OneQuestion: S = () => { const f = useCurrentFrame(); return f < 31 ? <Leans /> : <Sequence from={31}><Listens /></Sequence>; };
'''
core=core.replace("#fadcb0 26%, #d9ae86 52%, #b18c72 78%, #967867 100%","#ffebcb 26%, #f6d2ac 52%, #dcb89c 78%, #c4a48f 100%")
open("remotion/src/Shots.tsx","w").write(head+core+new+open("_work/new_b.tsx").read()+(open("_work/new_c.tsx").read() if __import__("os").path.exists("_work/new_c.tsx") else ""))
c=open("../Video-3-Widows-Wall/remotion/src/Composition.tsx").read()
import re
c=re.sub(r'import \{ Thumb.*\n','',c); c=re.sub(r'import \{[^}]*\} from "./Shots";','import { Knocks, NeverIn, OneQuestion, Ask1, Whispers, GoesAway, Husband, Mad, BoltOn, EveryNight, HusbandGoes, AloneShot, Coldest, Shivers, Carries, ShutsAll, Warm, Heavy, TwoAgain, Ask2, HearsHim, NoSound, Harder, ArmsStill, BoltBreaks, AirPours, DragsOut, Coughs, ToKnees, LitStove, Morning, HeKnocked, CantFinish, NextNight, BeforeKnock, Awake, TheyThought, Answered } from "./Shots";',c)
c=re.sub(r'= \{ 1: OverWall.*?\};','= { 1: Knocks, 2: NeverIn, 3: OneQuestion, 4: Ask1, 5: Whispers, 6: GoesAway, 7: Husband, 8: Mad, 9: BoltOn, 10: EveryNight, 11: HusbandGoes, 12: AloneShot, 13: Coldest, 14: Shivers, 15: Carries, 16: ShutsAll, 17: Warm, 18: Heavy, 19: TwoAgain, 20: Ask2, 21: HearsHim, 22: NoSound, 23: Harder, 24: ArmsStill, 25: BoltBreaks, 26: AirPours, 27: DragsOut, 28: Coughs, 29: ToKnees, 30: LitStove, 31: Morning, 32: HeKnocked, 33: CantFinish, 34: NextNight, 35: BeforeKnock, 36: Awake, 37: TheyThought, 38: Answered };',c); c=re.sub(r'FADE: Record<number, number> = \{.*?\}','FADE: Record<number, number> = { 7: 8, 11: 8, 13: 8, 34: 10 }',c)
c=c.replace("WallShort","KnockShort"); c=re.sub(r'<Composition id="Thumb".*?/>','',c); c=c.replace('name: "sehan"','name: "dalan"')
open("remotion/src/Composition.tsx","w").write(c)
k=open("../Video-3-Widows-Wall/remotion/src/Cast.tsx").read()
for a,b in(("mistri","susar"),("bewa","bahu"),("larka","shohar"),("baba","jawan")): k=k.replace(f'"{a}"',f'"{b}"')
open("remotion/src/Cast.tsx","w").write(k)
import os
pass

# thumbnail composition
_p="remotion/src/Composition.tsx"; _c=open(_p).read()
if "Thumb" not in _c:
    _c=_c.replace('import shots from','import { Thumb } from "./Thumb";\nimport shots from',1).replace('<Composition id="Cast"','<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast"',1)
    open(_p,"w").write(_c)

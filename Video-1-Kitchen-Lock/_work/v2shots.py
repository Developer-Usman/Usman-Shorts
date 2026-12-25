import re
s=open('_work/v1/Shots.tsx').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def shot(name,code):
    global s
    i=s.index(f'export const {name}: S'); j=s.index('\n};\n',i)+4
    s=s[:i]+code.strip()+'\n'+s[j:]
r('BigPalm, Case, Flame, Hammer,','BigPalm, Case, Flame, Hammer, Hands,')
r('const ShelfLamp:','''const Wrapped: React.FC<{ children: React.ReactNode }> = ({ children }) => <Hands.Provider value="wrap">{children}</Hands.Provider>;
/** Loose end of Amma's long shawl: hangs from her forearm, x,y = the arm, d = how far it swings away. */
const Hang: React.FC<{ x: number; y: number; l: number; d?: number; f: number }> = ({ x, y, l, d = 0, f }) => { const w = Math.sin(f * 0.2) * 8 + d; return <g><path d={`M${x - 34} ${y} Q${x - 40 + w * 0.4} ${y + l * 0.5} ${x - 44 + w} ${y + l} Q${x + w} ${y + l + 16} ${x + 40 + w} ${y + l - 4} Q${x + 52 + w * 0.4} ${y + l * 0.5} ${x + 74} ${y - 16}Z`} fill="#dccfae" {...ink(7)} /><path d={`M${x - 42 + w} ${y + l - 24} Q${x + w} ${y + l - 8} ${x + 40 + w} ${y + l - 28}`} fill="none" stroke="#7d3440" strokeWidth="8" /><path d={`M${x + 8} ${y + 10} Q${x + 4 + w * 0.4} ${y + l * 0.5} ${x + w} ${y + l - 30}`} fill="none" stroke="#a08f68" strokeWidth="5" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${x - 38 + i * 19 + w} ${y + l + 6} v20`} {...ink(4.5)} />)}</g>; };
const ShelfLamp:''')
# 1
r('from={[0, 60, 1]} to={[70, 130, 1.24]} night={[790, 820, 1500]}','bx={-55} from={[105, 60, 1]} to={[125, 130, 1.2]} night={[790, 820, 1500]}')
# 2
shot('LockShut','''export const LockShut: S = () => {
  const f = useCurrentFrame(), s = ez(f, 7, 10, 0, 1, Easing.in(Easing.quad)), k = ez(f, 20, 32, 0, 1), i = ez(f, 10, 17, 0, 1), ky = 1010 - s * 14;
  return <Shot bg="kdoor" bz={2.5} bx={300} by={-330} blur={3} from={[0, 40, 1]} to={[10, 70, 1.2]} night={[620, 900, 1300]}>
    <path d="M250 640 H830 V730 H250Z" fill="#6d675c" {...ink(9)} /><circle cx="300" cy="685" r="17" fill="#3f3b35" {...ink(5)} /><circle cx="780" cy="685" r="17" fill="#3f3b35" {...ink(5)} />
    <g transform={`translate(540 ${ky}) rotate(${Math.sin(f * 0.5) * (f > 9 ? 3 * Math.exp(-(f - 9) / 8) : 0)}) scale(1.9)`}><Lock shut={s} /></g>
    <g transform={`translate(330 ${1190 - s * 14}) rotate(-128) scale(-.92 .92)`}><BigArm who="bahu" /></g>
    <clipPath id="hole"><rect x="540" y="0" width="1200" height="2400" /></clipPath>
    <g clipPath="url(#hole)"><g transform={`translate(${900 - i * 170} ${ky}) scale(-1 ${Math.cos(k * 2.6)})`}><Key /></g></g>
    <g transform={`translate(${925 - i * 170} ${ky + 22}) rotate(${-78 + k * 26}) scale(.85)`}><BigArm who="bahu" /></g>
  </Shot>;
};''')
# 3
shot('Knock','''export const Knock: S = () => {
  const f = useCurrentFrame(), k = Math.max(0, Math.sin(f * 0.62)) ** 2, hx = 806 - 1.4 * (138 + k * 62) - 62;
  return <Shot bg="kdoor" bz={1.25} from={[40, 40, 1]} to={[10, 10, 1.13]} night={[860, 760, 1450]}>
    <g transform="translate(330 1130) scale(.55)"><g transform={`rotate(${k * 5})`}><Lock /></g></g>
    {k > 0.55 ? <path d={`M${hx - 40} 1010 l-44 -34 M${hx - 56} 1060 h-52 M${hx - 40} 1110 l-44 30`} fill="none" {...ink(9)} opacity=".75" /> : null}
    <g transform="translate(850 2220) scale(-1.62 1.62)"><Person who="maa" lid={lid(f, 20, 0.3)} look={0.7} brow="worry" mood="sad" mouth={0.16} nod={4 - k * 3} lean={5 + k * 4} near={[142 + k * 58, -800]} nearBend={1} nearTurn={-10} far={[60, -430]} /></g>
  </Shot>;
};''')
# 5 other room
r('return <Shot bg="kdoor" bz={1.5} bx={-200} by={60} blur={3.5} from={[-20, 260, 1.45]}','return <Shot bg="hut" bz={1.35} bx={-40} by={160} blur={3} from={[-20, 260, 1.45]}')
# 6
i=s.index('const Talkers:');j=s.index('/** 6.');s=s[:i]+'''const Talkers: React.FC<{ f: number; side: 1 | -1; who: Who[]; x: number; back?: boolean }> = ({ f, side, who, x, back }) => <g>{who.map((w, i) => { const near = i === who.length - 1 && !back, p = ez(f, 5, 15, 0, 1); return <g key={i} transform={`translate(${x + i * 138 * side} ${(back ? 1530 : 1650) + (i % 2 ? 24 : 0)}) scale(${(back ? 0.9 : 1) * side} ${back ? 0.9 : 1})`}><Person who={w} lid={lid(f, 12 + i * 9, 0.15)} look={0.8} brow="stern" mouth={Math.max(0, Math.sin(f * 0.7 + i * 2)) * 0.45} nod={breathe(f, i) * 2} lean={near ? p * 5 : 0} {...(near ? { near: [-40 + p * 140, -440 - p * 250] as [number, number], nearHand: p > 0.4 ? "point" as const : "fist" as const } : { arms: i % 2 ? "think" as const : "belt" as const })} /></g>; })}</g>;
'''+s[j:]
shot('Street','''export const Street: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="village" from={[0, 60, 1]} to={[0, 70, 1.16]}>
    <Talkers back f={f + 4} side={1} who={["jawan", "buzurg", "kisan"]} x={0} /><Talkers back f={f + 14} side={-1} who={["kisan", "amma", "tajir"]} x={1080} />
    <Talkers f={f} side={1} who={["kisan", "aurat"]} x={-20} /><Talkers f={f + 3} side={-1} who={["amma", "tajir"]} x={1100} />
    <g transform={`translate(${540 + Math.sin(f * 0.05) * 6} ${1790 + f * 1.2}) scale(${1.1 + f * 0.0016})`}><Person who="bahu" walk={f * 0.2} lid={lid(f, 22, 0.5)} lookY={0.9} brow="worry" mood="sad" nod={12} near={[50, -520]} far={[86, -530]} /></g>
  </Shot>;
};''')
# 8
shot('Raise','''export const Raise: S = () => {
  const f = useCurrentFrame(), u = ez(f, 1, 16, 0, 1, out);
  return <Shot bg="kdoor" bz={1.3} blur={2.5} from={[0, 60, 1]} to={[10, -20, 1.1]} night={[860, 760, 1500]}>
    <g transform="translate(270 1090) scale(.6)"><Lock /></g>
    <g transform="translate(640 2330) scale(-1.5 1.5)"><Person who="beta" lid={0.12} look={0.8} brow="stern" mood="sad" mouth={u * 0.3} lean={-2 - u * 7} nod={-3} near={[-150 - u * 60, -520 - u * 300]} nearBend={-1} nearTurn={20 - u * 40} far={[170, -560]} farHand="open" prop={<g transform={`translate(20 0) rotate(${-70 + u * 20}) scale(.8)`}><Hammer /></g>} /></g>
  </Shot>;
};''')
# 9 from above
r('ez(f, 3, H, -62, 0, Easing.in(Easing.cubic)) : ez(f, H, H + 12, 0, -24)','ez(f, 1, H, 74, 0, Easing.in(Easing.cubic)) : ez(f, H, H + 12, 0, 16)')
r('const f = useCurrentFrame(), H = 11,','const f = useCurrentFrame(), H = 9,')
# 10
i=s.index('export const Shout: S');print(s[i:s.index('\n};\n',i)][:900])
shot('Shout','''export const Shout: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start), p = ez(f, 0, 8, 0, 1, out);
  return <Shot bg="door" bx={60} by={40} from={[0, 40, 1]} to={[0, -10, 1.14]} night={[330, 900, 1600]}>
    <g transform="translate(270 1960) scale(1.2)"><Person who="bahu" lid={lid(f, 18, 0.55)} lookY={0.8} look={0.4} brow="worry" mood="sad" nod={9 + p * 4} lean={-p * 3} arms="belt" /></g>
    <g transform="translate(650 1990) scale(-1.3 1.3)"><Person who="beta" lid={0.05} look={0.9} brow="stern" mouth={Math.max(0.15, m)} nod={-2 + m * 5} lean={2 + p * 4} near={[-110 - p * 100, -420 - p * 290]} nearBend={-1} nearHand="point" nearTurn={0} far={[90, -430]} /></g>
  </Shot>;
};''')
# 11, 12
r('return <Shot bg="kdoor" bz={1.8} bx={-260} by={160} blur={5}','return <Shot bg="door" bz={1.6} bx={-120} by={160} blur={5}')
r('return <Shot bg="kdoor" bz={2} bx={-200} by={-300} blur={6}','return <Shot bg="door" bz={1.8} bx={120} by={-260} blur={6}')
# 14
r('from={[-60, 0, 1.02]} to={[-110, 40, 1.26]} night={[420, 1000, 1500]}','from={[-10, 0, 1]} to={[-30, 40, 1.17]} night={[420, 1640, 1900]}')
r('<Glow x={420} y={1050} r={760} f={f} o={0.6} />\n    <g transform={`translate(${900 - ez(f, 0, 36, 0, 60)} 2240) scale(-1.46 1.46)`}>','<Glow x={420} y={1640} r={620} f={f} o={0.5} />\n    <g transform={`translate(${880 - ez(f, 0, 36, 0, 40)} 2080) scale(-1.24 1.24)`}>')
# 15
shot('ByFire','''export const ByFire: S = () => {
  const f = useCurrentFrame(), h = Math.sin(f * 0.16) * 10;
  return <Shot bg="kitchen" blur={1} from={[0, 60, 1]} to={[-60, 80, 1.2]} night={[330, 1300, 1500]}><Stove f={f} />
    <g transform="translate(690 1810) scale(-1.24 1.24)"><Person who="maa" lid={lid(f, 18, 0.35)} look={ez(f, 8, 26, 0.7, -0.2)} lookY={-0.2} brow="up" nod={breathe(f) * 2} lean={4 + ez(f, 0, 36, 0, 4)} near={[166, -600 + h]} nearHand="open" far={[196, -660]} farHand="open" /><g transform="scale(.86)"><Hang x={96} y={-604 + h} l={230 + ez(f, 0, 36, 0, 40)} d={56} f={f} /></g></g>
  </Shot>;
};''')
# 17
shot('Pull','''export const Pull: S = () => {
  const f = useCurrentFrame(), r = ez(f, 0, 9, 460, 0, out), b = ez(f, 13, 26, 0, 1, out), g = ez(f, 8, 12, 0, 1), ax = 500 + b * 130, bx = 800 + r + b * 90;
  return <Shot bg="kitchen" from={[10, 70, 1.02]} to={[40, 90, 1.12]} night={[380, 1300, 1700]}><Stove f={f} />
    <g transform={`translate(${ax} 1820) scale(-1.2 1.2)`}><Person who="maa" lid={f > 11 ? 0 : 0.35} look={f > 11 ? -0.5 : 0.4} brow="up" mouth={f > 11 ? 0.4 : 0} lean={6 - b * 17} nod={-b * 8} near={[150 - b * 30, -590 - b * 90]} nearHand="open" far={[180, -640 - b * 40]} farHand="open" /><g transform="scale(.86)"><Hang x={80 - b * 30} y={-600 - b * 40} l={240 - b * 20} d={60 - b * 130} f={f} /></g></g>
    <g transform={`translate(${bx} 1840) scale(-1.24 1.24)`}><Person who="beta" pose={f < 9 ? "run" : "stand"} walk={f * 0.6} lid={0} look={0.6} brow="up" mouth={0.5} lean={f < 9 ? 4 : 9 - b * 22} near={f < 9 ? undefined : [130 + g * 66, -600]} nearHand="flat" nearTurn={16} /></g>
  </Shot>;
};''')
# 19-20 wrapped, 20 loose bandage
i=s.index('export const Burned: S');shot('Burned','''export const Burned: S = () => {
  const f = useCurrentFrame(), j = Math.sin(f * 1.3) * 3, o = ez(f, 5, 22, 0, 1), y = 1310;
  return <Shot bg="table" from={[0, 0, 1]} to={[0, 10, 1.16]} night={[540, 1000, 1600]}><Glow x={100} y={500} r={900} f={f} o={0.3} /><Wrapped>
    <g transform={`translate(330 ${y + j}) rotate(-98) scale(1.24 -1.24)`}><BigPalm who="bahu" /></g><g transform={`translate(750 ${y - j}) rotate(-82) scale(1.24)`}><BigPalm who="bahu" loose={o} /></g>
    <path d={`M700 ${y - 40} Q${640 - o * 20} ${y + 120 * o} ${664 + Math.sin(f * 0.3) * 8} ${y - 30 + o * 330} L${722 + Math.sin(f * 0.3) * 8} ${y - 26 + o * 330} Q${706} ${y + 130 * o} 760 ${y - 20}Z`} fill="#e2d8bf" {...ink(7)} opacity={o > 0.05 ? 1 : 0} /></Wrapped>
  </Shot>;
};''')
# memories, before Forgets
i=s.index('/** 21. ')
s=s[:i]+'''/** 21. Memory: every evening she feeds Amma first. */
export const Fed: S = () => {
  const f = useCurrentFrame(), g = ez(f, 4, 18, 0, 1), c = f > 18 ? Math.abs(Math.sin(f * 0.38)) * 0.3 : g * 0.4;
  return <Memory><Shot bg="home" by={-60} from={[0, 60, 1.04]} to={[0, 30, 1.24]}><Hands.Provider value="bare">
    <g transform="translate(320 1700) scale(1.24)"><Person who="maa" pose="floor" lid={lid(f, 26, 0.25)} look={0.8} mood="smile" mouth={c} nod={g * 4 + breathe(f)} near={[40, -470]} far={[90, -470]} /></g>
    <g transform="translate(800 1705) scale(-1.24 1.24)"><Person who="bahu" pose="floor" lid={lid(f, 34, 0.25)} look={0.8} mood="smile" nod={4 + breathe(f, 2)} lean={3 + g * 4} near={[90 + g * 100, -540 - g * 150]} nearTurn={-10} prop={<path d="M44 -34 Q96 -52 112 -6 Q104 36 50 28Z" fill="#d9b06c" {...ink(5)} />} far={[120, -480]} farHand="open" /></g>
    <g transform="translate(550 1680)"><ellipse rx="150" ry="36" fill="#8a7358" {...ink(7)} /><ellipse cy="-14" rx="104" ry="24" fill="#d9b06c" {...ink(5)} /></g></Hands.Provider>
  </Shot></Memory>;
};
const Memory: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill>{children}<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 52%, transparent 44%, rgba(255,236,196,.62) 100%)" }} /></AbsoluteFill>;
/** 22. Memory: her bare hands between the shawl and the fire. */
export const Saved: S = () => {
  const f = useCurrentFrame(), g = ez(f, 3, 15, 0, 1), u = ez(f, 20, 40, 0, 1), s = Math.sin(f * 0.3) * 14, sh = f > 14 && f < 24 ? Math.sin(f * 2.6) * 7 : 0;
  return <Memory><Shot bg="kitchen" bz={2} bx={380} by={-560} blur={6} from={[0, 40, 1]} to={[0, 0, 1.18]} night={[500, 1300, 1700]}><Hands.Provider value="bare">
    <path d="M-300 1560 Q540 1500 1400 1560 V2500 H-300Z" fill="#a9683f" {...ink(9)} /><ellipse cx="500" cy="1560" rx="430" ry="76" fill="#2a150c" {...ink(9)} />
    <g transform="translate(500 1570) scale(2.3 1.75)"><Flame f={f} /></g>
    <g transform={`translate(${sh + u * 90} ${-u * 300})`}>
      <path d={`M430 -400 Q${400 + s} 420 ${400 + s} 1130 Q${500 + s} 1190 ${640 + s} 1110 Q${690 + s * 0.6} 420 960 -400Z`} fill="#dccfae" {...ink(10)} /><path d={`M560 -300 Q${490 + s} 420 ${490 + s} 1120`} fill="none" stroke="#a08f68" strokeWidth="9" /><path d={`M${404 + s} 1080 Q${510 + s} 1140 ${640 + s} 1060`} fill="none" stroke="#7d3440" strokeWidth="13" />
      <g opacity={1 - u} transform={`translate(${470 + s} 1160) scale(.55 .7)`}><Flame f={f + 7} seed={3} /></g>
      <g transform={`translate(${350 + s - (1 - g) * 420} 1000) rotate(-104) scale(-.95 .95)`}><BigArm who="bahu" /></g><g transform={`translate(${690 + s + (1 - g) * 460} 960) rotate(108) scale(.95)`}><BigArm who="bahu" /></g></g>
    <Glow x={520} y={1250} r={820} f={f} o={0.6} />{Array.from({ length: 12 }, (_, i) => { const t = (f * 0.03 + random("sv" + i)) % 1; return <circle key={i} cx={330 + random("sx" + i) * 380 + Math.sin(f * 0.1 + i) * 30} cy={1300 - t * 1000} r={5 + random("sr" + i) * 7} fill="#ffc25e" opacity={1 - t} />; })}</Hands.Provider>
  </Shot></Memory>;
};
'''+s[i:]
# lock on the floor: fire stays in frame
r('from={[0, -60, 1]} to={[-10, 60, 1.32]} night={[420, 780','from={[0, 10, 1]} to={[0, -20, 1.2]} night={[420, 780')
# kneel
r('<g transform={`translate(360 ${1890 - (1 - k) * 30}) scale(1.28)`}><Person who="beta" pose="kneel"','<g transform={`translate(300 ${1890 - (1 - k) * 30}) scale(1.28)`}><Person who="beta" pose="kneel"')
# 26 morning
i=s.index('export const Morning: S');shot('Morning','''export const Morning: S = () => {
  const f = useCurrentFrame(), h = ez(f, 4, 20, 0, 1), g = ez(f, 24, 40, 0, 1), s = ez(f, 36, 41, 0, 1);
  return <Shot bg="kdoor" by={-30} from={[-10, -30, 1.3]} to={[-10, 100, 1.02]}><Wrapped>
    <path d="M700 -300 H1200 L700 2300 H-200Z" fill="#ffe7ad" opacity=".2" />
    <g transform={`translate(400 ${1050 + (1 - h) * 50}) scale(.44)`}><Lock brass shut={s} /></g>
    <g transform="translate(640 1650) scale(-1.04 1.04)"><Person who="beta" lid={lid(f, 30, 0.3)} look={f > 50 ? -0.9 : 0.8} brow={f > 50 ? "worry" : "calm"} mood={f > 40 ? "smile" : "calm"} nod={ez(f, 48, 58, 4, 10) + breathe(f, 3) * 2} lean={Math.sin(f * 0.1) * 2} near={[166 + h * 12, -520 - h * 46]} far={[200, -590]} /></g>
    <g transform="translate(300 1680) scale(1.05)"><Person who="maa" pose="floor" lid={lid(f, 22, 0.25)} look={0.8} mood="smile" mouth={g * 0.35 * (f < 52 ? 1 : Math.abs(Math.sin(f * 0.4)))} nod={g * 4 + breathe(f)} near={[40, -470]} far={[90, -470]} /></g>
    <g transform="translate(830 1690) scale(-1.08 1.08)"><Person who="bahu" pose="floor" lid={lid(f, 36, 0.3)} look={0.8} mood="smile" nod={4 + breathe(f, 2)} lean={3 + g * 4} near={[110 + g * 88, -560 - g * 130]} nearTurn={-10} prop={<path d="M44 -34 Q96 -52 112 -6 Q104 36 50 28Z" fill="#d9b06c" {...ink(5)} />} far={[120, -480]} farHand="open" /></g>
    <g transform="translate(565 1665)"><ellipse rx="140" ry="32" fill="#8a7358" {...ink(7)} /><ellipse cy="-13" rx="98" ry="22" fill="#d9b06c" {...ink(5)} /></g></Wrapped>
  </Shot>;
};''')
for n in ('Turns','Forgets','Kneels'):
    i=s.index(f'export const {n}: S');j=s.index('\n};\n',i);b=s[i:j]
    k=b.index('>',b.index('night='));
    b=b[:k+1]+'<Wrapped>'+b[k+1:b.rindex('</Shot>')]+'</Wrapped></Shot>;'
    s=s[:i]+b+s[j:]
open('remotion/src/Shots.tsx','w').write(s)
c=open('_work/v1/Composition.tsx').read()
a='["21 She forgets", S.Forgets], ["22 On the fire", S.LockFloor], ["23 He kneels", S.Kneels], ["24 Morning", S.Morning, 10],'
assert a in c
c=c.replace(a,'["21 She feeds her", S.Fed, 8], ["22 Bare hands", S.Saved], ["23 She forgets", S.Forgets, 8], ["24 On the fire", S.LockFloor], ["25 He kneels", S.Kneels], ["26 Morning", S.Morning, 10],')
open('remotion/src/Composition.tsx','w').write(c)
import json;P=json.load(open('project.json'));P['duration']=52.0;json.dump(P,open('project.json','w'),indent=1)

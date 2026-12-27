/** 13. Two empty chairs, garlands, one lamp. */
export const S13: S = () => { const f = useCurrentFrame();
  return <Shot bg="andar" from={[0, 90, 1.0]} to={[-10, -10, 1.4]} blur={3} night={[540, 1500, 1200 - f * 6]} tint={NIGHT}>
    {[300, 800].map((x, i) => <g key={x} transform={`translate(${x} ${1560 + i * 10}) scale(${i ? -0.98 : 0.98} .98)`}><Chair />{i ? <g transform="translate(-60 -884) rotate(4)"><path d="M-70 40 Q-60 -40 0 -44 Q70 -40 80 40 Q0 70 -70 40Z" fill="#c9a24f" {...ink(7)} /><path d="M-62 34 Q-52 -30 -10 -40 Q-40 0 -30 50Z" fill="#8f6d2a" opacity=".7" /></g> : <path d="M-150 -850 Q-60 -890 20 -850 L34 -520 Q-10 -490 -40 -530 Q-80 -490 -160 -520Z" fill="#ddd2b8" {...ink(7)} />}
      <g transform="translate(-66 -640)">{Array.from({ length: 15 }, (_, q) => { const a = Math.PI * (q / 14); return <circle key={q} cx={-Math.cos(a) * 96 + Math.sin(f * 0.1 + i) * 5} cy={Math.sin(a) * 230 - 60} r="24" fill={q % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} />; })}</g></g>)}
    <g transform="translate(550 1660) scale(1.5)"><Lamp f={f} /></g><g fill="none" stroke="#fff1d6" strokeWidth="9" strokeLinecap="round" opacity=".5"><path d={`M620 1460 q${26 * Math.sin(f * 0.22)} -80 0 -150 q${-34 * Math.sin(f * 0.22)} -80 ${16 * Math.sin(f * 0.16)} -170`} /></g></Shot>; };
/** 14. One daughter picks up the file. */
export const S14: S = () => { const f = useCurrentFrame(), h = ez(f, 2, 16, 0, 1);
  return <Shot bg="andar" from={[-10, 40, 1.04]} to={[40, -60, 1.38]} bz={1.4} by={40} blur={7} night={[720, 1100, 2000]}>
    <g transform="translate(400 2420) scale(1.86)"><Person who="beti" noShadow nod={ez(f, 3, 22, 12, -4)} look={ez(f, 14, 24, 0.5, 0.8)} lookY={ez(f, 12, 24, 0.8, -0.1)} lid={ez(f, 10, 22, 0.42, 0.1)} brow="stern" near={[ez(h, 0, 1, 150, 128), ez(h, 0, 1, -430, -590)]} nearHand="flat" nearTurn={-30} far={[ez(h, 0, 1, 180, 190), ez(h, 0, 1, -430, -560)]} prop={<g transform="translate(66 -30) rotate(26) scale(.92)"><CaseFile /></g>} /></g></Shot>; };

/** 15. The test he refuses. */
const Swab: React.FC = () => <g><path d="M0 0 H-330" {...ink(20)} /><path d="M0 0 H-330" stroke="#f3ecd8" strokeWidth="10" /><path d="M-330 -20 Q-420 -34 -424 0 Q-420 34 -330 20Z" fill="#f8f4e8" {...ink(6)} /></g>;
const Offered: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="ward" from={[-10, 30, 1.04]} to={[30, -20, 1.28]} bz={1.3} blur={5}>
    <g transform="translate(860 2260) scale(-1.62 1.62)"><Person who="doctor" noShadow lean={ez(f, 0, 14, 0, 6)} nod={3} look={0.8} lid={lid(f, 16)} brow="up" near={[ez(f, 0, 12, 90, 188), ez(f, 0, 12, -560, -740)]} nearTurn={-6} prop={<g transform="translate(36 0) scale(-.42 .42)"><Swab /></g>} /></g>
    <g transform="translate(250 2280) scale(1.62)"><Person who="nakliBabu" noShadow lean={ez(f, 4, 16, 2, -7)} nod={ez(f, 4, 16, 0, -7)} look={ez(f, 6, 14, 0.8, 0.3)} lid={0.16} brow="up" near={[-30, -460]} /></g></Shot>; };
const Refuses: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 0, 7, 0, 1);
  return <Shot bg="ward" from={[0, 10, 1.05]} to={[30, -40, 1.34]} bz={1.7} by={40} blur={9}>
    <g transform="translate(360 2980) scale(2.2)"><Person who="nakliBabu" noShadow nod={-2 + Math.sin(f * 0.55) * 5} look={Math.sin(f * 0.55) * 0.8} lid={0.26} brow="stern" mouth={lips(f) * 0.8} near={[-20, -470]} far={[ez(h, 0, 1, 130, 226), ez(h, 0, 1, -560, -760)]} farHand="open" farTurn={-14} /></g>
    <g transform={`translate(${ez(f, 5, 14, 1000, 1190)} ${ez(f, 5, 14, 1130, 1010)}) rotate(${ez(f, 5, 14, 0, 34)})`}><Swab /></g></Shot>; };
export const S15: S = () => { const f = useCurrentFrame(); return cut(f, 24, <Offered />, <Refuses />); };

/** 16. Police: he is another man. */
const Photos: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="table" from={[0, 20, 1.02]} to={[10, -10, 1.24]} flat blur={1}>
    <g transform={`translate(330 ${ez(f, 0, 8, 820, 900)}) rotate(-7) scale(1.05)`}><PhotoCard who="nakli" bg="#cdb68a" /></g><g transform={`translate(${ez(f, 4, 13, 1200, 770)} 990) rotate(6) scale(1.05)`}><PhotoCard who="nakliJawan" bg="#a9b09a" flip /></g>
    <g transform={`translate(${ez(f, 12, 20, 1000, 800)} ${ez(f, 12, 20, 1760, 1400) + (f > 20 ? Math.abs(Math.sin((f - 20) * 0.7)) * -22 : 0)}) rotate(158) scale(1.15)`}><BigArm who="sipahi" finger /></g></Shot>; };
const Officer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[-10, 20, 1.04]} to={[30, -40, 1.34]} bz={1.4} by={40} blur={7}>
    <g transform="translate(470 2500) scale(1.86)"><Person who="sipahi" noShadow nod={ez(f, 2, 12, 12, -3)} look={ez(f, 4, 12, 0.3, 0.8)} lookY={ez(f, 4, 12, 0.8, 0)} lid={ez(f, 4, 12, 0.4, 0.12)} brow="stern" mouth={lips(f, 1)} near={[150, -600]} nearTurn={-16} prop={<g transform="translate(56 -30) rotate(18) scale(.44)"><PhotoCard who="nakliJawan" bg="#a9b09a" /></g>} /></g></Shot>; };
export const S16: S = () => { const f = useCurrentFrame(); return cut(f, 28, <Photos />, <Officer />); };

/** 17. The lawyers bring a paper. */
const Lawyer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[-20, 30, 1.03]} to={[30, -10, 1.28]} blur={2.5}>
    <g transform="translate(790 1520) scale(-1.1 1.1)"><Person who="judge" noShadow lean={3} nod={ez(f, 10, 22, -2, 8)} look={0.8} lookY={ez(f, 10, 22, -0.2, 0.7)} lid={0.22} near={[60, -560]} /></g><g transform="translate(500 1130)"><Desk w={640} h={460} /></g>
    <g transform={`translate(${60 + ez(f, 0, 22, 0, 190)} 1800) scale(1.2)`}><Person who="wakeel" walk={f < 22 ? f * 0.36 : undefined} lean={ez(f, 16, 26, 0, 7)} nod={-2} look={0.8} lid={lid(f, 27, 0.16)} brow="up" mood="smile" mouth={lips(f)} near={[ez(f, 12, 24, 120, 196), ez(f, 12, 24, -640, -660)]} nearHand="flat" nearTurn={-4} prop={<g transform="translate(110 -60) rotate(12) scale(.24)"><DeathPaper /></g>} /></g></Shot>; };
const PaperLands: React.FC = () => { const f = useCurrentFrame(), s = ez(f, 22, 26, 0, 1, Easing.in(Easing.quad)), j = f >= 26 && f < 30 ? (f % 2 ? 9 : -9) : 0;
  return <Shot bg="table" from={[0, -20, 1.0]} to={[40, 60, 1.26]} flat blur={1}><g transform={`translate(${540 + j} ${ez(f, 0, 8, 1500, 960)}) rotate(${ez(f, 0, 8, 12, -3)}) scale(1.12)`}><DeathPaper seal={s} /></g>
    <g transform={`translate(${ez(f, 0, 9, 520, 300) - ez(f, 9, 18, 0, 500)} ${ez(f, 0, 9, 1980, 1440) + ez(f, 9, 18, 0, 500)}) rotate(205) scale(1.1)`}><BigArm who="wakeel" /></g></Shot>; };
export const S17: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Lawyer />, <PaperLands />); };

/** 18. The seal runs: a fake. */
const Smears: React.FC = () => { const f = useCurrentFrame(), k = ez(f, 7, 20, 0, 1);
  return <Shot bg="table" from={[60, 90, 1.12]} to={[90, 110, 1.4]} flat blur={1}><g transform="translate(420 760) rotate(-3) scale(1.6)"><DeathPaper smear={k} /></g>
    <g transform={`translate(${ez(f, 0, 7, 1040, 830) - k * 430} ${ez(f, 0, 7, 700, 1085) + k * 50}) rotate(${26 + k * 8}) scale(1.35)`}><BigArm who="judge" finger /></g></Shot>; };
const JudgeSees: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 20, 1.05]} to={[20, -50, 1.36]} bz={1.5} by={-40} blur={8}>
    <g transform="translate(430 2560) scale(1.98)"><Person who="judge" noShadow nod={ez(f, 0, 8, 9, -2)} look={ez(f, 3, 9, 0.2, 0.9)} lookY={ez(f, 3, 9, 0.7, 0)} lid={ez(f, 2, 9, 0.45, 0.08)} brow="stern" near={[176, -500 - ez(f, 0, 9, 0, 40)]} nearTurn={-10} prop={<g transform="translate(60 -40) rotate(20) scale(.3)"><DeathPaper smear={1} /></g>} /></g></Shot>; };
export const S18: S = () => { const f = useCurrentFrame(); return cut(f, 28, <Smears />, <JudgeSees />); };

/** 19. 2022: guilty. */
const Dock: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 40, 1.02]} to={[0, -10, 1.26]} bz={1.1} blur={4}>
    <g transform="translate(180 1660) scale(1.12)"><Person who="sipahi" look={0.8} lid={lid(f, 14, 0.24)} brow="stern" nod={2} arms="belt" /></g><g transform="translate(910 1660) scale(-1.12 1.12)"><Person who="sipahi2" look={0.8} lid={lid(f, 25, 0.24)} brow="stern" arms="belt" /></g>
    <g transform="translate(540 1700) scale(1.2)"><Person who="nakliBoorha" nod={ez(f, 6, 26, -5, 7)} look={ez(f, 5, 18, 0.8, -0.7)} lid={lid(f, 20, 0.24)} brow="worry" mood="sad" near={[ez(f, 4, 18, 60, 120), ez(f, 4, 18, -480, -560)]} far={[ez(f, 4, 18, 100, 160), ez(f, 4, 18, -480, -556)]} /></g>
    <g><path d="M120 1340 H960" {...ink(46)} /><path d="M120 1340 H960" stroke="#8f5a38" strokeWidth="32" />{[200, 370, 540, 710, 880].map((x) => <g key={x}><path d={`M${x} 1350 V1800`} {...ink(34)} /><path d={`M${x} 1364 V1800`} stroke="#6b4028" strokeWidth="21" /></g>)}</g></Shot>; };
const Strikes: React.FC = () => { const f = useCurrentFrame(), a = f < 7 ? ez(f, 0, 7, 44, 0, Easing.in(Easing.cubic)) : ez(f, 9, 18, 0, 12), hit = f >= 7 && f < 14;
  return <Shot bg="court" from={[-20, 30, 1.06]} to={[-30, 50, 1.26]} bz={1.8} by={-300} blur={9}><g transform={`translate(0 ${hit ? (f % 2 ? 9 : -5) : 0})`}><path d="M-200 1330 H1300 V2300 H-200Z" fill="#7a4a2c" {...ink(9)} /><path d="M-200 1330 H1300 V1400 H-200Z" fill="#9a6540" {...ink(7)} /><path d="M160 1250 H560 L590 1350 H130Z" fill="#a06a3e" {...ink(9)} />
    <g transform={`rotate(${a} 1160 1130)`}><g transform="translate(360 1108)"><Gavel /></g><g transform="translate(840 1108) rotate(96) scale(1.1)"><BigArm who="judge" /></g></g></g>
    {hit ? <g stroke="#fff0cc" strokeWidth="16" strokeLinecap="round">{[-165, -140, -40, -15].map((r) => <path key={r} transform={`translate(360 1250) rotate(${r})`} d={`M${170 + (f - 7) * 18} 0 h${90 - (f - 7) * 10}`} />)}</g> : null}</Shot>; };
export const S19: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Dock />, <Strikes />); };

/** 20. Forty-one years of files; the daughter is grey now. */
const Piles: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[0, 60, 1.02]} to={[0, 0, 1.2]} blur={3}>{[250, 560, 860].map((x, c) => Array.from({ length: 11 }, (_, i) => { const at = i * 1.9 + c * 1.3, y = 1540 - i * 82; return f < at ? null : <g key={c + "-" + i} transform={`translate(${x + ((i * 37 + c * 13) % 40) - 20} ${y - Math.max(0, 150 - (f - at) * 38)}) rotate(${((i * 7 + c * 3) % 9) - 4})`}><path d="M-150 -40 H150 V40 H-150Z" fill={["#b08a52", "#9a7340", "#c09a63"][(i + c) % 3]} {...ink(7)} /><path d="M-138 -22 H138 M-138 22 H138" stroke="#efe2be" strokeWidth="8" /><path d="M-30 -40 V40" stroke="#a83a33" strokeWidth="17" /></g>; }))}</Shot>; };
const Grey: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="office" from={[-10, 20, 1.05]} to={[40, -50, 1.36]} bz={1.4} by={40} blur={8}>
    <g transform="translate(430 2420) scale(1.88)"><Person who="betiBari" noShadow nod={ez(f, 2, 18, -4, 9)} look={ez(f, 2, 10, 0.8, 0.2)} lookY={0.4} lid={ez(f, 10, 20, 0.2, 1)} brow="worry" near={[118, -570]} nearHand="flat" nearTurn={-40} far={[170, -540]} tear={ez(f, 8, 24, 0, 0.85)} prop={<g transform="translate(60 -20) rotate(30) scale(.9)"><CaseFile /></g>} /></g></Shot>; };
export const S20: S = () => { const f = useCurrentFrame(); return cut(f, 27, <Piles />, <Grey />); };

/** 21. That first look. */
const FirstLook: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-20, -20, 1.06]} to={[60, -110, 1.6]} bz={1.6} by={60} blur={12}><g style={{ filter: "blur(5px)" }}><Row f={f} y={2300} s={1.6} glad p={[[90, "g1", 1], [980, "g5", 1]]} /></g>
    <g transform="translate(440 3280) scale(2.8)"><Person who="maa" noShadow nod={ez(f, 2, 18, 3, -5)} look={ez(f, 3, 12, 0, 0.9)} lookY={ez(f, 3, 12, 0.4, -0.7)} lid={f > 20 && f < 24 ? 1 : ez(f, 3, 14, 0.4, 0.06)} brow="worry" mood="sad" near={[-40, -420]} /></g></Shot>; };
const BareHead: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[60, -20, 1.0]} to={[190, -170, 1.7]} bz={1.7} by={80} blur={13}><g style={{ filter: "blur(5px)" }}><Row f={f} y={2350} s={1.6} glad p={[[60, "g3", 1], [1010, "g7", -1]]} /></g>
    <g transform="translate(480 3560) scale(-2.8 2.8)"><Person who="nakli" noShadow nod={ez(f, 0, 24, 5, -4)} look={ez(f, 8, 18, 0.7, -0.9)} lid={0.18} mood="smile" near={[60, -430]} /></g></Shot>; };
export const S21: S = () => { const f = useCurrentFrame(); return cut(f, 34, <FirstLook />, <BareHead />); };

/** 22. His photograph on the wall, still waiting. */
export const S22: S = () => { const f = useCurrentFrame();
  return <Shot bg="hut" from={[0, 60, 1.02]} to={[10, -30, 1.4]} bz={1.35} by={-120} blur={5} night={[540, 1330, 1500]} tint={NIGHT}>
    <path d="M230 1360 H850 V1404 H230Z" fill="#6b4028" {...ink(8)} /><g transform={`translate(540 900) rotate(${-2 + Math.sin(f * 0.14) * 1.2}) scale(1.35)`}><path d="M-60 -262 L0 -330 L60 -262" fill="none" {...ink(6)} /><path d="M-236 -286 H236 V286 H-236Z" fill="#8f5a38" {...ink(8)} /><PhotoCard who="ladka" scar flip bg="#cdb68a" /></g>
    <g transform={`translate(${ez(f, 0, 20, 260, 330)} 1342) scale(1.5)`}><Lamp f={f} /></g></Shot>; };
/** 23. The boy walks into the evening and is gone. */
export const S23: S = () => { const f = useCurrentFrame(), k = ez(f, 0, 58, 0, 1, Easing.linear), s = 0.95 - k * 0.62;
  return <Shot bg="sarak" from={[20, 30, 1.0]} to={[-10, -60, 1.3]} blur={1.5}>
    <g opacity={ez(f, 26, 54, 1, 0)} transform={`translate(${470 + k * 90} ${1680 - k * 500}) scale(${-s} ${s})`}><Person who="ladka" scar walk={f * 0.34} nod={ez(f, 4, 14, 0, -4)} look={ez(f, 4, 14, 0.2, 0.8)} lid={lid(f, 17, 0.14)} mood="smile" near={[-10, -500]} /><g transform="scale(.8)"><g transform="translate(-14 -536)"><SchoolBag l={150} /></g></g></g>
    <g transform={`translate(${ez(f, 20, 60, 130, 170)} 2680) scale(1.75)`}><Person who="maa" noShadow nod={ez(f, 30, 54, -6, 7)} look={0.9} lookY={ez(f, 30, 50, -0.2, 0.5)} lid={ez(f, 34, 54, 0.16, 0.62)} brow="worry" mood="sad" near={[34, -600]} nearHand="flat" nearTurn={-10} far={[ez(f, 8, 24, 100, 220), ez(f, 8, 24, -440, -760) + ez(f, 38, 58, 0, 200)]} farHand="open" tear={ez(f, 40, 66, 0, 0.8)} /></g></Shot>; };

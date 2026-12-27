/** 4. Four years later a stranger in saffron walks into the village. */
const Arrives: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="village" from={[-20, 40, 1.0]} to={[20, 10, 1.2]} blur={2}>
    <g transform="translate(150 1420) scale(.72)"><Person who="g5" look={0.9} nod={ez(f, 6, 14, 6, -2)} lid={lid(f, 20, 0.2)} brow="up" near={[70, -700]} /></g><g transform="translate(930 1430) scale(-.72 .72)"><Person who="g4" look={0.9} nod={ez(f, 4, 12, 6, -3)} lid={0.16} brow="up" arms="chest" /></g><g transform="translate(790 1400) scale(-.7 .7)"><Person who="g3" look={0.9} lid={lid(f, 9)} lean={3} /></g>
    <g transform={`translate(${340 + f * 6.6} ${1590 + f * 2.2}) scale(${1.02 + f * 0.004})`}><Person who="nakli" walk={f * 0.34} nod={3} look={0.4} lookY={0.2} lid={lid(f, 16, 0.24)} near={[128, -548 + Math.sin(f * 0.34) * 8]} nearHand="flat" nearTurn={-8} far={[92, -420]} /><g transform={`translate(214 ${-578 + Math.sin(f * 0.34) * 8})`}><Bowl /></g></g></Shot>; };
const Feet: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="village" from={[-30, 0, 1.04]} to={[40, 0, 1.2]} bz={1.7} by={-260} blur={6}>
    <g transform={`translate(${330 + f * 15} 1420) scale(2.5)`}><Person who="nakli" walk={f * 0.36 + 1} near={[-40, -500]} /></g>
    <g fill="#e6c48c" opacity=".55" style={{ filter: "blur(9px)" }}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={180 + i * 90 + f * 9} cy={1470 - ((f * 3 + i * 17) % 60)} r={28 + ((f * 2 + i * 13) % 40)} />)}</g></Shot>; };
export const S4: S = () => { const f = useCurrentFrame(); return cut(f, 36, <Arrives />, <Feet />); };

/** 5. The beggar says he is the lost boy. */
const Begs: React.FC = () => { const f = useCurrentFrame(), c = ez(f, 8, 16, 0, 1, Easing.in(Easing.quad));
  return <Shot bg="gali" from={[60, 60, 1.05]} to={[110, 20, 1.3]} bz={1.3} blur={5}>
    <g transform="translate(300 2140) scale(1.5)"><Person who="nakli" noShadow lean={4} nod={4} look={0.8} lid={lid(f, 18, 0.24)} brow="worry" near={[178, -560]} nearHand="flat" nearTurn={-6} far={[120, -480]} /><g transform="translate(262 -592)"><Bowl coins={f > 15 ? 3 : 2} /></g></g>
    <g transform="translate(980 2140) scale(-1.5 1.5)"><Person who="g7" noShadow lean={3} nod={3} look={0.7} lookY={0.4} lid={0.22} near={[150, -720 + c * 6]} nearHand="flat" nearTurn={10} /></g>
    {f > 6 && f < 17 ? <ellipse cx="716" cy={1090 + c * 150} rx="28" ry="12" fill="#d9d2bd" {...ink(5)} transform={`rotate(${c * 160} 716 ${1090 + c * 150})`} /> : null}</Shot>; };
const Claims: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="gali" from={[20, 40, 1.04]} to={[-30, -30, 1.36]} bz={1.5} by={40} blur={8}>
    <Row f={f} y={2080} s={1.32} o={2} p={[[90, "g5", 1], [330, "g3", 1], [840, "g4", -1], [1030, "g2", -1]]} />
    <g transform="translate(560 2700) scale(-2.06 2.06)"><Person who="nakli" noShadow nod={ez(f, 2, 14, 7, -4)} look={ez(f, 4, 12, -0.2, 0.7)} lid={lid(f, 21, 0.18)} brow="worry" mouth={lips(f, 1) + 0.1} near={[ez(f, 2, 12, -10, 36), ez(f, 2, 12, -460, -616)]} nearHand="flat" nearTurn={-14} /></g></Shot>; };
export const S5: S = () => { const f = useCurrentFrame(); return cut(f, 27, <Begs />, <Claims />); };

/** 6. The rich father, nearly blind. */
const Stick: React.FC = () => <g><path d="M0 -20 V560" {...ink(30)} /><path d="M0 -20 V560" stroke="#8f5a38" strokeWidth="18" /><circle cy="-30" r="27" fill="#c79a45" {...ink(6)} /></g>;
const RichRoom: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[0, 60, 1.0]} to={[-20, 40, 1.2]} blur={2}>
    <g transform="translate(500 1700) scale(1.18)"><Chair /><Person who="baap" pose="sit" nod={ez(f, 6, 22, 5, -5)} look={ez(f, 5, 18, -0.2, 0.7)} lid={lid(f, 14, 0.3)} near={[222, -636]} far={[226, -650]} /><g transform="translate(246 -498)"><Stick /></g></g>
    <g transform={`translate(${1040 - ez(f, 0, 26, 0, 100)} 1600) scale(-.92 .92)`}><Person who="g2" nod={8} lookY={0.6} look={0.5} lid={0.3} near={[60, -600]} nearHand="flat" far={[80, -590]} farHand="flat" walk={f < 26 ? f * 0.3 : 0} /></g></Shot>; };
const BlindEyes: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-20, 40, 1.06]} to={[50, -70, 1.42]} bz={1.6} by={60} blur={9}>
    <g transform="translate(440 3080) scale(2.3)"><Person who="baap" noShadow nod={ez(f, 4, 20, -4, 6)} look={ez(f, 4, 20, -0.7, 0.8)} lid={lid(f, 23, 0.1)} brow="worry" near={[-20, -480]} far={[ez(f, 6, 18, 180, 236), ez(f, 6, 18, -600, -800)]} farHand="open" farTurn={-10} /></g></Shot>; };
export const S6: S = () => { const f = useCurrentFrame(); return cut(f, 33, <RichRoom />, <BlindEyes />); };

/** 7. "If you say he is my son, I will keep him." */
const FeelsFace: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame(), h = ez(f, 0, 10, 0, 1);
  return <Shot bg="baithak" from={[0, 20, 1.04]} to={[20, -40, 1.3]} bz={1.4} by={60} blur={6}>
    <g transform="translate(860 2380) scale(-1.72 1.72)"><Person who="nakli" noShadow nod={ez(f, 6, 20, -2, 7)} look={0.6} lid={ez(f, 16, 26, 0.2, 0.55)} mood={f > 26 ? "smile" : "calm"} near={[-90, -400]} /></g>
    <g transform="translate(250 2400) scale(1.74)"><Person who="baap" noShadow lean={4} nod={-3 + Math.sin(f * 0.25) * 3} look={0.2} lookY={-0.4} lid={0.16} brow="worry" mouth={m} near={[-20, -460]} far={[ez(h, 0, 1, 170, 226), ez(h, 0, 1, -560, -800 + Math.sin(f * 0.4) * 12)]} farHand="flat" farTurn={-14} /></g></Shot>; };
const Keeps: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-10, 0, 1.02]} to={[40, -40, 1.3]} bz={1.7} by={60} blur={10}>
    <g transform="translate(980 3180) scale(-2.3 2.3)"><Person who="nakli" noShadow nod={ez(f, 4, 14, 2, 8)} look={0.7} lookY={0.4} lid={lid(f, 12, 0.24)} mood="smile" near={[60, -440]} /></g>
    <g transform="translate(330 3080) scale(2.3)"><Person who="baap" noShadow nod={-2 + m * 5} look={0.1} lookY={-0.3} lid={lid(f, 25, 0.14)} brow="up" mouth={m} near={[ez(f, 5, 16, 100, 196), ez(f, 5, 16, -560, -660)]} nearHand="flat" nearTurn={-8} /></g></Shot>; };
export const S7: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start); return cut(f, 56, <FeelsFace m={m} />, <Keeps m={m} />); };

/** 8. She looks for the scar her son has. */
const Searches: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-10, 30, 1.04]} to={[40, -60, 1.34]} bz={1.4} by={50} blur={7}>
    <g transform="translate(800 2560) scale(-1.72 1.72)"><Person who="nakli" noShadow nod={10} look={ez(f, 8, 16, 0.4, -0.7)} lookY={0.4} lid={lid(f, 18, 0.26)} near={[-60, -430]} /></g>
    <g transform="translate(240 2280) scale(1.76)"><Person who="maa" noShadow lean={6} nod={7} look={0.9} lookY={0.2} lid={lid(f, 24, 0.12)} brow="worry" mood="sad" near={[-30, -480]} far={[ez(f, 0, 10, 180, 248), ez(f, 0, 10, -620, -880) + Math.sin(f * 0.5) * 8]} farBend={-1} farHand="flat" farTurn={-20} /></g></Shot>; };
const headShot = (who: Who, f: number, y: number, x: number, extra: { scar?: boolean; memory?: boolean }) => <Shot bg={extra.memory ? "lane" : "baithak"} from={[30, -60, 1.06]} to={[70, -120, 1.42]} bz={1.7} by={60} blur={13} tint={extra.memory ? "#ffe2b0" : undefined}>
  <g transform={who === "ladka" ? "translate(420 3500) scale(-3.4 3.4)" : "translate(420 3560) scale(-2.8 2.8)"}><Person who={who} noShadow scar={extra.scar} nod={3 + Math.sin(f * 0.14) * 2} look={ez(f, 8, 18, 0.7, 0)} lid={lid(f, 20, 0.18)} mood={who === "ladka" ? "smile" : "calm"} near={[-80, -430]} /></g>
  <g transform={`translate(${x} ${y}) rotate(66) scale(1.12)`}><BigArm who="maa" finger /></g></Shot>;
const Remembers: React.FC = () => { const f = useCurrentFrame(); return headShot("ladka", f, ez(f, 6, 30, 690, 850), ez(f, 0, 8, 1000, 765) - ez(f, 8, 30, 0, 50), { scar: true, memory: true }); };
export const S8: S = () => { const f = useCurrentFrame(); return cut(f, 31, <Searches />, <Remembers />); };
/** 9. The same place on this man's head: nothing. */
export const S9: S = () => { const f = useCurrentFrame(); return headShot("nakli", f, ez(f, 0, 14, 690, 830) - ez(f, 22, 40, 0, 90), ez(f, 0, 9, 880, 770) + ez(f, 20, 40, 0, 380), {}); };

/** 10. "This liar is not my son." */
const Liar: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[-20, 20, 1.04]} to={[50, -60, 1.38]} bz={1.6} by={50} blur={9}>
    <g transform="translate(430 2880) scale(2.24)"><Person who="maa" noShadow lean={ez(f, 0, 10, 0, 5)} nod={-3 + m * 7} look={0.7} lid={0.08} brow="stern" mouth={m} near={[ez(f, 0, 7, 60, 214), ez(f, 0, 7, -560, -720)]} nearHand="point" nearTurn={0} /></g></Shot>; };
const Points: React.FC<{ m: number }> = ({ m }) => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-10, 40, 1.02]} to={[10, 10, 1.24]} blur={3}>
    <Row f={f} y={1480} s={0.9} o={1} p={[[60, "g1", 1], [330, "g4", 1], [500, "g5", 1], [1040, "g6", -1]]} />
    <g transform="translate(1010 1590) scale(-1 1)"><Person who="baap" nod={ez(f, 4, 14, 0, 9)} look={0} lid={0.4} brow="worry" mood="sad" near={[60, -640]} nearHand="flat" /></g>
    <g transform="translate(850 1720) scale(-1.16 1.16)"><Person who="nakli" lean={ez(f, 3, 12, 2, -6)} nod={ez(f, 6, 16, 0, 8)} look={ez(f, 4, 10, 0.8, -0.8)} lid={0.2} brow="up" near={[ez(f, 2, 10, 60, 128), ez(f, 2, 10, -480, -640)]} nearHand="open" nearTurn={-40} /></g>
    <g transform="translate(260 1740) scale(1.18)"><Person who="maa" lean={5} nod={m * 6} look={0.9} lid={0.08} brow="stern" mouth={m} near={[206, -690]} nearHand="point" /></g></Shot>; };
export const S10: S = ({ start }) => { const f = useCurrentFrame(), m = useTalk(start); return cut(f, 33, <Liar m={m} />, <Points m={m} />); };

/** 11. She takes him to court. */
export const S11: S = () => { const f = useCurrentFrame();
  return <Shot bg="court" from={[0, 40, 1.02]} to={[0, 0, 1.24]} blur={2}>
    <g transform="translate(660 1500) scale(-1.02 1.02)"><Person who="judge" noShadow nod={ez(f, 3, 12, 0, 9)} look={0.5} lookY={0.6} lid={0.24} near={[110, -560]} /></g><g transform="translate(330 1130)"><Desk w={680} h={430} /></g>
    <g transform={`translate(${70 + f * 7} ${1850 - f * 4}) scale(1.06)`}><Person who="maa" walk={f * 0.36} nod={-7} look={0.8} lookY={-0.5} lid={0.14} brow="stern" near={[150, -690]} prop={<g transform="translate(70 0) rotate(20) scale(.7)"><CaseFile /></g>} /></g></Shot>; };

/** 12. He stays, marries, sells the land. */
const Stays: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="baithak" from={[0, 50, 1.03]} to={[-20, 0, 1.24]} blur={2.5}><g transform="translate(560 1780) scale(-1.34 1.34)"><Chair /><Person who="nakliBabu" pose="sit" lean={-4} nod={-6} look={ez(f, 6, 16, 0.8, -0.3)} lid={0.34} mood="smile" near={[ez(f, 2, 12, 60, 76), ez(f, 2, 12, -520, -790)]} nearTurn={-20} far={[190, -470]} /></g></Shot>; };
const Marries: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 0, 9, 0, 1), d = ez(f, 9, 15, 0, 1);
  return <Shot bg="aangan" from={[0, 20, 1.04]} to={[0, -30, 1.24]} bz={1.3} by={50} blur={6} night={[540, 700, 2400]}>{[40, 210, 880, 1040].map((x, i) => <g key={x} transform={`translate(${x} -80)`}><Mala n={[12, 7, 8, 13][i]} f={f} o={i} /></g>)}
    <g transform="translate(270 2180) scale(1.5)"><Person who="nakliBabu" noShadow nod={h * 12} look={0.8} mood="smile" lid={0.2} arms="belt" /></g><g transform="translate(850 2180) scale(-1.5 1.5)"><Person who="biwi" noShadow nod={4} look={0.6} lookY={0.4} lid={0.4} mood="smile" near={[186, -640 - h * 110]} nearHand="flat" nearTurn={-30} far={[210, -640 - h * 110]} farHand="flat" /></g>
    <g transform={`translate(${520 - h * 60 - d * 170} ${1120 - h * 170 + d * 330})`}><ellipse rx="130" ry="150" fill="none" stroke="#6b7a3a" strokeWidth="9" />{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 130} cy={Math.sin(a) * 150} r="28" fill={i % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} />; })}</g></Shot>; };
const Sells: React.FC = () => { const f = useCurrentFrame(), n = Math.floor(ez(f, 2, 26, 0, 6, Easing.linear)), P = ["M60 420 h330 v250 h-330Z", "M430 380 h300 v300 h-300Z", "M120 720 h300 v270 h-300Z", "M470 730 h350 v240 h-350Z", "M90 1050 h360 v260 h-360Z", "M500 1030 h300 v290 h-300Z"];
  return <Shot bg="zameen" from={[-60, -20, 1.0]} to={[20, 30, 1.24]} flat blur={0.5}>{P.slice(0, n).map((d, i) => <g key={i}><path d={d} fill="#2b1a12" opacity=".34" /><path d={d} fill="none" stroke="#a8322a" strokeWidth="16" strokeLinejoin="round" strokeDasharray="42 20" /></g>)}
    <g transform={`translate(${ez(f, 0, 9, 1050, 800)} ${ez(f, 0, 9, 1700, 1330) + Math.sin(f * 0.5) * 16}) rotate(128) scale(1.05)`}><g transform="translate(6 70) rotate(-128)">{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${-24 + i * 14})`} d="M-190 -62 H40 V62 H-190Z" fill={i % 2 ? "#9aa57c" : "#b7bd94"} {...ink(7)} />)}<circle cx="-110" r="26" fill="none" {...ink(5)} opacity=".5" /></g><BigArm who="nakliBabu" /></g></Shot>; };
export const S12: S = () => { const f = useCurrentFrame(); return cut3(f, 28, 46, <Stays />, <Marries />, <Sells />); };

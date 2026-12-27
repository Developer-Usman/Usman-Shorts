/** Somebody talking without sound: the narrator speaks, lips only move. */
const lips = (f: number, o = 0) => Math.max(0, Math.sin(f * 0.75 + o) * 0.34 + Math.sin(f * 0.41 + o) * 0.22);
/** Villagers in a row: [x, who, size sign], feet at y; they sway, some lift an arm. */
const Row: React.FC<{ p: [number, Who, number][]; y: number; s: number; f: number; o?: number; glad?: boolean }> = ({ p, y, s, f, o = 0, glad }) => <>{p.map(([x, w, d], i) => { const q = i + o, up = glad && q % 2 === 0; return <g key={i} transform={`translate(${x} ${y + (glad ? Math.abs(Math.sin(f * 0.27 + q)) * -16 : 0)}) scale(${d * s} ${s})`}><Person who={w} lean={Math.sin(f * 0.16 + q) * 2.2 + 2} nod={Math.sin(f * 0.2 + q * 1.7) * 5} look={0.7} lid={lid(f, 9 + q * 5, 0.18)} brow={q % 3 ? "up" : "calm"} mood={glad ? "smile" : "calm"} mouth={glad ? lips(f, q * 1.3) + 0.12 : lips(f, q)} near={up ? [120 + Math.sin(f * 0.3 + q) * 30, -950 + Math.cos(f * 0.3 + q) * 24] : undefined} nearHand={up ? "open" : undefined} /></g>; })}</>;

/** 1. The village cheers the son who has come home. */
const Cheer: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[0, 40, 1.0]} to={[10, 10, 1.26]} blur={2}>
    <Row f={f} y={1440} s={0.84} glad p={[[40, "g1", 1], [215, "g5", 1], [380, "g3", 1], [700, "g6", -1], [865, "g2", -1], [1040, "g8", -1]]} />
    <g transform="translate(560 1600) scale(-1.02 1.02)"><Person who="nakli" nod={-4 + Math.sin(f * 0.22) * 3} look={Math.sin(f * 0.13) * 0.7} lid={lid(f, 17, 0.16)} mood="smile" near={[ez(f, 0, 9, 60, 118), ez(f, 0, 9, -480, -612)]} nearHand="flat" nearTurn={-38} far={[ez(f, 0, 9, 80, 140), ez(f, 0, 9, -480, -616)]} farHand="flat" farTurn={-40} /><g transform="translate(-92 -716) scale(.72)">{Array.from({ length: 13 }, (_, i) => { const k = i / 12, x = k * 262, y = Math.sin(k * Math.PI) * 250 + Math.sin(f * 0.2 + i) * 3; return <g key={i} transform={`translate(${x} ${y})`}><circle r="31" fill={i % 3 === 2 ? "#a8432a" : "#e0a23a"} {...ink(5)} /><path d="M-16 -6 Q0 -20 16 -6 M-14 10 Q0 -2 14 10" fill="none" {...ink(3)} opacity=".5" /></g>; })}</g></g>
    <Row f={f} y={1900} s={1.04} o={3} glad p={[[30, "g4", 1], [240, "g2", 1], [860, "g7", -1], [1060, "g1", -1]]} /></Shot>; };
const Lifted: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-30, 30, 1.04]} to={[30, -20, 1.3]} bz={1.4} by={60} blur={6}>
    <Row f={f} y={1980} s={1.3} glad p={[[60, "g8", 1], [330, "g6", 1], [800, "g3", -1], [1040, "g5", -1]]} />
    <g transform={`translate(600 ${2520 + Math.sin(f * 0.3) * 10}) scale(-1.86 1.86)`}><Person who="nakli" noShadow lean={Math.sin(f * 0.2) * 2} nod={-5 + Math.sin(f * 0.3) * 4} look={ez(f, 8, 16, 0.8, -0.5)} lid={lid(f, 20, 0.14)} brow="up" mood="smile" mouth={0.3 + lips(f) * 0.5} near={[-150, -930 + Math.sin(f * 0.3) * 16]} nearBend={-1} nearHand="open" far={[230, -930 + Math.cos(f * 0.3) * 16]} farHand="open" /></g></Shot>; };
export const S1: S = () => { const f = useCurrentFrame(); return cut(f, 38, <Cheer />, <Lifted />); };

/** 2. Only the mother does not cheer: she looks at his head. */
const Stares: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[-20, 40, 1.04]} to={[40, -60, 1.42]} bz={1.25} by={40} blur={5}>
    <g opacity=".96" style={{ filter: "blur(2.5px)" }}><Row f={f} y={1820} s={1.12} glad p={[[70, "g1", 1], [270, "g8", 1], [800, "g5", 1], [1010, "g3", 1]]} /></g>
    <g transform="translate(500 2480) scale(1.88)"><Person who="maa" noShadow nod={ez(f, 4, 20, 4, -7)} look={ez(f, 3, 12, -0.3, 0.9)} lookY={ez(f, 6, 18, 0.3, -0.9)} lid={lid(f, 24, 0.12)} brow="worry" mood="sad" near={[ez(f, 6, 20, 20, 44), ez(f, 6, 20, -560, -640)]} nearHand="flat" nearTurn={-26} /></g></Shot>; };
const HisHead: React.FC = () => { const f = useCurrentFrame();
  return <Shot bg="aangan" from={[40, 60, 1.0]} to={[90, -40, 1.36]} bz={1.7} by={80} blur={12}>
    <g style={{ filter: "blur(5px)" }}><Row f={f} y={2350} s={1.6} glad p={[[60, "g6", 1], [1010, "g2", -1]]} /></g>
    <g transform="translate(560 3680) scale(-2.9 2.9)"><Person who="nakli" noShadow nod={ez(f, 0, 26, -7, 6) + Math.sin(f * 0.3) * 2} look={ez(f, 5, 13, 0.7, -0.8)} lid={lid(f, 14, 0.2)} mood="smile" mouth={lips(f) * 0.7} near={[60, -430]} /></g></Shot>; };
export const S2: S = () => { const f = useCurrentFrame(); return cut(f, 40, <Stares />, <HisHead />); };

/** 3. 1977: her real boy, with the scar; he leaves; the lane stays empty. */
const Goodbye: React.FC = () => { const f = useCurrentFrame(), h = ez(f, 5, 17, 0, 1);
  return <Shot bg="lane" from={[0, 30, 1.03]} to={[40, -50, 1.34]} bz={1.25} by={60} blur={4} tint="#f4dcb8">
    <g transform="translate(760 2150) scale(-1.62 1.62)"><Person who="ladka" noShadow scar nod={ez(f, 8, 20, -4, 6)} look={ez(f, 14, 22, 0.8, 0.2)} lid={lid(f, 15, 0.12)} mood="smile" near={[-10, -500]} nearHand="fist" /><g transform="scale(.8)"><g transform="translate(-14 -536)"><SchoolBag l={150} /></g></g></g>
    <g transform="translate(250 2150) scale(1.62)"><Person who="maa" noShadow lean={5} nod={5} look={0.8} lookY={0.3} lid={lid(f, 23, 0.3)} mood="smile" near={[-20, -470]} far={[ez(h, 0, 1, 150, 236), ez(h, 0, 1, -560, -876) + Math.sin(f * 0.35) * 9]} farBend={-1} farHand="flat" farTurn={-24} /></g></Shot>; };
const Leaves: React.FC = () => { const f = useCurrentFrame(), s = 1.02 - f * 0.0062;
  return <Shot bg="khetDin" from={[0, 60, 1.0]} to={[0, 0, 1.16]} blur={1.5}>
    <g transform={`translate(${690 + f * 1.2} ${1690 - f * 5.4}) scale(${-s} ${s})`}><Person who="ladka" scar walk={f * 0.34} nod={-3} look={0.8} mood="smile" mouth={f > 8 && f < 22 ? 0.3 : 0} lid={lid(f, 26, 0.12)} near={[-214 + Math.sin(f * 0.55) * 40, -930]} nearBend={-1} nearHand="open" far={[92, -470]} /><g transform="scale(.8)"><g transform="translate(96 -520)"><SchoolBag l={150} /></g></g></g>
    <g transform="translate(120 2560) scale(1.7)"><Person who="maa" noShadow lean={3} nod={-4} look={0.9} lookY={-0.2} lid={0.2} mood="smile" near={[34, -590]} nearHand="flat" nearTurn={-10} far={[232 + Math.sin(f * 0.5) * 26, -850]} farHand="open" /></g></Shot>; };
const Waits: React.FC = () => { const f = useCurrentFrame(), n = ez(f, 0, 34, 0, 1);
  return <Shot bg="sehan" from={[40, 30, 1.02]} to={[-60, -20, 1.36]} bz={1.1} blur={2.5} night={[230, 1060, 1500 - n * 240]} tint={NIGHT}>
    <g transform="translate(420 1880) scale(1.28)"><Person who="maa" nod={ez(f, 4, 26, -5, 8)} look={ez(f, 6, 14, 0.9, 0.4)} lookY={ez(f, 16, 26, -0.2, 0.8)} lid={ez(f, 10, 28, 0.2, 0.5)} brow="worry" mood="sad" near={[78, -690]} nearTurn={-30} far={[150, -470]} farProp={<g transform="rotate(-10) translate(40 74)"><Lamp f={f} /></g>} tear={ez(f, 14, 33, 0, 0.88)} /></g></Shot>; };
export const S3: S = () => { const f = useCurrentFrame(); return cut3(f, 38, 78, <Goodbye />, <Leaves />, <Waits />); };

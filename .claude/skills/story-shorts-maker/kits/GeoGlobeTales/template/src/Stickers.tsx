import React from "react";

const INK = "#14161c";
type At = { x: number; y: number; s?: number; r?: number; children?: React.ReactNode };
export const Put: React.FC<At> = ({ x, y, s = 1, r = 0, children }) => (s <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>);

export type Mood = "happy" | "confused" | "smug" | "sad" | "wow" | "angry";
/** Cartoon face for a country: big eyes, brows, mouth, thin arms. About 200 units wide. */
export const Face: React.FC<{ mood: Mood; look?: [number, number]; t: number; arms?: number; wave?: boolean }> = ({ mood, look = [0, 0], t, arms = 130, wave }) => {
  const blink = t % 2.7 < 0.1 ? 0.1 : 1, big = mood === "wow" ? 1.18 : 1;
  const brow: Record<Mood, [number, number, number, number]> = { happy: [-62, -58, -62, -58], confused: [-60, -74, -84, -66], smug: [-52, -46, -46, -52], sad: [-50, -72, -72, -50], wow: [-84, -86, -86, -84], angry: [-68, -42, -42, -68] };
  const [a, b, c, d] = brow[mood];
  const mouth: Record<Mood, string> = { happy: "M-34 48Q0 84 34 48", confused: "M-28 64Q-10 48 4 60T34 56", smug: "M-26 60Q10 74 36 46", sad: "M-28 70Q0 46 28 70", wow: "M-15 62a15 19 0 1 0 30 0a15 19 0 1 0 -30 0", angry: "M-30 66Q0 48 30 66" };
  const sw = Math.sin(t * 5) * 6;
  return (
    <g stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${-arms} 20q-52 ${10 + sw} -30 78`} strokeWidth={9} />
      <path d={wave ? `M${arms} 20q56 ${-20 + sw * 3} 40 ${-88 + sw * 4}` : `M${arms} 20q52 ${10 - sw} 30 78`} strokeWidth={9} />
      {[-42, 42].map((x) => (
        <g key={x} transform={`translate(${x} 0) scale(${big} ${big * blink})`}>
          <ellipse rx={34} ry={39} fill="#fff" strokeWidth={5} />
          <circle cx={look[0] * 14} cy={look[1] * 15} r={16} fill={INK} stroke="none" />
          <circle cx={look[0] * 14 + 6} cy={look[1] * 15 - 6} r={5} fill="#fff" stroke="none" />
          {mood === "smug" && <path d="M-34 -12A34 39 0 0 1 34 -12Z" fill={INK} stroke="none" />}
        </g>
      ))}
      <path d={`M-76 ${a}L-18 ${b}M18 ${c}L76 ${d}`} strokeWidth={11} />
      <path d={mouth[mood]} strokeWidth={8} fill={mood === "wow" ? "#5a1a22" : "none"} />
    </g>
  );
};
/** Fat white arrow whose tip is at 0,0, pointing down. */
export const Arrow: React.FC = () => <path d="M0 0L-46 -56H-18V-150H18V-56H46Z" fill="#fff" stroke="#0d1a26" strokeWidth={5} strokeLinejoin="round" />;
export const Pin: React.FC<{ color: string }> = ({ color }) => <g><ellipse rx={20} ry={8} fill="rgba(0,0,0,.4)" /><path d="M0 0C-14 -34 -40 -50 -40 -80A40 40 0 0 1 40 -80C40 -50 14 -34 0 0Z" fill={color} stroke="#fff" strokeWidth={6} /><circle cy={-80} r={15} fill="#fff" /></g>;
export const Flag: React.FC<{ kind: "de" | "uk" }> = ({ kind }) => (
  <g stroke={INK} strokeWidth={4}>
    <path d="M0 10V-130" strokeWidth={9} strokeLinecap="round" />
    {kind === "de" ? <g stroke="none"><path d="M4 -128h118v26h-118z" fill="#17181c" /><path d="M4 -102h118v26h-118z" fill="#fff" /><path d="M4 -76h118v26h-118z" fill="#d7262e" /></g>
      : <g stroke="none"><path d="M4 -128h118v78h-118z" fill="#1c3f94" /><path d="M4 -128L122 -50M122 -128L4 -50" stroke="#fff" strokeWidth={17} /><path d="M4 -128L122 -50M122 -128L4 -50" stroke="#d7262e" strokeWidth={6} /><path d="M63 -128V-50M4 -89H122" stroke="#fff" strokeWidth={27} /><path d="M63 -128V-50M4 -89H122" stroke="#d7262e" strokeWidth={15} /></g>}
    <path d="M4 -128h118v78h-118z" fill="none" />
  </g>
);
/** Small paddle steamer, waterline at y=0, facing right. */
export const Boat: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {[0, 1, 2, 3].map((i) => { const u = (t * 0.7 + i / 4) % 1; return <circle key={i} cx={14 - u * 90} cy={-178 - u * 70} r={12 + u * 26} fill="#fff" fillOpacity={0.75 * (1 - u)} stroke="none" />; })}
    <path d="M2 -110h26v-62h-26z" fill="#d8402f" /><path d="M-2 -172h34v13h-34z" fill="#23252d" />
    {children}
    <path d="M-66 -44h122v-46h-122z" fill="#fff6e2" /><path d="M-76 -90h142v-14h-142z" fill="#b8452f" />
    {[-46, -12, 22].map((x) => <path key={x} d={`M${x} -78h20v20h-20z`} fill="#79c4e8" strokeWidth={4} />)}
    <path d="M-104 -46H122Q112 2 78 14H-82Q-102 -4 -104 -46Z" fill="#8a4a26" /><path d="M-102 -30H119" stroke="#f2c14e" strokeWidth={7} />
    <g transform={`translate(-38 0) rotate(${t * 170})`}><circle r={33} fill="#d8402f" />{[0, 60, 120].map((r) => <path key={r} d="M-33 0H33" transform={`rotate(${r})`} stroke="#fff6e2" strokeWidth={7} />)}</g>
  </g>
);
/** Elephant facing right, feet at y=0. */
export const Elephant: React.FC<{ t: number }> = ({ t }) => {
  const leg = (x: number, ph: number, c: string) => <path d={`M${x - 15} -52L${x - 15 + Math.sin(t * 6 + ph) * 13} 0h30L${x + 17} -52Z`} fill={c} />;
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" transform={`translate(0 ${-Math.abs(Math.sin(t * 6)) * 5})`}>
      {leg(-42, 2, "#6f7787")}{leg(40, 5, "#6f7787")}
      <path d="M-78 -96q-22 18 -14 48" fill="none" strokeWidth={7} />
      <path d="M-80 -62C-90 -140 -30 -150 20 -140C64 -136 74 -100 66 -48H-70Z" fill="#8f98a9" />
      {leg(-56, 0, "#8f98a9")}{leg(52, 3, "#8f98a9")}
      <path d={`M112 -118C142 -112 142 -70 ${136 + Math.sin(t * 4) * 6} -34C${132 + Math.sin(t * 4) * 6} -20 ${112 + Math.sin(t * 4) * 6} -24 116 -38C120 -62 110 -76 98 -84Z`} fill="#8f98a9" />
      <circle cx={82} cy={-122} r={44} fill="#8f98a9" /><path d="M92 -84q22 14 34 -2" fill="#fff" />
      <path d={`M66 -152C22 -${176 + Math.sin(t * 5) * 5} 10 -110 36 -84C56 -76 74 -98 74 -122Z`} fill="#a7afbf" /><circle cx={98} cy={-128} r={7} fill={INK} stroke="none" />
    </g>
  );
};
/** The chancellor: bald, big white moustache, dark uniform. Waist at y=0. Own drawing, not a portrait. */
export const Chancellor: React.FC<{ t: number; worry?: number }> = ({ t, worry = 0 }) => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-78 0C-84 -72 -52 -98 0 -98S84 -72 78 0Z" fill="#26365e" /><path d="M-20 -98L0 -64L20 -98" fill="#c3283a" />
    {[-70, -45, -20].map((y) => <circle key={y} cx={0} cy={y + 14} r={6} fill="#f2c14e" strokeWidth={3} />)}
    <path d="M-80 -74h42v14h-46z M80 -74h-42v14h46z" fill="#f2c14e" strokeWidth={4} />
    <circle cx={-68} cy={-162} r={15} fill="#f0bd98" /><circle cx={68} cy={-162} r={15} fill="#f0bd98" />
    <path d="M-66 -172C-66 -262 66 -262 66 -172C66 -118 40 -90 0 -90S-66 -118 -66 -172Z" fill="#f6cba8" />
    <path d="M-68 -190q-12 36 6 52q8 -26 2 -54z M68 -190q12 36 -6 52q-8 -26 -2 -54z" fill="#f4f4f2" strokeWidth={4} />
    <g transform={`translate(0 ${-worry * 4})`}><path d={`M-46 ${-190 - worry * 14}L-16 ${-196 + worry * -6}M46 ${-190 - worry * 14}L16 ${-196 + worry * -6}`} stroke="#e9e9e6" strokeWidth={11} /></g>
    {[-28, 28].map((x) => <g key={x}><ellipse cx={x} cy={-168} rx={11 + worry * 8} ry={(13 + worry * 9) * (t % 3 < 0.1 ? 0.1 : 1)} fill={worry > 0.3 ? "#fff" : INK} strokeWidth={4} />{worry > 0.3 && <circle cx={x + 3} cy={-164} r={6} fill={INK} stroke="none" />}</g>)}
    <path d="M0 -164q14 18 -4 22" fill="none" strokeWidth={5} />
    <path d="M0 -140C-18 -152 -46 -140 -62 -118C-40 -110 -14 -114 0 -126C14 -114 40 -110 62 -118C46 -140 18 -152 0 -140Z" fill="#fbfbf8" />
    {worry > 0.3 && <ellipse cy={-104} rx={12} ry={9} fill="#5a1a22" />}
  </g>
);
export const Handshake: React.FC = () => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-120 -26L-62 -40L-50 26L-112 36Z" fill="#23252d" /><path d="M120 -26L62 -40L50 26L112 36Z" fill="#c3283a" />
    <path d="M-60 -34L-8 -38L42 6Q50 24 32 28L-6 42Q-20 44 -52 22Z" fill="#f0bd98" /><path d="M60 -34L6 -42Q-24 -26 -30 -4Q-16 10 6 -8L46 26L52 22Z" fill="#f6cba8" /><path d="M8 34l-16 -14M22 28l-16 -14" fill="none" strokeWidth={5} />
  </g>
);

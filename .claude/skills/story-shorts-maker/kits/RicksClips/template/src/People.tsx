import React from "react";

const INK = "#1b1420";
export type Pose = {
  /** hand positions, feet at 0,0 and the head at about -745 */
  handL?: [number, number]; handR?: [number, number];
  eyes?: "open" | "closed" | "wide" | "angry" | "smug" | "sad";
  look?: number; lookY?: number; mouth?: "flat" | "smile" | "scream" | "frown" | "grit" | "grin"; open?: number;
  lean?: number; walk?: number; blink?: boolean; bob?: number;
  /** hat height above the head, in the same units */
  hatUp?: number; hatIn?: "L" | "R"; axe?: number;
};
export type Look = { coat: string; dark: string; vest?: string; hat: "top" | "bowler" | "cap" | "bonnet" | "none"; hatC?: string; hair: string; beard?: boolean; tache?: boolean; dress?: boolean; long?: boolean; back?: boolean };
export const OTIS: Look = { coat: "#7d2036", dark: "#4d0f22", vest: "#e8b13a", hat: "top", hatC: "#2b2436", hair: "#54331f", beard: true };
export const AXEMAN: Look = { coat: "#efe3cc", dark: "#b9a58a", vest: "#2f7d5c", hat: "cap", hatC: "#6d5138", hair: "#c4622a", tache: true };
export const RIDER: Look = { coat: "#f2b632", dark: "#b97a16", hat: "none", hair: "#6a2f1c", long: true };
export const CROWD: Look[] = [
  { coat: "#2f6fae", dark: "#1b4475", vest: "#f3e2bd", hat: "bowler", hatC: "#3b2c2a", hair: "#3b2c2a", tache: true },
  { coat: "#b8447c", dark: "#7a2350", hat: "bonnet", hatC: "#f6d3a0", hair: "#8a4a20", dress: true },
  { coat: "#3f8a5c", dark: "#22573a", vest: "#d9583c", hat: "top", hatC: "#2a2433", hair: "#2a2433" },
  { coat: "#e07a34", dark: "#a14a18", hat: "cap", hatC: "#3f6f86", hair: "#d8a04a" },
  { coat: "#6a4aa8", dark: "#40296f", hat: "bonnet", hatC: "#fff0dc", hair: "#33202c", dress: true },
];

const Arm: React.FC<{ s: number; to: [number, number] }> = ({ s, to }) => {
  const a = [s * 88, -548], m = [(a[0] + to[0]) / 2 + s * 44, (a[1] + to[1]) / 2 + 34];
  return <g fill="none" stroke={INK} strokeLinecap="round"><path d={`M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${to[0]} ${to[1]}`} strokeWidth="19" />
    {[-0.6, 0, 0.6].map((k) => { const q = Math.atan2(to[1] - m[1], to[0] - m[0]) + k; return <path key={k} d={`M${to[0]} ${to[1]} l${Math.cos(q) * 32} ${Math.sin(q) * 32}`} strokeWidth="13" />; })}</g>;
};
const Hat: React.FC<{ l: Look }> = ({ l }) => {
  const c = l.hatC ?? "#333", o = { stroke: INK, strokeWidth: 11, strokeLinejoin: "round" as const };
  if (l.hat === "top") return <g><path d="M-98 -846 L-112 -1040 Q0 -1066 112 -1040 L98 -846Z" fill={c} {...o} /><path d="M-101 -892 Q0 -872 101 -892 L98 -850 Q0 -832 -98 -850Z" fill={l.beard ? "#c23a34" : "#7d6a8c"} /><path d="M-172 -852 Q0 -806 172 -852 Q166 -824 0 -806 Q-166 -824 -172 -852Z" fill={c} {...o} /><path d="M-78 -1022 L-68 -900" stroke="#fff" opacity=".22" strokeWidth="20" strokeLinecap="round" /></g>;
  if (l.hat === "bowler") return <g><path d="M-118 -846 Q-122 -990 0 -992 Q122 -990 118 -846Z" fill={c} {...o} /><path d="M-166 -856 Q0 -808 166 -856 Q160 -826 0 -806 Q-160 -826 -166 -856Z" fill={c} {...o} /><path d="M-76 -940 Q-50 -970 -14 -974" stroke="#fff" opacity=".25" strokeWidth="16" fill="none" strokeLinecap="round" /></g>;
  if (l.hat === "cap") return <g><path d="M-146 -826 Q-170 -950 -20 -952 Q142 -954 146 -838 Q60 -866 -146 -826Z" fill={c} {...o} /><path d="M20 -858 Q150 -872 198 -812 Q110 -826 24 -822Z" fill={c} {...o} /></g>;
  if (l.hat === "bonnet") return <g><path d="M-158 -700 Q-196 -950 0 -956 Q196 -950 158 -700 Q150 -868 0 -874 Q-150 -868 -158 -700Z" fill={c} {...o} /><circle cx="96" cy="-896" r="28" fill="#e2474e" stroke={INK} strokeWidth="8" /><circle cx="52" cy="-920" r="20" fill="#ffcf5a" stroke={INK} strokeWidth="7" /></g>;
  return null;
};
const Eyes: React.FC<Pose> = ({ eyes = "open", look = 0, lookY = 0, blink }) => {
  const shut = eyes === "closed" || blink, R = eyes === "wide" ? 40 : 30;
  return <g strokeLinecap="round" stroke={INK} fill="none">
    {[-1, 1].map((s) => shut ? <path key={s} d={`M${s * 56 - 27} 0 q27 ${eyes === "closed" ? -32 : 14} 54 0`} strokeWidth="11" /> : (
      <g key={s}><ellipse cx={s * 56} cy="0" rx={R * 0.86} ry={R} fill="#fff" strokeWidth="9" /><circle cx={s * 56 + look * 12} cy={lookY * 14} r={eyes === "wide" ? 9 : 13} fill={INK} stroke="none" />
        {eyes === "smug" || eyes === "sad" ? <path d={`M${s * 56 - 31} -4 Q${s * 56} -${eyes === "smug" ? 6 : 14} ${s * 56 + 31} -4 L${s * 56 + 29} -26 Q${s * 56} -42 ${s * 56 - 29} -26Z`} fill="#fff8ec" strokeWidth="8" /> : null}</g>))}
    {[-1, 1].map((s) => { const n = eyes === "angry" ? 22 : eyes === "sad" ? -20 : 0, u = eyes === "wide" ? -72 : -52; return <path key={s} d={`M${s * 30} ${u + n} Q${s * 58} ${u - 10} ${s * 90} ${u - n * 0.5}`} strokeWidth="13" />; })}
  </g>;
};
const Mouth: React.FC<Pose> = ({ mouth = "flat", open = 0.6 }) => {
  const s = { stroke: INK, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (mouth === "scream") return <g><path d={`M-38 -22 Q0 -42 38 -22 Q52 ${30 + open * 30} 0 ${40 + open * 34} Q-52 ${30 + open * 30} -38 -22Z`} fill="#5c1526" {...s} strokeWidth="10" /><path d={`M-24 ${22 + open * 26} Q0 ${open * 20} 24 ${22 + open * 26} Q0 ${40 + open * 28} -24 ${22 + open * 26}Z`} fill="#e8606a" /></g>;
  if (mouth === "grin") return <path d="M-46 -12 Q0 2 46 -12 Q34 40 0 40 Q-34 40 -46 -12Z" fill="#fff" {...s} strokeWidth="10" />;
  if (mouth === "grit") return <g {...s} fill="#fff"><rect x="-38" y="-14" width="76" height="32" rx="13" strokeWidth="9" /><path d="M-13 -12 V16 M13 -12 V16 M-36 2 H36" strokeWidth="5" /></g>;
  return <path d={mouth === "smile" ? "M-38 -6 Q4 34 44 -12" : mouth === "frown" ? "M-32 14 Q0 -18 32 14" : "M-26 2 H28"} fill="none" {...s} strokeWidth="11" />;
};

/** Paper-white head, cloth body and thin wobbly limbs. */
export const Person: React.FC<Pose & { l: Look }> = ({ l, ...p }) => {
  const id = "g" + l.coat.slice(1);
  const L = p.handL ?? [-140, -350], R = p.handR ?? [140, -350], tx = (p.look ?? 0) * 15, ty = (p.lookY ?? 0) * 14;
  return (
    <g transform={`rotate(${p.lean ?? 0}) translate(0 ${p.bob ?? 0})`} strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor={l.coat} /><stop offset=".55" stopColor={l.coat} /><stop offset="1" stopColor={l.dark} /></linearGradient>
        <radialGradient id="head" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#fff6e8" /><stop offset="1" stopColor="#dcc3b4" /></radialGradient>
      </defs>
      {[-1, 1].map((s) => {
        const a = p.walk === undefined ? 0 : Math.sin(p.walk + (s > 0 ? Math.PI : 0)), up = p.walk === undefined ? 0 : Math.max(0, Math.cos(p.walk + (s > 0 ? Math.PI : 0))) * 45, x = s * 44 + a * 84, y = -12 - up;
        return <path key={s} d={`M${s * 38} -340 Q${s * 40 + a * 64 + 12} ${-180 - up} ${x} ${y} h${l.back ? 8 : 36}`} fill="none" stroke={INK} strokeWidth="19" strokeLinecap="round" />;
      })}
      {l.long || l.dress ? <path d="M-138 -790 Q-196 -640 -150 -540 Q0 -500 150 -540 Q196 -640 138 -790Z" fill={l.hair} stroke={INK} strokeWidth="11" /> : null}
      {l.dress ? <path d="M-70 -604 Q0 -628 70 -604 Q96 -470 186 -150 Q0 -104 -186 -150 Q-96 -470 -70 -604Z" fill={`url(#${id})`} stroke={INK} strokeWidth="12" /> : <path d="M-76 -604 Q0 -628 76 -604 Q124 -470 108 -322 Q0 -296 -108 -322 Q-124 -470 -76 -604Z" fill={`url(#${id})`} stroke={INK} strokeWidth="12" />}
      {l.back ? null : l.dress ? <path d="M-62 -540 Q0 -500 62 -540 M-128 -250 Q0 -206 128 -250" stroke="#fff" opacity=".55" strokeWidth="13" fill="none" /> : l.vest ? <><path d="M-34 -606 L34 -606 L50 -318 Q0 -306 -50 -318Z" fill={l.vest} stroke={INK} strokeWidth="8" />{[-520, -460, -400, -345].map((y) => <circle key={y} cx="0" cy={y} r="7" fill={INK} />)}<path d="M-40 -590 L0 -566 L40 -590 L36 -546 L0 -566 L-36 -546Z" fill="#fff" stroke={INK} strokeWidth="7" /></> : <path d="M-40 -606 Q0 -570 40 -606 M-46 -390 H46 V-330 M-46 -390 V-330" stroke={l.dark} strokeWidth="11" fill="none" />}
      <path d="M-148 -748 Q-150 -876 0 -884 Q150 -876 148 -748 Q146 -606 0 -600 Q-146 -606 -148 -748Z" fill="url(#head)" stroke={INK} strokeWidth="13" />
      {l.back ? <path d="M-148 -748 Q-150 -876 0 -884 Q150 -876 148 -748 Q140 -662 84 -640 Q0 -618 -84 -640 Q-140 -662 -148 -748Z" fill={l.hair} stroke={INK} strokeWidth="11" /> : <>
        {l.beard ? <path d="M-147 -745 Q-150 -575 0 -552 Q150 -575 147 -745 Q122 -640 58 -642 Q0 -600 -58 -642 Q-122 -640 -147 -745Z" fill={l.hair} stroke={INK} strokeWidth="10" /> : null}
        {l.long ? <path d="M-146 -742 Q-150 -884 0 -892 Q150 -884 146 -742 Q120 -830 20 -838 Q-90 -834 -146 -742Z" fill={l.hair} stroke={INK} strokeWidth="11" /> : l.hat === "none" ? null : <path d="M-147 -740 Q-154 -800 -124 -840 L-108 -800Z M147 -740 Q154 -800 124 -840 L108 -800Z" fill={l.hair} stroke={INK} strokeWidth="8" />}
        <g transform={`translate(${tx} ${-752 + ty})`}><Eyes {...p} />
          <ellipse cx="-92" cy="48" rx="21" ry="13" fill="#f08a78" opacity=".55" /><ellipse cx="92" cy="48" rx="21" ry="13" fill="#f08a78" opacity=".55" />
          <g transform="translate(0 76)"><Mouth {...p} /></g>
          {l.tache ? <path d="M0 40 Q-34 18 -78 56 Q-32 74 0 54 Q32 74 78 56 Q34 18 0 40Z" fill={l.hair} stroke={INK} strokeWidth="8" /> : null}</g></>}
      {p.hatIn || (p.hatUp ?? 0) > 6 ? <path d="M-146 -770 Q-154 -896 0 -902 Q154 -896 146 -770 Q112 -846 30 -836 Q-20 -868 -60 -834 Q-116 -838 -146 -770Z" fill={l.hair} stroke={INK} strokeWidth="11" /> : null}
      {p.hatIn ? null : <g transform={`translate(0 ${-(p.hatUp ?? 0)}) rotate(${(p.hatUp ?? 0) * 0.06} 0 -860)`}><Hat l={l} /></g>}
      {p.hatIn ? <g transform={`translate(${(p.hatIn === "L" ? L : R)[0]} ${(p.hatIn === "L" ? L : R)[1] + 830}) `}><Hat l={l} /></g> : null}
      {p.axe !== undefined ? <g transform={`translate(${R[0]} ${R[1]}) rotate(${p.axe})`}><rect x="-13" y="-330" width="26" height="430" rx="11" fill="#b9793e" stroke={INK} strokeWidth="9" /><path d="M-22 -330 H26 Q64 -336 108 -384 Q136 -290 108 -196 Q64 -246 26 -250 H-22Z" fill="#b9c6d6" stroke={INK} strokeWidth="10" /><path d="M96 -366 Q118 -290 96 -214" stroke="#fff" strokeWidth="12" fill="none" /></g> : null}
      <Arm s={-1} to={L} /><Arm s={1} to={R} />
    </g>
  );
};

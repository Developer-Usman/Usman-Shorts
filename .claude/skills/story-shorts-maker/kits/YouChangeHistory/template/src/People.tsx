import React from "react";

const INK = "#120a1c";
export type Pose = {
  /** hand positions, feet at 0,0 and the head at about -760 */
  handL?: [number, number]; handR?: [number, number];
  eyes?: "open" | "closed" | "wide" | "angry" | "smug" | "sad";
  look?: number; talk?: number; mouth?: "flat" | "smile" | "scream" | "frown" | "grit";
  lean?: number; walk?: number; blink?: boolean; bob?: number;
};
const Arm: React.FC<{ s: number; to: [number, number]; color: string }> = ({ s, to, color }) => {
  const a = [s * 92, -545], m = [(a[0] + to[0]) / 2 + s * 46, (a[1] + to[1]) / 2 + 30];
  const d = `M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${to[0]} ${to[1]}`;
  return <g><path d={d} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><circle cx={to[0]} cy={to[1]} r="29" fill={color} stroke={INK} strokeWidth="10" /></g>;
};
const Face: React.FC<Pose & { skin: string; y: number; brow: string }> = ({ eyes = "open", look = 0, talk = 0, mouth = "flat", blink, skin, y, brow }) => {
  const shut = eyes === "closed" || blink;
  const big = eyes === "wide" ? 47 : 33;
  return (
    <g transform={`translate(${look * 16} ${y})`} strokeLinecap="round" strokeLinejoin="round">
      {[-1, 1].map((s) => shut ? (
        <path key={s} d={`M${s * 62 - 30} 0 q30 ${eyes === "closed" ? -34 : 16} 60 0`} fill="none" stroke={INK} strokeWidth="12" />
      ) : (
        <g key={s}>
          <circle cx={s * 62} cy="0" r={big} fill="#fff" stroke={INK} strokeWidth="10" />
          <circle cx={s * 62 + look * 13} cy={eyes === "sad" ? 8 : 0} r={eyes === "wide" ? 11 : 15} fill={INK} />
          {eyes === "smug" || eyes === "sad" ? <><path d={`M${s * 62 - 37} -2 A37 37 0 0 1 ${s * 62 + 37} -2Z`} fill={skin} /><path d={`M${s * 62 - 35} -2 h70`} stroke={INK} strokeWidth="11" /></> : null}
        </g>
      ))}
      {[-1, 1].map((s) => {
        const inn = eyes === "angry" ? 24 : eyes === "sad" ? -24 : 0, up = eyes === "wide" ? -86 : -58;
        return <path key={s} d={`M${s * 34} ${up + inn} L${s * 94} ${up - inn * 0.6}`} stroke={brow} strokeWidth="17" />;
      })}
      <g transform="translate(0 88)">
        {mouth === "scream" ? <path d={`M-42 -26 Q0 -50 42 -26 Q58 ${40 + talk * 34} 0 ${46 + talk * 38} Q-58 ${40 + talk * 34} -42 -26Z`} fill="#8c1f35" stroke={INK} strokeWidth="11" />
          : talk > 0.12 ? <><path d={`M-46 -10 Q0 -20 46 -10 Q38 ${14 + talk * 52} 0 ${16 + talk * 54} Q-38 ${14 + talk * 52} -46 -10Z`} fill="#8c1f35" stroke={INK} strokeWidth="10" /><path d="M-32 -8 Q0 -14 32 -8 L28 5 Q0 0 -28 5Z" fill="#fff" /></>
          : mouth === "grit" ? <><rect x="-44" y="-16" width="88" height="36" rx="15" fill="#fff" stroke={INK} strokeWidth="10" /><path d="M-15 -14 V18 M15 -14 V18 M-42 2 H42" stroke={INK} strokeWidth="6" /></>
          : <path d={mouth === "smile" ? "M-42 -8 Q8 42 50 -14" : mouth === "frown" ? "M-36 16 Q0 -22 36 16" : "M-32 2 H32"} fill="none" stroke={INK} strokeWidth="12" />}
      </g>
    </g>
  );
};
const Legs: React.FC<{ walk?: number; color: string }> = ({ walk, color }) => (
  <g>{[-1, 1].map((s) => {
    const a = walk === undefined ? 0 : Math.sin(walk + (s > 0 ? Math.PI : 0)), lift = walk === undefined ? 0 : Math.max(0, Math.cos(walk + (s > 0 ? Math.PI : 0))) * 45;
    const x = s * 46 + a * 92, y = -14 - lift;
    return <g key={s}><path d={`M${s * 40} -345 Q${s * 44 + a * 70 + 14} ${-180 - lift} ${x} ${y}`} fill="none" stroke={INK} strokeWidth="21" strokeLinecap="round" /><path d={`M${x - 30} ${y + 14} v-22 q4 -26 34 -26 q50 8 56 48Z`} fill={color} stroke={INK} strokeWidth="9" strokeLinejoin="round" /></g>;
  })}</g>
);

/** Everything about him is square. */
export const Gus: React.FC<Pose> = (p) => (
  <g transform={`rotate(${p.lean ?? 0}) translate(0 ${p.bob ?? 0})`} strokeLinejoin="round">
    <ellipse cx="30" cy="4" rx="190" ry="30" fill="#1a1230" opacity="0.32" />
    <Legs walk={p.walk} color="#8a4b2c" />
    <rect x="-108" y="-610" width="216" height="285" rx="42" fill="#ffcf5c" stroke={INK} strokeWidth="13" />
    <path d="M-102 -500 H102 V-362 Q102 -331 70 -331 H-70 Q-102 -331 -102 -362Z" fill="#3f6fd8" stroke={INK} strokeWidth="10" />
    <path d="M-66 -606 V-495 M66 -606 V-495" stroke="#3f6fd8" strokeWidth="30" /><rect x="-40" y="-465" width="80" height="66" rx="10" fill="#5f8df0" stroke={INK} strokeWidth="8" />
    <rect x="-152" y="-902" width="304" height="312" rx="78" fill="#f3c79f" stroke={INK} strokeWidth="14" />
    <Face {...p} skin="#f3c79f" y={-752} brow="#5a3524" />
    <path d={`M${-84 + (p.look ?? 0) * 16} -700 h168 v30 q-42 14 -64 -8 h-40 q-22 22 -64 8Z`} fill="#7a452b" stroke={INK} strokeWidth="9" />
    <path d="M-160 -852 V-930 Q-160 -985 -105 -985 H105 Q160 -985 160 -930 V-852Z" fill="#ff8a2b" stroke={INK} strokeWidth="14" />
    <rect x="-192" y="-868" width="384" height="42" rx="18" fill="#ffa24f" stroke={INK} strokeWidth="12" /><path d="M-46 -980 V-874 M46 -980 V-874" stroke={INK} strokeWidth="9" />
    <Arm s={-1} to={p.handL ?? [-150, -350]} color="#f3c79f" /><Arm s={1} to={p.handR ?? [150, -350]} color="#f3c79f" />
  </g>
);

/** Everything about her is round. */
export const Mira: React.FC<Pose> = (p) => (
  <g transform={`rotate(${p.lean ?? 0}) translate(0 ${p.bob ?? 0})`} strokeLinejoin="round">
    <ellipse cx="30" cy="4" rx="180" ry="28" fill="#1a1230" opacity="0.32" />
    <Legs walk={p.walk} color="#c2338a" />
    {[[-140, -800, 74], [-172, -710, 70], [-138, -625, 62], [140, -800, 74], [172, -710, 70], [138, -625, 62]].map(([x, y, r]) => <circle key={x + "" + y} cx={x} cy={y} r={r} fill="#3a2140" stroke={INK} strokeWidth="12" />)}
    <ellipse cx="0" cy="-462" rx="116" ry="146" fill="#8e4fd0" stroke={INK} strokeWidth="13" />
    <path d="M-60 -585 Q-128 -470 -82 -352 L-30 -322 V-600Z M60 -585 Q128 -470 82 -352 L30 -322 V-600Z" fill="#d6f04a" stroke={INK} strokeWidth="9" /><path d="M-106 -455 L-30 -440 M106 -455 L30 -440" stroke="#fff" strokeWidth="20" />
    <circle cx="0" cy="-742" r="156" fill="#b57648" stroke={INK} strokeWidth="14" />
    <Face {...p} skin="#b57648" y={-742} brow="#3a2140" />
    <path d="M-160 -808 C-152 -1000 152 -1000 160 -808Z" fill="#fff" stroke={INK} strokeWidth="14" /><path d="M-188 -806 Q0 -862 188 -806 Q192 -776 160 -780 Q0 -826 -160 -780 Q-192 -776 -188 -806Z" fill="#e8ecf5" stroke={INK} strokeWidth="12" />
    <circle cx="0" cy="-895" r="30" fill="#2fc4b2" stroke={INK} strokeWidth="9" />
    <Arm s={-1} to={p.handL ?? [-150, -360]} color="#b57648" /><Arm s={1} to={p.handR ?? [150, -360]} color="#b57648" />
  </g>
);

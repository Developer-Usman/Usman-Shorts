import re,json
p='remotion/src/Art.tsx';s=open('_work/v1/Art.tsx').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r('import React from "react";','import React, { createContext, useContext } from "react";\n/** The wife\'s hands: hidden in long sleeves until the truth is out ("sleeve"), then "wrap", or "bare" in the memory. */\nexport const Hands = createContext<"sleeve" | "wrap" | "bare">("sleeve");')
# face of the wife: finer nose, lighter jaw, lips, nose pin
r('nose: 0.6, chin: 2, wide: 0.94, iris: "#4b2c1a", size: 0.95','nose: 0.34, jaw: -10, chin: -6, wide: 0.92, iris: "#4b2c1a", size: 0.95')
r('''    {glad && mouth <= 0.12 ? <path d="M12 -54''','''    {who === "bahu" ? <>{mouth > 0.12 ? <path d="M26 -41 Q50 -52 74 -43" fill="none" stroke="#a04a3c" strokeWidth="6" strokeLinecap="round" /> : <path d={glad ? "M28 -36 Q48 -20 70 -36 Q50 -30 28 -36Z" : "M34 -33 Q52 -42 70 -34 Q54 -22 34 -33Z"} fill="#a04a3c" stroke="#7c3529" strokeWidth="2.5" />}<ellipse cx="22" cy="-84" rx="22" ry="13" fill="#b8482f" opacity=".2" /><circle cx="80" cy="-72" r="5" fill="#e0b655" {...ink(2.5)} /></> : null}
    {glad && mouth <= 0.12 ? <path d="M12 -54''')
# sleeves / bandage
r('''{p.who === "bahu" ? <path d="M2 -29 L38 -31 L36 30 L4 27Z M14 -30 L10 28 M27 -31 L22 29" fill="#e2d8bf" {...ink(3.5)} /> : null}</g>;''','''{p.who === "bahu" ? <Cuff /> : null}</g>;
const Cuff = () => { const h = useContext(Hands), C = LOOK.bahu; return h === "wrap" ? <path d="M2 -29 L38 -31 L36 30 L4 27Z M14 -30 L10 28 M27 -31 L22 29" fill="#e2d8bf" {...ink(3.5)} /> : h === "sleeve" ? <g><path d="M-30 -36 L36 -40 L36 40 L-30 36Z" fill={C.cloth} {...ink(5.5)} /><rect x="28" y="-42" width="18" height="84" rx="4" fill={C.trim} {...ink(5)} /></g> : null; };''')
r('''    <g transform={`translate(${to[0]} ${to[1]}) rotate(${a})`}><rect x="-24"''','''    <g opacity={who === "bahu" && hands === "sleeve" ? 0 : 1} transform={`translate(${to[0]} ${to[1]}) rotate(${a})`}><rect x="-24"''')
r('''  const C = LOOK[who], e = elbow(from, to, bend)''','''  const hands = useContext(Hands), C = LOOK[who], e = elbow(from, to, bend)''')
r('{who === "bahu" ? <Wrap /> : null}</g>; };','{who === "bahu" ? <BigCuff /> : null}</g>; };\nconst BigCuff = () => { const h = useContext(Hands), C = LOOK.bahu; return h === "wrap" ? <Wrap /> : h === "sleeve" ? <g><path d="M-112 -300 L-112 -70 H118 L114 -300Z" fill={C.cloth} {...ink(10)} /><path d="M-107 -300 L-107 -76 H-56 L-50 -300Z" fill={C.shade} opacity=".75" /><rect x="-122" y="-96" width="250" height="60" rx="8" fill={C.trim} {...ink(9)} /></g> : null; };')
# key that can be hidden in the keyhole; brass lock
r('export const Lock: React.FC<{ shut?: number; bare?: boolean }> = ({ shut = 1, bare }) => <g>','export const Lock: React.FC<{ shut?: number; bare?: boolean; brass?: boolean }> = ({ shut = 1, bare, brass }) => <g style={brass ? { filter: "sepia(.9) saturate(1.9) brightness(1.12)" } : undefined}>')
# burned palms: one bandage comes loose
r('BigPalm: React.FC<{ who: Who }> = ({ who }) => {','BigPalm: React.FC<{ who: Who; loose?: number }> = ({ who, loose = 0 }) => {')
r('''{who === "bahu" ? <g><path d="M206 -60 q44 16 60 -2 M214 40 q36 16 66 2 M120 -168 q24 -14 44 -8" fill="none" stroke="#8d3a2a" strokeWidth="24" strokeLinecap="round" opacity=".3" /><path d="M10 -98''','''{who === "bahu" ? <g><path d="M206 -70 q44 16 74 -4 M210 -14 q40 12 84 0 M214 44 q36 16 76 2 M116 -170 q24 -14 50 -8" fill="none" stroke="#8d3a2a" strokeWidth="27" strokeLinecap="round" opacity=".5" /><path d="M70 -60 q40 -30 90 -14 q30 40 -4 84 q-50 34 -92 6 q-30 -40 6 -76Z" fill="#8d3a2a" opacity=".42" /><path d="M84 -40 q34 -18 62 -4 M78 6 q40 14 74 -4 M96 44 q24 8 44 -2" fill="none" stroke="#6d2a1e" strokeWidth="7" strokeLinecap="round" opacity=".55" /></g> : null}
    {who === "bahu" ? <g transform={`translate(${-loose * 26} ${loose * 10}) scale(${1 - loose * 0.72} ${1 + loose * 0.04})`}><path d="M10 -98''')
open(p,'w').write(s)

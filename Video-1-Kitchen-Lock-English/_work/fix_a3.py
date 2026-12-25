import json
def sub(p,L):
    s=open(p).read()
    for a,b in L: assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('remotion/src/Art.tsx',[
 ('createContext<"sleeve" | "wrap" | "bare">','createContext<"sleeve" | "wrap" | "bare" | "burnt">'),
 ('<path d="M-112 -340 L-112 -70 H118 L114 -340Z" fill={C.cloth} /><path d="M-107 -340 L-112 -70 M114 -340 L118 -70" {...ink(10)} /><path d="M-107 -300 L-107 -76 H-56 L-50 -300Z" fill={C.shade} opacity=".75" /><rect x="-122" y="-96" width="250" height="60" rx="8" fill={C.trim} {...ink(9)} />',
  '<path d="M-112 -340 L-130 -30 H140 L114 -340Z" fill={C.cloth} /><path d="M-107 -340 L-130 -30 M114 -340 L140 -30" {...ink(10)} /><path d="M-107 -300 L-124 -36 H-66 L-50 -300Z" fill={C.shade} opacity=".75" /><rect x="-138" y="-50" width="286" height="58" rx="8" fill={C.trim} {...ink(9)} />'),
 ('stroke={INK} strokeWidth="0"','stroke={INK} strokeWidth="0"') if False else ('<rect x="28" y="-42" width="18" height="84" rx="4" fill={C.trim} {...ink(5)} /></g> : null; };',
  '<rect x="28" y="-42" width="18" height="84" rx="4" fill={C.trim} {...ink(5)} /></g> : h === "burnt" ? <g><path d="M58 -24 l32 -8 M62 -7 h36 M60 9 l32 4 M58 23 l22 7" fill="none" stroke="#8d2f22" strokeWidth="11" strokeLinecap="round" opacity=".62" /><path d="M10 -14 q18 -12 34 -2 q8 14 -4 28 q-20 10 -34 -2 q-6 -14 4 -24Z" fill="#8d2f22" opacity=".5" /></g> : null; };'),
])
s=open('remotion/src/Shots.tsx').read()
i=s.index('export const Hurt');j=s.index('Hands.Provider value="bare"',i);s=s[:j]+'Hands.Provider value="burnt"'+s[j+28:]
for a,b in(('night={[330, 1250, 1800]}><Wrapped><Stove','night={[90, 1560, 1900]}><Wrapped><Stove'),('night={[330, 1100, 1700]}><Wrapped><Glow','night={[20, 1600, 1900]}><Wrapped><Glow')):
    assert s.count(a)==1,a; s=s.replace(a,b)
open('remotion/src/Shots.tsx','w').write(s)

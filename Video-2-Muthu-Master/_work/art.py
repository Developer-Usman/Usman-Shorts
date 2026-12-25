import re
p="src/Art.tsx"; t=open(p).read()
def rep(a,b,n=1):
    global t
    assert t.count(a)>=1,(a[:80],t.count(a)); t=t.replace(a,b) if n==0 else t.replace(a,b,n)
# the example's own people and objects go
for w in "jones hill boss talker doctor c1 c2 c3".split():
    t=re.sub(rf'^  {w}: \{{.*\n','',t,flags=re.M)
rep('"jones" | "hill" | "boss" | "talker" | "doctor" | "c1" | "c2" | "c3" | ','"master" | "ma" | "g1" | "g2" | "g3" | "g4" | "g5" | "g6" | ')
rep('vest?: string;','vest?: string; /** wrapped cloth of a man, colour */ lungi?: string; /** cloth over the shoulder */ towel?: string; pocket?: boolean;')
P='''  master: { skin: "#9a6540", dark: "#6d432a", cloth: "#ddd2ba", shade: "#a99d85", light: "#f1e9d6", trim: "#b9ad94", legs: "#9a6540", hair: "#c3bbad", shine: "#8a8276", old: true, lungi: "#4f6b78", towel: "#b5482f", pocket: true, nose: 0.66, jaw: 2, chin: -3, wide: 0.97, iris: "#4b2c1a", size: 0.95 },
  ma: { skin: "#a56c45", dark: "#754a2e", cloth: "#8c3a2f", shade: "#60251e", light: "#b15c4c", trim: "#c79a45", legs: "#60251e", hair: "#231916", shine: "#6d5d55", hat: "dupatta", hatC: "#c2863a", hatD: "#8d5c22", woman: true, nose: 0.5, jaw: -4, chin: -4, wide: 0.94, iris: "#4b2c1a", size: 0.93 },
  g1: { skin: "#8d5937", dark: "#623b23", cloth: "#a8672f", shade: "#7b481f", light: "#c98a50", trim: "#7b481f", legs: "#8d5937", hair: "#231916", shine: "#6d5d55", tache: "thick", lungi: "#cbbd9c", nose: 1.05, jaw: 16, iris: "#4b2c1a" },
  g2: { skin: "#a87149", dark: "#784a2d", cloth: "#cbbd9c", shade: "#9d9073", light: "#e4d9bf", trim: "#9d9073", legs: "#a87149", hair: "#d2cabb", shine: "#978d80", tache: "thick", bald: true, old: true, lungi: "#7d3440", nose: 1.15, jaw: 8, iris: "#6f8086", size: 0.95 },
  g3: { skin: "#a56c45", dark: "#754a2e", cloth: "#4f6b62", shade: "#364b44", light: "#789389", trim: "#364b44", legs: "#6f5f49", hair: "#231916", shine: "#6d5d55", tache: "thin", pocket: true, nose: 0.8, chin: 6, iris: "#4b2c1a", size: 1.02 },
  g4: { skin: "#94603c", dark: "#694126", cloth: "#6b7a4a", shade: "#4a5632", light: "#92a06d", trim: "#4a5632", legs: "#94603c", hair: "#3b241a", shine: "#7a5a48", tache: "thick", beard: "goatee", lungi: "#d6cbb2", nose: 0.9, jaw: 28, wide: 1.1, iris: "#4b2c1a", size: 0.98 },
  g5: { skin: "#b57d57", dark: "#865638", cloth: "#5d3a57", shade: "#40263c", light: "#85607e", trim: "#40263c", legs: "#4a3a30", hair: "#231916", shine: "#6d5d55", nose: 0.7, chin: 8, wide: 0.97, iris: "#4b2c1a" },
  g6: { skin: "#8d5937", dark: "#623b23", cloth: "#c08a45", shade: "#8f6229", light: "#dcb070", trim: "#8f6229", legs: "#8d5937", hair: "#7d7469", shine: "#b5ab9c", tache: "thick", old: true, lungi: "#4d6650", towel: "#d6cbb2", nose: 1.2, jaw: 10, iris: "#4b2c1a", size: 0.96 },
'''
rep('export const LOOK: Record<Who, Look> = {\n','export const LOOK: Record<Who, Look> = {\n'+P)
rep('L.old && who === "doctor" ? "#6e655b" : L.hair','L.hair')
rep('who === "doctor" ? C.light : C.trim','C.trim')
t=re.sub(r'\{who === "jones" \|\| .*?"sipahi" \?','{C.pocket || who === "sipahi" ?',t,count=1)
t=re.sub(r'\n\s*\{who === "boss" \? <>.*?</> : null\}','',t,count=1)
rep('who === "talker" ? "#b9924e" : C.skirt','C.skirt')
rep('who === "boss" ? "#8d2f2a" : C.trim','C.trim')
rep('who === "boss" || who === "sipahi"','who === "sipahi"')
rep('{C.vest || C.woman ? null :','{C.vest || C.woman || C.lungi ? null :')
rep('col = C.woman ? C.cloth : C.legs','col = C.woman ? C.cloth : C.lungi && !up ? C.lungi : C.legs')
# lungi under the shirt, towel over the shoulder
i=t.index('      <path d={`M-122 -462 H94 L')
t=t[:i]+'''      {C.lungi && up ? <g><path d="M-112 -470 H96 L132 -112 Q0 -84 -146 -112Z" fill={C.lungi} {...ink()} /><path d="M-108 -466 H-58 L-86 -98 L-142 -110Z" fill={INK} opacity=".24" /><path d="M58 -440 Q20 -260 44 -98 M84 -430 Q66 -260 86 -102 M-30 -420 L-38 -96" fill="none" stroke={INK} strokeWidth="3.6" opacity=".5" strokeLinecap="round" /><path d="M-140 -140 Q0 -112 128 -140" fill="none" stroke={C.trim} strokeWidth="8" opacity=".8" /></g> : null}
'''+t[i:]
i=t.index('      <Arm who={who} from={[-88, -668]}')
t=t[:i]+'''      {C.towel ? <g><path d="M-96 -742 Q-58 -766 -22 -738 Q0 -650 -8 -486 L-74 -480 Q-66 -650 -110 -716Z" fill={C.towel} {...ink(6)} /><path d="M-40 -735 Q-22 -640 -30 -490 M-72 -740 Q-46 -640 -54 -488 M-74 -520 L-8 -526 M-73 -504 L-8 -509" fill="none" stroke="#f1e4c4" strokeWidth="4.5" opacity=".6" /></g> : null}
'''+t[i:]
# objects of the example -> objects of this story
a=t.index('/** The ghost: a tall'); t=t[:a]+'''/** Steel tumbler, mouth at 0,0, 100 high. */
export const Tumbler: React.FC = () => <g><path d="M-46 0 L-36 104 H36 L46 0Z" fill="#a9a08d" {...ink(6)} /><path d="M-42 4 L-33 100 H-10 L-14 4Z" fill="#6d675c" opacity=".7" /><path d="M24 8 L18 98" stroke="#ece4d0" strokeWidth="7" strokeLinecap="round" /><ellipse rx="46" ry="11" fill="#4a3326" {...ink(5)} /></g>;
/** Glass of milk tea, foot at 0,0, 110 high. full 0-1 */
export const Tea: React.FC<{ full?: number }> = ({ full = 1 }) => <g><path d="M-36 -110 L-28 0 H28 L36 -110Z" fill="#e9dfc4" opacity=".55" />{full > 0 ? <path d={`M${-28 - 7 * full} ${-88 * full} L-27 -5 H27 L${28 + 7 * full} ${-88 * full}Z`} fill="#b0703c" /> : null}{full > 0 ? <path d={`M${-28 - 7 * full} ${-88 * full} h${56 + 14 * full} v11 h${-56 - 14 * full}Z`} fill="#e6c598" /> : null}<path d="M-36 -110 L-28 0 H28 L36 -110Z" fill="none" {...ink(5.5)} /><path d="M20 -98 L15 -14" stroke="#fff6df" strokeWidth="6" opacity=".7" strokeLinecap="round" /></g>;
/** Soft steam rising from 0,0. */
export const Steam: React.FC<{ f: number; s?: number; o?: number }> = ({ f, s = 1, o = 0.5 }) => <g transform={`scale(${s})`} fill="none" stroke="#fbf0d6" strokeLinecap="round">{[0, 1, 2].map((i) => { const u = ((f * 0.022 + i / 3) % 1), x = (i - 1) * 26; return <path key={i} d={`M${x} ${-u * 190} q${24 * Math.sin(f * 0.1 + i)} -40 0 -80 q${-26 * Math.sin(f * 0.1 + i)} -40 0 -80`} strokeWidth={18 + u * 22} opacity={o * Math.sin(u * Math.PI)} />; })}</g>;
/** Wrapped baby on an arm, head to the right at 0,0, one small hand up. */
export const Baby: React.FC<{ up?: number }> = ({ up = 0 }) => <g><path d="M-40 -34 Q-190 -70 -262 0 Q-240 86 -90 84 Q-10 80 10 44Z" fill="#dccfae" {...ink()} /><path d="M-200 -36 Q-130 20 -60 60 M-130 -50 Q-80 0 -20 30" fill="none" {...ink(4)} opacity=".5" /><circle r="64" fill="#a56c45" {...ink()} /><path d="M-60 -20 Q-40 -78 14 -62 Q-10 -40 -60 -20Z" fill="#231916" {...ink(4)} /><path d="M12 2 q12 8 24 0 M22 30 q10 8 20 -2" fill="none" {...ink(4.5)} /><g transform={`translate(-58 -30) rotate(${-40 - up * 26})`}><path d="M0 -15 H62 V15 H0Z" fill="#dccfae" {...ink(6)} /><circle cx="78" r="21" fill="#a56c45" {...ink(6)} /></g></g>;
'''
open(p,"w").write(t)
c=open("src/Cast.tsx").read(); print(c)

# Builds the project's drawing parts from Video 9's (same style, new people). Run once in the video folder.
import re, shutil, glob, os
V9="../Video-9-Silent-Bride/remotion/"; V8="../Video-8-Lost-Brother/remotion/"; V2="../Video-2-Muthu-Master/remotion/"; S="remotion/src/"
for f in ("Art.tsx","Places.tsx","Composition.tsx","Overlay.tsx","Root.tsx"): shutil.copy(V9+"src/"+f,S+f)
for v in (V2,V8,V9):
    for f in glob.glob(v+"public/bg-*.webp"): shutil.copy(f,"remotion/public/")
shutil.copy("../Video-9-Silent-Bride/_work/head.tsx","_work/head.tsx")
t=open(S+"Art.tsx").read()
sk=[("#a87149","#784a2d"),("#b57d57","#865638"),("#94603c","#6a4228"),("#a06a43","#714629")]
hr='hair: "#231916", shine: "#6d5d55", iris: "#4b2c1a"'; gr='hair: "#b9b0a0", shine: "#e4dccb", iris: "#4b2c1a"'
def c(a,b,l,tr,legs): return f'cloth: "{a}", shade: "{b}", light: "{l}", trim: "{tr}", legs: "{legs}"'
nk='skin: "#a87149", dark: "#784a2d", nose: 1.12, jaw: 16, chin: 6, wide: 1.02'
bt='skin: "#b57d57", dark: "#865638", woman: true, hat: "dupatta", hatC: "#c0883a", hatD: "#8c5f22", '+c("#4f6b62","#374d46","#7b968b","#c79a45","#374d46")
L=dict(
 ladka='skin: "#b07850", dark: "#805031", nose: 0.62, jaw: 2, chin: 0, wide: 0.97, size: 0.8, headK: 1.1, '+hr+', '+c("#e2d8bd","#ada283","#f3ecd8","#ada283","#4a5a63"),
 nakli=nk+', beard: "full", tache: "thin", skirt: true, size: 1.02, '+hr+', '+c("#cf7a2e","#96531b","#e6a35c","#96531b","#cf7a2e"),
 nakliBabu=nk+', tache: "thick", skirt: true, vest: "#5a3340", size: 1.04, '+hr+', '+c("#dccfae","#a3946f","#ece2c8","#a3946f","#cbbf9f"),
 nakliBoorha=nk+', tache: "thick", old: true, skirt: true, size: 1, '+gr+', '+c("#b9ab8c","#857a5f","#d0c5a9","#857a5f","#cbbf9f"),
 maa='skin: "#b07a53", dark: "#7f5236", woman: true, old: true, nose: 0.85, jaw: 10, chin: 2, wide: 1, size: 0.9, hat: "dupatta", hatC: "#ddd2b8", hatD: "#ab9f84", hair: "#6e625a", shine: "#a89c90", iris: "#4b2c1a", '+c("#7d3440","#57222d","#a55562","#c79a45","#57222d"),
 baap='skin: "#a87149", dark: "#784a2d", old: true, blind: true, nose: 1.15, jaw: 14, chin: 6, wide: 1.05, size: 1, hat: "turban", hatC: "#c9a24f", hatD: "#8f6d2a", tache: "thick", beard: "long", skirt: true, vest: "#4d6650", hair: "#d8d0c0", shine: "#fff8e8", iris: "#aab3b0", '+c("#e0d5b8","#a89c7c","#f0e8d2","#a89c7c","#d6cbb2"),
 beti=bt+', nose: 0.5, jaw: 3, chin: 0, wide: 0.96, size: 0.92, '+hr,
 betiBari=bt+', old: true, nose: 0.7, jaw: 9, chin: 1, wide: 0.99, size: 0.92, hair: "#a79d90", shine: "#e4dccb", iris: "#4b2c1a"',
 judge='skin: "#b57d57", dark: "#865638", glasses: true, old: true, nose: 0.9, jaw: 24, chin: 2, wide: 1.08, size: 1, '+gr+', '+c("#33292a","#1f1819","#5a4b4c","#e2d8bd","#33292a"),
 wakeel='skin: "#a06a43", dark: "#714629", tache: "thin", nose: 1.2, jaw: 4, chin: 10, wide: 0.96, size: 1.03, '+hr+', '+c("#33292a","#1f1819","#5a4b4c","#e2d8bd","#4a4140"),
 sipahi='skin: "#94603c", dark: "#6a4228", hat: "cap", hatC: "#8a744a", hatD: "#5d4d2e", tache: "thick", nose: 1, jaw: 20, chin: 4, wide: 1.05, size: 1.05, '+hr+', '+c("#a48a58","#74603a","#c4ac7c","#74603a","#8a744a"),
 doctor='skin: "#b57d57", dark: "#865638", glasses: true, nose: 0.8, jaw: 8, chin: 4, size: 1, skirt: true, '+hr+', '+c("#e6e0cf","#b0a88f","#f8f4e8","#b0a88f","#5c564c"))
G=[("turban","#a8432a","#74291a","thick","#d6cbb2","#9b8f72",1,.9,""),("topi","#d6cbb2","#a3977a","thin","#5f7350","#435338",.97,1.1,""),(None,0,0,"thin","#4f6b62","#374d46",1.03,.8,""),("dupatta","#7f8f5a","#566339",None,"#a8672f","#76451d",.9,.55,"woman"),("turban","#d6cbb2","#a3977a","thick","#96643f","#6a4228",.98,1.2,"old"),(None,0,0,"thick","#5d3a57","#40263c",1,1,"bald"),("dupatta","#b8564a","#7e332b",None,"#5d6a7a","#414c5a",.88,.9,"woman old"),("turban","#c79a45","#8f6d2a",None,"#7d6b4a","#574a31",1.02,1,"goatee")]
for i,(h,hc,hd,ta,cl,sh,sz,no,ex) in enumerate(G):
    s,d=sk[i%4]; e='' if not h else f'hat: "{h}", hatC: "{hc}", hatD: "{hd}", '
    if ta: e+=f'tache: "{ta}", '
    for w in ex.split(): e+='beard: "goatee", ' if w=="goatee" else f'{w}: true, '
    if "woman" not in ex: e+='skirt: true, '
    L[f"g{i+1}"]=f'skin: "{s}", dark: "{d}", {e}nose: {no}, jaw: {(i*7)%24}, chin: {(i*5)%10}, size: {sz}, '+(gr if "old" in ex else hr)+', '+c(cl,sh,cl,sh,"#cbbf9f")
a=t.index("export const LOOK"); a=t.index("{\n",a)+2; b=t.index("\n};",a)
t=t[:a]+"\n".join(f"  {k}: {{ {v} }}," for k,v in L.items())+t[b:]
t=re.sub(r'export type Who = .*?;','export type Who = '+" | ".join(f'"{w}"' for w in L)+';',t,count=1)
t=t.replace("bald?: boolean;","bald?: boolean; /** clouded eyes */ blind?: boolean;",1)
t=t.replace('<circle r="6" fill="#120b08" />','<circle r="6" fill={L.blind ? "#d3d8d2" : "#120b08"} />',1)
# scar above the ear, seen through a bare line in the hair
t=t.replace("wild?: boolean };","wild?: boolean; scar?: boolean };",1).replace("tear = 0, wild })","tear = 0, wild, scar })",1)
m='<path d="M-46 -158 Q-88 -176 -88 -130'
assert t.count(m)==1
t=t.replace(m,'{scar ? <g><path d="M-84 -252 Q-58 -236 -50 -196 Q-46 -180 -38 -172 Q-34 -186 -38 -202 Q-48 -244 -78 -264Z" fill={L.skin} {...ink(3)} /><path d="M-77 -254 Q-52 -234 -43 -184" fill="none" stroke="#e3b59a" strokeWidth="7" strokeLinecap="round" /><path d="M-74 -238 l14 -12 M-62 -220 l15 -8 M-55 -200 l15 -5" fill="none" stroke="#e3b59a" strokeWidth="5" strokeLinecap="round" /></g> : null}\n    '+m)
t+='''
/** Cloth school bag on a long strap; the strap starts at 0,0 and the bag hangs below. */
export const SchoolBag: React.FC<{ l?: number }> = ({ l = 250 }) => <g><path d={`M0 0 Q-14 ${l / 2} -52 ${l} M4 0 Q34 ${l / 2} 62 ${l}`} fill="none" {...ink(20)} /><path d={`M0 0 Q-14 ${l / 2} -52 ${l} M4 0 Q34 ${l / 2} 62 ${l}`} fill="none" stroke="#7a5a34" strokeWidth="9" /><g transform={`translate(4 ${l})`}><path d="M-88 -8 H92 L100 142 Q4 164 -98 142Z" fill="#8a6b3d" {...ink(7)} /><path d="M-88 -8 H-44 L-50 150 L-98 142Z" fill="#5d4626" opacity=".6" /><path d="M-94 -14 H98 L92 62 Q4 92 -90 62Z" fill="#a5834f" {...ink(6)} /><rect x="-15" y="52" width="36" height="42" rx="5" fill="#c79a45" {...ink(5)} /></g></g>;
'''
open(S+"Art.tsx","w").write(t)
c2=open(S+"Composition.tsx").read()
c2=c2.replace('import { Thumb } from "./Thumb";\n','').replace('<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} />','').replace("BrideShort","SonShort").replace("height={2900}","height={2000}")
c2=re.sub(r'const FADE: .*','const FADE: Record<number, number> = { 3: 8, 4: 8 };',c2); open(S+"Composition.tsx","w").write(c2)
open(S+"Cast.tsx","w").write('''import React from "react";
import { AbsoluteFill } from "remotion";
import { LOOK, Person, Who } from "./Art";
/** Every person of the story on one sheet. */
export const Cast: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#d2a068" }}><svg viewBox="0 0 2400 2000" width="2400" height="2000">{(Object.keys(LOOK) as Who[]).map((w, i) => { const x = 170 + (i % 8) * 290, y = 600 + Math.floor(i / 8) * 640; return <g key={w}><g transform={`translate(${x} ${y}) scale(.52)`}><Person who={w} scar={w === "ladka"} mouth={i % 4 === 1 ? 0.5 : 0} /></g><text x={x} y={y + 38} textAnchor="middle" fontSize="28" fontFamily="Georgia" fill="#2b1a12">{w}</text></g>; })}</svg></AbsoluteFill>;
''')

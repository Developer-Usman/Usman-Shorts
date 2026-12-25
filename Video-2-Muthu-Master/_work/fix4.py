import json,re
def edit(p,rs):
    t=open(p).read()
    for a,b in rs: assert t.count(a)==1,(a[:80],t.count(a)); t=t.replace(a,b)
    open(p,"w").write(t)
edit("remotion/src/Art.tsx",[('    {eye(28, 24, 17, 1)}','    {L.jasmine ? <g><circle cx="58" cy="-200" r="7.5" fill="#8d1f1a" /><circle cx="-62" cy="-66" r="13" fill="#d6ad4c" {...ink(4)} /><path d="M-76 -50 H-48 L-54 -24 H-70Z" fill="#d6ad4c" {...ink(4)} /></g> : null}\n    {eye(28, 24, 17, 1)}')])
edit("remotion/src/Shots.tsx",[('translate(900 1700) scale(1.3)','translate(1130 1730) scale(1.2)'),('translate(330 1660) scale(1.2)"><Person who="wid" pose="floor"','translate(300 1650) scale(1.2)"><Person who="wid" pose="floor"'),('translate(150 1560) scale(1.05)','translate(110 1500) scale(.9)')])
open("remotion/src/Thumb.tsx","w").write('''import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Baby, INK, Lamp, Person } from "./Art";
import { Finish } from "./Overlay";
/** Cover picture: old Muthu in a man's shirt; on the wall behind, the shadow of a mother with a baby. */
export const Thumb: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#2b1a12" }}>
  <Img src={staticFile("bg-wall.webp")} style={{ position: "absolute", left: -330, top: -300, width: 1700, maxWidth: "none", filter: "brightness(.8) saturate(1.15)" }} />
  <AbsoluteFill style={{ background: "radial-gradient(circle 900px at 330px 1130px, rgba(255,178,80,.7), transparent), linear-gradient(rgba(40,18,8,.55), transparent 45%)" }} />
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g style={{ filter: "brightness(0) blur(5px)" }} opacity=".8" transform="translate(170 2130) scale(1.6)"><Person who="ma" noShadow nod={14} near={[190, -500]} nearHand="flat" far={[230, -540]} /><g transform="translate(262 -592) rotate(-14) scale(.95)"><Baby up={0.8} /></g></g></svg>
  <div style={{ position: "absolute", top: 180, width: "100%", textAlign: "center", fontFamily: "Impact, 'Arial Narrow Bold', sans-serif", textTransform: "uppercase", color: "#f2c14e", WebkitTextStroke: `16px ${INK}`, paintOrder: "stroke fill", lineHeight: 1 }}><div style={{ fontSize: 112, color: "#f3e6c8" }}>Whose</div><div style={{ fontSize: 262, marginTop: -2 }}>Shadow?</div></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(815 2560) scale(-1.95 1.95)"><Person who="master" lid={0.1} look={-0.1} brow="worry" mood="sad" nod={3} near={[24, -598]} nearHand="flat" nearTurn={-16} /></g><g transform="translate(150 1640) scale(1.5)"><Lamp f={7} /></g></svg>
  <Finish />
</AbsoluteFill>;
''')
c=open("remotion/src/Composition.tsx").read()
if "Thumb" not in c:
    c=c.replace('\nimport','\nimport { Thumb } from "./Thumb";\nimport',1); m=re.search(r'<Composition id="Cast"',c); c=c[:m.start()]+'<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} />'+c[m.start():]
    open("remotion/src/Composition.tsx","w").write(c)
P=json.load(open("project.json"));P["title"]="The Man Who Was Her Mother"
P["music"].update(under_voice_db=-9,gap_db=-3)
X=[];a=lambda n,at,l,**k:X.append(dict(name=n,at=at,level=l,**k))
for s,e,l in(("s1","s3",-31),("s4","s5",-30),("s14","s15",-30),("s25","s26",-33),("s28","s33",-33),("s37","s38",-34),("s43","s50",-37)): a("teashop",s,l,until=e,fade_in=.15,fade_out=.3)
for s,e in(("s9","s10"),("s16","s18"),("s42","s43"),("s50","end")): a("night",s,-32,until=e,fade_in=.3,fade_out=.4)
for s,e in(("s5","s7"),("s11","s14"),("s34","s36")): a("garden",s,-31,until=e,fade_in=.3,fade_out=.3)
a("sea","s18",-28,until="s23",fade_in=.4,fade_out=.4);a("sea","s41",-29,until="s42",skip=5,fade_in=.3,fade_out=.3)
a("fire","s42",-31,until="s43",fade_in=.3,fade_out=.3);a("fire","s50",-31,until="end",fade_in=.4,fade_out=.5)
a("bus","s23",-26,until="s24",fade_in=.2,fade_out=.2)
a("pour","s1+0.2",-27);a("pour","s25-0.1",-21,length=1.15,fade_out=.1)
a("heart","s8-0.05",-17,skip=.28,length=1.1,fade_out=.2);a("heart","s15+0.3",-21,skip=.28,length=2.1,fade_out=.3)
a("clatter","s8+1.05",-23,skip=1.62);a("clatter","s13",-28,skip=.45,length=.75,fade_out=.15)
a("brick","s12+0.1",-24,skip=.2,length=.4);a("bell","s18",-20);a("bell","s36",-27)
a("scissors","s19+0.17",-17);a("slap",["s26+0.2","s26+0.7","s26+1.2"],-19,skip=.68,length=.35)
a("cheer","s27-0.1",-24,skip=.3,length=2.6,fade_out=.5);a("cheer","s36",-32,skip=.3,length=1.8,fade_out=.5)
a("smash","s32-0.05",-15,skip=.225);a("coin","s33+0.52",-19)
a("door","s39+0.56",-19,skip=.55,length=.6,fade_out=.2);a("lock","s39+0.85",-24)
a("stamp",["s46+0.2","s47+0.2","s47+0.82"],-20)
a("whoosh",["s5-0.15","s11-0.15","s18-0.15","s23-0.15","s28-0.15","s36-0.15","s42-0.15"],-29);a("whoosh",["s20+0.1","s24+0.05","s24+0.6","s31+0.05","s34"],-30)
a("boom",["s1","s3","s15","s50+0.1"],-20);a("boom",["s8+0.95","s22","s32","s48"],-18)
a("boom",["s7","s9+0.2","s17","s21","s28","s29","s30","s37+0.2","s41+1.2","s44","s49","s50+1.4"],-24);a("boom",["s10+0.1","s35+0.3","s43+0.2"],-27)
P["sfx"]=X;json.dump(P,open("project.json","w"),indent=1)

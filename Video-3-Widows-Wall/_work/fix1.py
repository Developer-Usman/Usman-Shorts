import json
p="remotion/src/Shots.tsx"; s=open(p).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
r('to={[-90, 430, 2.1]} night={YARD}>{Wallback}','to={[-90, 430, 2.1]} night={YARD}><MudWall x0={-420} x1={1500} y={960} y2={1530} />')
r('bz={2} by={-520} blur={5} night={[760','bz={2} by={-900} blur={5} night={[760')
r('bz={2} by={-520} blur={5} night={[800','bz={2} by={-900} blur={5} night={[800')
r('bz={2} by={-520} blur={5} night={[220','bz={2} by={-800} blur={5} night={[220')
r('translate(430 2360) scale(1.7)"><Person who="karim" mouth={m} brow="stern"','translate(350 2360) scale(1.7)"><Person who="karim" mouth={m} brow="stern"')
r('translate(1120 2330) scale(-1.5 1.5)','translate(960 2330) scale(-1.4 1.4)')
r('ez(f, 0, 7, 60, 214)','ez(f, 0, 7, 60, 178)')
r('1120 - ez(f, 0, 40, 0, 560,','1130 - ez(f, 0, 40, 0, 360,')
r('translate(270 1800) scale(1)"><Person who="mistri" pose="kneel" lid={ez(f, 30','translate(230 1800) scale(1)"><Person who="mistri" pose="kneel" lid={ez(f, 30')
r('ez(f, 30, 42, 10, 110), ez(f, 30, 42, -480, -760)','ez(f, 30, 42, 10, 200), ez(f, 30, 42, -480, -600)')
r('near={[90, ez(f, 2, 12, -560, -900)]} nearHand="flat" nearTurn={-20} back={<Bricks x={620} y={1700} cols={6} rows={15} />}','near={[130, ez(f, 2, 14, -480, -560)]} nearHand="open" far={[150, ez(f, 2, 14, -450, -530)]} farHand="open" back={<Bricks x={620} y={1700} cols={6} rows={15} />} front={<g transform={`translate(${430 + 158 * 1.77} ${2520 - (628 - ez(f, 2, 14, 80, 0)) * 1.77}) scale(1.3)`}><Brick /></g>}')
r('<g transform="translate(270 1600) scale(-1.7 1.7)"><Lamp f={f} /></g>','<g transform="translate(300 1470) scale(-1.7 1.7)"><Lamp f={f} /></g>',2)
r('lid={0.3} look={0.5} lookY={0.4} nod={5 + m * 3}','near={[96, -540]} nearHand="open" nearTurn={24} lid={0.3} look={0.5} lookY={0.4} nod={5 + m * 3}')
r('from={[40, 60, 1]} to={[-40, -40, 1.5]}','from={[-40, 60, 1]} to={[170, 40, 1.45]}')
r('from={[0, 60, 1]} to={[-60, -80, 1.42]}','from={[0, 60, 1]} to={[60, -80, 1.42]}')
r('["darzi", 670, -1], ["chacha", 850','["karim", 640, -1], ["chacha", 850')
open(p,"w").write(s)
j=json.load(open("project.json"))
def e(name,at,level,**k): return {"name":name,"at":at,"level":level,**k}
j["sfx"]=[
 e("night","s1",-31,until="s2",fade_in=.1,fade_out=.3), e("night","s5",-31,until="s18",fade_in=.4,fade_out=.4), e("night","s24",-33,until="s31+1.4",fade_in=.4,fade_out=1),
 e("garden","s2",-32,until="s4",fade_in=.2,fade_out=.3), e("garden","s18",-32,until="s20",fade_in=.3,fade_out=.3), e("garden","s22",-34,until="s24",fade_in=.3,fade_out=.3), e("garden","s31+1.2",-30,until="end-0.3",fade_in=1,fade_out=1),
 e("murmur","s3",-27,until="s4+1.2",fade_in=.1,fade_out=.5), e("murmur","s8",-28,until="s10",fade_in=.1,fade_out=.4), e("murmur","s13+2.2",-31,until="s14",fade_in=.2,fade_out=.3), e("murmur","s22",-29,until="s23",fade_in=.1,fade_out=.4), e("murmur","s24",-28,until="s25+1.2",fade_in=.1,fade_out=.6),
 e("fire","s10",-32,until="s14",fade_in=.2,fade_out=.4), e("fire","s24",-32,until="s27",fade_in=.2,fade_out=.5),
 e("rain","s20",-23,until="s22",fade_in=.35,fade_out=.4), e("collapse","s20+1.95",-15), e("crack",["s20+0.6"],-22),
 e("brick",[.15,5.3,"s12+0.3","s19+0.55"],-26), e("stamp",1.36,-17), e("stamp",["s7+0.42"],-18), e("thud",["s9+1.25"],-15), e("thud",["s33+2.6"],-24),
 e("lay",["s14+0.5","s15+0.1","s15+0.55","s15+0.95","s32+0.9","s33+0.5","s33+1.3"],-24), e("coin","s18+1.5",-26), e("brick",["s29+0.3","s30+0.75"],-23),
 e("pop",["s5+1.5"],-31), e("clatter",["s24+0.45"],-27), e("cheer","s35+1.2",-34,fade_in=.4,fade_out=.6,until="end-0.4"),
 e("whoosh",["s2-0.06","s4-0.06","s8-0.06","s10-0.06","s16-0.06","s22-0.06","s25-0.06","s29-0.06","s33-0.06"],-30),
 e("heart",["s6+0.4","s6+2.0","s16+1.9","s17+0.5","s26+0.3","s28+0.2"],-23),
 e("boom",[.12,"s1+2.15","s2+1.4","s3+1.0","s7+0.42","s8+0.2","s9+1.25","s11+0.7","s12+0.35","s13+0.5","s17+0.1","s21+0.1","s23+0.2","s24+0.5","s25+1.0","s30+0.75","s31+1.3"],-20)]
j["music"].update({"file":"music.mp3","skip":0})
print(j["music"]); json.dump(j,open("project.json","w"),indent=1,ensure_ascii=False)

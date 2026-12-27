p="_work/shots_a.py"; t=open(p).read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
r("const KNOCKS = [5, 13, 21, 39];","const KNOCKS = [5, 12, 19, 25];")
r("at: number[], n = 6)","at: number[], n = 4)")
r("K = [24, 31], b","K = [24, 31, 38], b")
r("r = (2.5 + random","r = (3.5 + random")
r('blur={8} night={[900, 700, 1250]}>','blur={8} night={[640, 1000, 1350]}><path d="M905 -200 H925 V1300 H905Z" fill="#ffcf7a" opacity={0.55 + Math.sin(f * 0.6) * 0.12} style={{ filter: "blur(7px)" }} />')
# shot 2: lantern in the near hand, the far hand reaches
r('hx = 60 + r * 128 - d * 90, hy = -470 - r * 118 + d * 110','hx = 110 + r * 100 - d * 70, hy = -470 - r * 150 + d * 120')
r('<g transform={`translate(330 2170) scale(1.42)`}>','<g transform="translate(400 2040) scale(1.42)">')
r('near={[hx, hy]} nearHand="open" nearTurn={ez(f, 14, 24, -8, 24)} far={[-10, -430]} /></g>\n    <g transform={`translate(196 1580)','far={[hx, hy]} farHand="open" farTurn={ez(f, 14, 24, -8, 24)} near={[-86, -450]} /></g>\n    <g transform={`translate(${290 + Math.sin(f * 0.22) * 3} 1436)')
r('scale(1.3)`}><Lantern f={f} /></g></Shot>; };\n\n/** 3.','scale(1.25)`}><Lantern f={f} /></g></Shot>; };\n\n/** 3.')
r('night={[330, 1500, 1500]}','night={[330, 1560, 1500]}')
# shot 3
r('near={[150, -560 - l * 40]} nearHand="flat" nearTurn={-50}','far={[176, -590 - l * 50]} farHand="flat" farTurn={-46} near={[-30, -640]}')
r('translate(170 1560) rotate(${Math.sin(f * 0.2) * 4}) scale(1.7)','translate(${282 + l * 84} ${1300 + l * 4}) rotate(${Math.sin(f * 0.2) * 4}) scale(1.6)')
r('night={[260, 1560, 1700]}','night={[330, 1440, 1700]}')
r('from={[-90, 40, 1]} to={[60, 90, 1.32]} night={[800, 1330, 1050]}','from={[-60, 260, 1.2]} to={[0, 300, 1.52]} night={[800, 1340, 1150]}')
r('translate(330 1745) scale(.96)','translate(330 1650) scale(.96)')
r('near={[60, -610]} nearHand="fist" far={[100, -590]} /></g>\n    <path d="M60 1660','near={[60, -610]} nearHand="fist" far={[100, -590]} /></g>\n    <g transform="translate(0 -14)"><path d="M60 1660')
r('Q480 1540 450 1450" fill="none" {...ink(4.5)} opacity=".5" />','Q480 1540 450 1450" fill="none" {...ink(4.5)} opacity=".5" /></g>')
open(p,"w").write(t)
import json
P=json.load(open("project.json"))
P["music"]={"file":"music.mp3","skip":0,"fade_out":[91.2,92.2]}
P["sfx"]=[
 {"name":"wind","at":"s1","level":-29,"until":"s3+1.29","fade_in":0.05,"fade_out":0.2},
 {"name":"night","at":"s3+1.29","level":-33,"until":"s4","fade_in":0.1,"fade_out":0.2},
 {"name":"knock","at":[0,2.71],"level":-13},
 {"name":"boom","at":[0.2,1.9,3.72,"s2+0.6","s3+1.29"],"level":-20},
 {"name":"heart","at":["s1+3.9","s3+1.5"],"level":-23},
 {"name":"whoosh","at":[3.48,"s2-0.06","s3-0.06"],"level":-30}]
json.dump(P,open("project.json","w"),indent=1)

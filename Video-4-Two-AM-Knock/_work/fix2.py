p="_work/shots_a.py"; t=open(p).read()
def r(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:70]); t=t.replace(a,b)
r('core=core.replace("export const Shade","export const Shade")','core=core.replace("#fadcb0 26%, #d9ae86 52%, #b18c72 78%, #967867 100%","#ffe6c0 26%, #ecc49c 52%, #cba68a 78%, #b0907c 100%")')
r('fill="#ffc766" opacity={g * 0.4} />','fill="#ffc766" opacity={g * 0.4} style={{ filter: "blur(14px)" }} />')
r('from={[-60, 90, 1.02]} to={[70, 20, 1.34]}','from={[-90, 110, 1.02]} to={[90, 0, 1.5]}')
r('from={[-40, 130, 1]} to={[60, 60, 1.36]}','from={[-50, 150, 1]} to={[60, 40, 1.5]}')
r('from={[-50, 20, 1]} to={[40, -60, 1.3]}','from={[-60, 20, 1]} to={[50, -70, 1.4]}')
open(p,"w").write(t)
import json
P=json.load(open("project.json"))
for s in P["sfx"]:
    if s["name"]=="boom": s["at"]=[0.2,"s2+0.6"]; s["level"]=-21
    if s["name"]=="heart": s["at"]=["s3+1.5"]
    if s["name"]=="knock": s["level"]=-14
json.dump(P,open("project.json","w"),indent=1)

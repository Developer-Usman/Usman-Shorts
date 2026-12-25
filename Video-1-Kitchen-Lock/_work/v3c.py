import json
p='remotion/src/Shots.tsx';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('#cfa988 52%, #a3836d 78%, #88705f 100%','#d9b492 52%, #b2917a 78%, #99806e 100%')
r('translate(890 2360) scale(-1.7 1.7)','translate(850 2360) scale(-1.62 1.62)'); r('translate(215 2330) scale(1.7)','translate(225 2330) scale(1.62)')
r('nearHand="point" nearTurn={0} far={[90, -430]}','nearHand="point" nearTurn={48} far={[90, -430]}')
r('ax = 500 + b * 130, bx = 800 + r + b * 90','ax = 490 + b * 110, bx = 790 + r + b * 60')
r('from={[0, 20, 1]} to={[0, 60, 1.16]} night={[540, 900, 1400]}','from={[0, 10, 1]} to={[0, 90, 1.26]} night={[540, 900, 1400]}')
i=s.index('export const BrassShut');b=s[i:]
for a,c in [('y = 1010 - s * 14;','y = 1010 - s * 14, w = ez(f, 14, 32, 0, 1);'),('to={[10, 70, 1.18]}','to={[10, 50, 1.34]}'),('translate(330 ${1190 - s * 14})','translate(${330 - w * 300} ${1190 - s * 14 + w * 260})'),('translate(${790 + (1 - s) * 60} ${1180 - s * 14})','translate(${790 + (1 - s) * 60 + w * 300} ${1180 - s * 14 + w * 260})')]:
    assert b.count(a)==1,a; b=b.replace(a,c)
s=s[:i]+b;open(p,'w').write(s)
P=json.load(open('project.json'));S=P['sfx']
for q in S:
    if q['name']=='boom' and isinstance(q['at'],list): q['at']=[a for a in q['at'] if a not in('s7+0.7','s24+1.3')]
    if q['name']=='key' and q['at']==['s7+0.6','s17+0.52']: q['at']=['s17+0.52']
    if q['at']=='s7+0.25': q['level']=-23
    if q['at']=='s38+0.4': q['level']=-19
    if q['at']=='s25+0.1' or q['at']==['s22+0.05','s25+0.1','s31+0.05']: q['level']=-24
    if q['at']=='s3+0.40': q['level']=-16.5
json.dump(P,open('project.json','w'),indent=1)

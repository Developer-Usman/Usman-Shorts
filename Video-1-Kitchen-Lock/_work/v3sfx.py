import json,re
M=json.load(open('_work/map.json'));O=json.load(open('_work/v2/project.json'));P=json.load(open('project.json'))
f=lambda x:re.sub(r's(\d+)',lambda m:'s%d'%M[m[1]],x) if isinstance(x,str) else [f(y) for y in x] if isinstance(x,list) else x
S=[]
for q in O['sfx']:
    q=dict(q)
    for k in('at','until'):
        if k in q:q[k]=f(q[k])
    if q['name']=='boom':q['level']-=2 if q['level']==-19 else 0
    if q['name']=='fire' and q['level']>-30:q['level']-=2
    if q['name']=='knock':q['level']-=1
    S.append(q)
S[-1]['at']='s38+0.4';S[-1]['level']=-16
S+=[dict(name='key',at='s7+0.25',level=-19),dict(name='boom',at=['s22+0.05','s25+0.1','s31+0.05'],level=-22)]
P.update(sfx=S,music=O['music'],duration=52.0);json.dump(P,open('project.json','w'),indent=1)

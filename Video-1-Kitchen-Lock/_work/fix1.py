import json
p='remotion/src/Shots.tsx';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
r('#ffeecb 0, #f0c894 26%, #c0926a 52%, #8f6c54 78%, #745747 100%','#fff3dc 0, #f4d6ae 26%, #cfa988 52%, #a3836d 78%, #88705f 100%')
r('rgba(255,176,74,.62), rgba(255,140,50,.18) 45%','rgba(255,190,110,.6), rgba(255,155,80,.18) 45%')
# shot 1, 13-like stillness: a longer camera move; shot 24: camera starts on the lock, then opens on the family
r('from={[0, 60, 1]} to={[45, 120, 1.14]}','from={[0, 60, 1]} to={[70, 130, 1.24]}')
r('from={[20, 190, 1.2]} to={[0, 60, 1]}','from={[-60, 20, 1.62]} to={[0, 60, 1]}')
r('nod={ez(f, 48, 58, 4, 10)} near={[150 + h * 12, -590 - h * 50]}','nod={ez(f, 48, 58, 4, 10) + breathe(f, 3) * 2} lean={Math.sin(f * 0.1) * 2.5} near={[150 + h * 12, -590 - h * 50]}')
open(p,'w').write(s)
v=json.load(open('voice.json'))
for i,g in {4:-2.0,7:1.5,8:1.0}.items(): v['parts'][i-1]['gain']=g
json.dump(v,open('voice.json','w'),indent=1)

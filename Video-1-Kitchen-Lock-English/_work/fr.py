import json,sys
S=json.load(open('remotion/src/shots.json'))['shots']
for a in sys.argv[1:]:
    s=S[int(a)-1]
    for p in (.15,.5,.88): print(s['from']+int(s['frames']*p),end=' ')

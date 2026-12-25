import json,subprocess,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe();R=16000
def pcm(f):return np.frombuffer(subprocess.run([FF,'-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'f4')
a=pcm('voiceover.mp3');db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
W=json.load(open('words.json'))['words'];S=json.load(open('project.json'))['shots']
print('phrases quieter than -24 or much faster:')
i=0
for s,n in zip(S,S[1:]+[dict(start=60)]):
    w=[x for x in W if s['start']-.05<=x['start']<n['start']-.05]
    if not w:print(s['n'],'NO WORDS');continue
    t0,t1=w[0]['start'],w[-1]['end'];x=a[int(t0*R):int(t1*R)];x=x[:len(x)//800*800]
    k=800;e=20*np.log10(np.sqrt((x[:len(x)//k*k].reshape(-1,k)**2).mean(1))+1e-9);v=db(x[np.repeat(e>-40,k)[:len(x)]]) if (e>-40).any() else -99
    cut=a[int((n['start'])*R)-400:int(n['start']*R)+400]
    print(s['n'],round(t0,2),'level',round(v,1),'wps',round(len(w)/(t1-t0),1),'at next cut',round(db(cut),0),' '.join(x['text'] for x in w))
# joins: click check = largest sample step at part starts/ends
t=0
for p in json.load(open('voice.json'))['parts']:
    c=len(json.load(open(p['words']))['words']);q,z=W[t],W[t+c-1];t+=c
    print(p['file'],'start',q['start'],'end',z['end'],'max step near start',round(float(np.abs(np.diff(a[max(0,int((q['start']-.06)*R)):int((q['start']+.02)*R)])).max()),3))
m=json.load(open('remotion/src/mouth.json'));m=np.array(m,float);n=len(m)
f=R//24;e=np.array([np.sqrt(np.mean(a[j*f:(j+1)*f]**2)) if (j+1)*f<=len(a) else 0 for j in range(n)])
print('mouth vs voice corr by lag frames',{l:round(float(np.corrcoef(np.roll(m,-l)[5:-5],e[5:-5])[0,1]),2) for l in range(-4,5)})

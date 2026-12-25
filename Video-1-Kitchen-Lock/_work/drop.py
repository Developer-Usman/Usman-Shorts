import json,wave,subprocess,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe();SR=44100
def cut(n,a,b): # drop words a..b (inclusive index)
    W=json.load(open(f'voice/{n}t.json'))['words']
    s=np.frombuffer(subprocess.run([FF,'-v','error','-i',f'voice/{n}t.wav','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).copy()
    print(n,'dropping:',' '.join(w['text'] for w in W[a:b+1]))
    def quiet(t,r=.16):  # quietest 10ms near t
        K=441;i0=int(max(0,t-r)*100);i1=int((t+r)*100);e=[(s[i*K:i*K+K]**2).mean() if (i+1)*K<=len(s) else 0 for i in range(i0,i1)];return (i0+int(np.argmin(e)))/100
    x=quiet(W[a]['start']);y=quiet(W[b+1]['start']) if b+1<len(W) else len(s)/SR
    L,R=s[:int(x*SR)],s[int(y*SR):]
    f=300;L[-f:]*=np.linspace(1,0,f)
    if len(R)>f:R[:f]*=np.linspace(0,1,f)
    o=np.concatenate([L,np.zeros(int(.12*SR),np.float32),R]) if len(R)>f else L
    d=y-x-.12
    N=W[:a]+[dict(w,start=round(w['start']-d,3),end=round(w['end']-d,3)) for w in W[b+1:]]
    N[a-1]['end']=min(N[a-1]['end'],x)
    subprocess.run([FF,'-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','-',f'voice/{n}u.wav'],input=o.tobytes(),check=True)
    json.dump({"words":N},open(f'voice/{n}u.json','w'),ensure_ascii=False);print(x,y,' '.join(w['text'] for w in N))
def idx(n,first,nth=0):
    W=json.load(open(f'voice/{n}t.json'))['words'];return [i for i,w in enumerate(W) if w['text']==first][nth]
a=idx('03','لوٹا،')+1;b=idx('03','بتایا۔');cut('03',a,b)
a=idx('05','لیا۔')+1;cut('05',a,idx('05','پوچھا۔'))
v=json.load(open('voice.json'));v['tempo']=1.15
for p in v['parts']:
    if p['file'][6:8] in('03','05'):p['file']=p['file'].replace('t.wav','u.wav');p['words']=p['words'].replace('t.json','u.json')
json.dump(v,open('voice.json','w'))

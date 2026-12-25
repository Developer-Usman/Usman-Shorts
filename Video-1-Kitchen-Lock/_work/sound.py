import json,glob,subprocess,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe();v=glob.glob('She*.mp4')[0]
def pcm(f):return np.frombuffer(subprocess.run([FF,'-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'f4')
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
p=json.load(open('project.json'));print(json.dumps(p['music']))
S=[(c['n'],c['start']) for c in p[[k for k in p if isinstance(p[k],list) and p[k] and 'n' in p[k][0]][0]]]
print(p.keys())
for s in p['sfx']:print(s)
for f in glob.glob('sfx/*'):
    a=pcm(f);e=np.abs(a);on=np.argmax(e>.1*e.max())/16000;print(f,'len',round(len(a)/16000,2),'attack',round(on,3),'peakat',round(np.argmax(e)/16000,2),'rms',round(db(a),1))
m=pcm(v);vo=pcm('voiceover.mp3');mu=pcm('music.mp3')
print('dur',len(m)/16000,len(vo)/16000,len(mu)/16000)
W=json.load(open('words.json'))['words'];t0=0
print('gaps >0.15:',[(round(a['end'],2),round(b['start']-a['end'],2)) for a,b in zip(W,W[1:]) if b['start']-a['end']>.15])
print('music level by 3s',[round(db(mu[i*48000:(i+1)*48000]),1) for i in range(len(mu)//48000)])
print('final by 1s',[round(db(m[i*16000:(i+1)*16000]),1) for i in range(len(m)//16000+1)])
# mix minus voice estimate: energy in gaps vs voice
n=len(vo);x=m[:n];k=min(len(x),n);g=np.dot(x[:k],vo[:k])/np.dot(vo[:k],vo[:k]);r=x[:k]-g*vo[:k]
print('voice gain',g,'voice/bed ratio per shot dB')
for (i,a),b in zip(S,[s[1] for s in S[1:]]+[46.1]):
    q=slice(int(a*16000),int(b*16000));print(i,round(db(g*vo[q])-db(r[q]),1),end=' | ')
print()
o=subprocess.run([FF,'-hide_banner','-i',v,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;print(o[-600:])
o=subprocess.run([FF,'-hide_banner','-i',v],capture_output=True,text=True).stderr;print(o[-900:])
wf={}
c=json.load(open('voice.json'));i=0
for q in c['parts']:
    L=json.load(open(q['words']))['words'];w=W[i:i+len(L)];i+=len(L);print(q['file'],len(L),'words',round(len(L)/(w[-1]['end']-w[0]['start'])*60),'wpm')

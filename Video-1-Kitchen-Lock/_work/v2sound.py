import json,subprocess,numpy as np,imageio_ffmpeg
def G(x,s):
    k=np.exp(-.5*(np.arange(-4*s,4*s+1)/s)**2);k/=k.sum();return np.convolve(np.pad(x,4*s,mode="edge"),k,"valid")
FF=imageio_ffmpeg.get_ffmpeg_exe();SR=44100
p='remotion/src/Shots.tsx';s=open(p).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r('prop={<g transform="rotate(-28) scale(.82)"><Hammer /></g>}','prop={<g transform={`rotate(${-28 - (1 - u) * 85}) scale(.82)`}><Hammer /></g>}')
r('from={[10, 70, 1.02]} to={[40, 90, 1.12]}','from={[60, 70, 1.02]} to={[115, 90, 1.12]}')
r('to={[10, -40, 1.18]} night={[900, 900, 1400]}','to={[10, -40, 1.18]} night={[330, 900, 1500]}')
i=s.index('export const Morning');b=s[i:]
for a,c in [('near={[196 + h * 12, -510 - h * 40]} far={[226, -590]}','near={[176 + h * 10, -440 - h * 34]} nearTurn={-20}'),('scale(.44)','scale(.6)'),('translate(400 ','translate(408 '),('translate(575 1735)','translate(520 1745)'),('translate(985 1740)','translate(905 1750)'),('translate(785 1725)','translate(715 1735)')]:
    assert b.count(a)==1,a; b=b.replace(a,c)
s=s[:i]+b;open(p,'w').write(s)
def rd(f,ch,af='anull'):return np.frombuffer(subprocess.run([FF,'-v','error','-i',f,'-af',af,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
# lift the two whispered sentences at the start of part 5
a=rd('_work/v1/05u.wav',1)[:,0];W=json.load(open('voice/05u.json'))['words'];e=[w['end'] for w in W if w['text']=='دی۔'][0]
t=np.arange(len(a))/SR;a*=10**(np.interp(t,[e,e+.15],[5,0])/20);a=np.tanh(a*.9)/.9
subprocess.run([FF,'-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','-','voice/05v.wav'],input=a.astype(np.float32).tobytes(),check=True)
v=json.load(open('voice.json'));v['parts'][4]['file']='voice/05v.wav';json.dump(v,open('voice.json','w'),indent=1)
# music: turns moved to the new timing, level evened out
m=rd('_work/v1/music.mp3',2,'atrim=start=1.5,asetpts=PTS-STARTPTS,atempo=0.9')
K=SR//10;L=len(m)//K;q=10*np.log10((m[:L*K].reshape(L,K,2)**2).mean((1,2))+1e-9);q=G(q,12)
g=np.clip(-20-q,-10,22)*.85;m*=(10**(np.interp(np.arange(len(m))/K,np.arange(L)+.5,g)/20))[:,None];m*=min(1,.9/np.abs(m).max())
subprocess.run([FF,'-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-b:a','192k','music.mp3'],input=m.astype(np.float32).tobytes(),check=True)
P=json.load(open('project.json'));P['duration']=52.0
P['music'].update(fade_out=[50.4,51.9])
P['sfx']=[
 dict(name='night',at='s1',until='s6',level=-32,fade_in=.3,fade_out=.5),dict(name='night',at='s8',until='s15',level=-33,fade_in=.4,fade_out=.5),
 dict(name='boom',at=['s1','s4','s5+0.7','s10','s13+0.6','s15','s18+1.3','s20+0.3','s22+0.5','s24+1.0','s25+0.4'],level=-19),
 dict(name='boom',at=['s6+0.3','s8+0.5','s16+0.9','s17+0.4','s26+0.2'],level=-24),
 dict(name='lock',at='s2+0.40',level=-15),dict(name='key',at='s2+0.85',level=-20),
 dict(name='knock',at='s3-0.1',level=-17),dict(name='key',at=['s5+0.6','s12+0.52'],level=-22),
 dict(name='whoosh',at=['s6-0.1','s7-0.1','s8+0.1','s17-0.08','s26-0.2'],level=-27),dict(name='whoosh',at=['s21-0.2','s23-0.2','s22+0.1'],level=-29),
 dict(name='smash',at='s9+0.36',skip=.255,level=-12),dict(name='boom',at='s9+0.34',level=-16),
 dict(name='garden',at='s6',until='s8',level=-31,fade_in=.3,fade_out=.4),dict(name='garden',at='s21',until='s22',level=-31,fade_in=.3,fade_out=.3),dict(name='garden',at='s26',until='end',level=-30,fade_in=.5,fade_out=.6),
 dict(name='fire',at='s14',until='s18',level=-23,fade_in=.5,fade_out=.4),dict(name='fire',at='s18',until='s21',level=-32,fade_in=.2,fade_out=.3),dict(name='fire',at='s22',until='s23',level=-22,fade_in=.1,fade_out=.3),dict(name='fire',at='s23',until='s26',level=-32,fade_in=.2,fade_out=.5),
 dict(name='lock',at='s26+1.3',level=-19)]
json.dump(P,open('project.json','w'),indent=1)

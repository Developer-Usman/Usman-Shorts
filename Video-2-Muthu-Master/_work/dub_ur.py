"""Urdu audio for YouTube Languages, on this video's timing, under its music and effects. Phrases: start, latest end, voice part, place in the part, Roman Urdu."""
import os,re,subprocess,sys,numpy as np
SK=os.path.abspath('../.claude/skills/story-shorts-maker/scripts');sys.path.insert(0,SK);W='dubs/ur/_work/'
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();argv,sys.argv=sys.argv,['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns);sys.argv=argv
SR,DUR,FF,load=ns['SR'],ns['DUR'],ns['FF'],ns['load'];E=99
L=[(.05,2.55,0,0,3.22,'Yahan sab is aadmi ko Master kehte hain.'),(2.63,5.5,0,3.22,7.14,'Magar shayad hi koi jaanta hai, yeh ek maa hai.'),(5.68,7.62,1,0,E,'"Master! Ek chai aur!"'),
(7.9,11.0,0,7.14,11.08,'Chhattees saal pehle, woh bees saal ki dulhan hai.'),(11.12,14.75,0,11.08,14.94,'Shaadi ke pandrah din baad, shohar ka dil ruk jaata hai.'),(14.9,16.92,0,14.94,E,'Aur us ke pait mein bacha hai.'),
(17.05,19.25,2,0,E,'"Main dobara shaadi nahi karungi."'),(19.36,20.6,3,0,1.66,'Woh kaam par nikalti hai.'),(20.68,21.58,3,1.66,2.82,'Kabhi eintein.'),(21.62,22.42,3,2.82,3.92,'Kabhi hotel.'),(22.46,23.35,3,3.92,5.24,'Kabhi chai khana.'),
(23.42,25.8,3,5.24,8.08,'Aur har jagah mard use tang karte hain.'),(25.85,28.35,3,8.08,11.0,'Ghar baith jaye, to bachi ko kaun khilaye?'),(28.5,30.6,3,11.0,13.88,'Woh samundar kinare ek mandir jaati hai.'),
(30.65,31.98,3,13.88,15.8,'Apne baal kaat deti hai.'),(32.02,33.78,3,15.8,18.0,'Qameez aur lungi pehanti hai,'),(33.82,35.18,3,18.0,19.92,'aur naya naam rakhti hai.'),(35.22,36.05,3,19.92,E,'Muthu.'),
(36.14,38.45,4,0,2.74,'Ab woh bus mein mardon ki taraf baithti hai.'),(38.47,39.62,4,2.74,4.26,'Deewarein rangti hai.'),(39.65,40.68,4,4.26,5.62,'Chai banati hai.'),(40.7,42.2,4,5.62,7.62,'Parathe ka aata goondhti hai,'),(42.24,44.82,4,7.62,11.34,'yahan tak ke sab use Muthu Master kehne lagte hain.'),
(44.86,45.8,4,11.34,12.44,'Das saal.'),(45.9,46.62,4,12.44,13.38,'Bees.'),(46.66,47.32,4,13.38,14.52,'Tees.'),(47.36,49.58,4,14.52,17.5,'Ek ghalti, aur sab ko pata chal jaata.'),
(49.6,52.12,4,17.5,20.84,'Ek ek sikka woh apni beti ke liye bachati hai,'),(52.15,54.42,4,20.84,24.09,'aur wohi beti yeh raaz chhupa kar rakhti hai.'),(54.45,56.16,4,24.09,26.22,'Phir beti ki shaadi ho jaati hai.'),(56.18,57.28,4,26.22,27.48,'Farz poora hua.'),
(57.32,58.88,4,27.48,29.62,'Ab woh phir aurat ban sakti hai.'),(58.91,60.2,4,29.62,E,'Magar woh kehti hai, nahi.'),(60.45,63.1,5,0,3.16,'"Is naam ne meri beti ko mehfooz rakha.'),(63.18,65.65,5,3.16,E,'Main marte dam tak Muthu rahungi."'),
(65.8,69.25,6,0,3.8,'Sattawan saal ki umar mein, jism thak chuka hai.'),(69.33,72.05,6,3.8,6.1,'Use bewaon wali pension chahiye.'),(72.12,75.2,6,6.1,8.92,'Magar shohar ki maut ka koi kaghaz nahi.'),(75.32,78.75,6,8.92,11.78,'Aur us ka har card ek hi baat kehta hai.'),
(78.85,79.78,6,11.78,13.16,'Muthu.'),(79.85,80.9,6,13.16,14.36,'Ek mard.'),(81.06,84.1,6,14.36,E,'Us ka bhes kuch zyada hi kamyab raha.')]
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
au=[]
for i in range(7):
    x=load(W+f'{i}.mp3').mean(1);au.append(x*.1/np.sqrt((x[np.abs(x)>.01]**2).mean()))
def cut(x,t):
    if t<=0:return 0,-99
    if t>=len(x)/SR-.1:return len(x)/SR,-99
    c=np.arange(t-.16,t+.16,.004);k=int(.01*SR);v=[rms(x[max(0,int(i*SR)-k):int(i*SR)+k]) for i in c];return c[int(np.argmin(v))],min(v)
out=np.zeros((int(DUR*SR),2),'f4');cues=[]
for n,(t0,t1,q,a,b,txt) in enumerate(L):
    x=au[q];s,_=cut(x,a);e,lv=cut(x,b);y=x[int(s*SR):int(e*SR)];k=SR//100;r=np.sqrt((y[:len(y)//k*k].reshape(-1,k)**2).mean(1));on=np.flatnonzero(r>10**(-46/20));y=y[max(0,on[0]*k-int(.02*SR)):(on[-1]+1)*k+int(.05*SR)]
    y=y*10**(min(5,max(0,-24-rms(y)))/20)                      # lift the softest lines
    sp=max(1.0,min(1.25 if n in(27,28) else 1.2,len(y)/SR/(t1-t0)))
    y=np.frombuffer(subprocess.run([FF,'-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sp:.4f}','-f','f32le','-'],input=y.astype('f4').tobytes(),capture_output=True,check=True).stdout,'f4').copy()
    h=int(.008*SR);y[:h]*=np.linspace(0,1,h);y[-h:]*=np.linspace(1,0,h);i=int(t0*SR);y=y[:len(out)-i];out[i:i+len(y)]+=y[:,None];end=t0+len(y)/SR;cues.append([t0,end,txt]);nxt=L[n+1][0] if n+1<len(L) else DUR
    print(f"{t0:6.2f}-{end:6.2f} speed {sp:.2f} level {rms(y):.0f} cut {lv:.0f} {'CHECK overlap %.2f'%(end-nxt) if end>nxt else ''} {txt}")
print('peak',np.abs(out).max());out=np.clip(out,-.97,.97)
ns['load']=lambda p:out if p=='voiceover.mp3' else load(p);ns['mix_audio']()
B='dubs/ur/The Man Who Was Her Mother - Urdu'
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','_mix.f32','-af','loudnorm=I=-14:TP=-1.8:LRA=9,apad','-ar','48000','-b:a','256k','-t',str(DUR),B+' Audio.mp3'],check=True);os.remove('_mix.f32');np.save(W+'voice.npy',out[:,0])
T=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
G=[]
for n,c in enumerate(cues):
    if n in(9,10,24,25,40):G[-1][1]=c[1];G[-1][2]+=' '+c[2]      # very short ones together
    else:G.append(c[:])
for a,b in zip(G,G[1:]):a[1]=min(a[1]+.25,b[0]-.01)
G[-1][1]=min(DUR,G[-1][1]+.4)
open(B+' Subtitles.srt','w',encoding='utf-8').write('\n'.join(f'{i}\n{T(a)} --> {T(b)}\n{s}\n' for i,(a,b,s) in enumerate(G,1)))

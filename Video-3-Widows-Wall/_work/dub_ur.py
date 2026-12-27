"""Urdu audio for YouTube Languages, on this video's timing, under its music and effects. Phrases: start, latest end, voice part, place in the part, Roman Urdu."""
import os,re,subprocess,sys,numpy as np
SK=os.path.expanduser('~/.claude/skills/story-shorts-maker/scripts');sys.path.insert(0,SK);W='dubs/ur/_work/'
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();argv,sys.argv=sys.argv,['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns);sys.argv=argv
SR,DUR,FF,load=ns['SR'],ns['DUR'],ns['FF'],ns['load'];E=99
L=[(.38,3.62,0,0,4.04,'Har raat yeh aadmi ek bewa ke sehan mein koodta hai.'),(3.68,6.56,0,4.04,7.3,'Har subah mitti bhare haath liye nikal jaata hai.'),(6.64,8.52,0,7.3,9.78,'Poora mohalla sargoshiyan karta hai.'),(8.58,10.1,0,9.78,11.48,'Bewa kuch nahi kehti.'),(10.16,12.84,0,11.48,14.6,'Bas dehleez par ek diya jalta chhor deti hai.'),
(12.88,16.36,0,14.6,18.26,'Phir ek raat padosi andhere mein lathiyan liye baith jaate hain.'),(16.42,17.62,0,18.26,19.8,'Woh deewar se utarta hai.'),(17.66,18.7,0,19.8,21.38,'Sab use pakar lete hain.'),(18.74,20.98,0,21.38,24.5,'Aur us ki chadar se koi bhaari cheez girti hai.'),
(21.02,22.95,2,0,1.84,'"Kya churaya hai us ke ghar se?"'),(23.02,24.62,0,24.5,26.84,'Magar yeh sona nahi.'),(24.68,26.05,0,26.84,28.44,'Yeh ek eent hai.'),(26.12,29.62,0,28.44,32.02,'Ghar ke peeche, giri hui deewar phir se khari hai.'),(29.68,31.22,0,32.02,33.96,'Har raat ek qataar.'),(31.28,32.55,0,33.96,E,'Chalees raatein.'),
(32.62,35.18,2,1.84,E,'"To phir chor ki tarah kyun chhupte ho?"'),(35.25,37.1,3,0,2.0,'"Kyunke main chor hoon.'),(37.17,39.42,3,2.0,4.68,'Yeh eintein main ne us ke shohar ko bechi theen.'),(39.48,41.18,3,4.68,6.6,'Mujhe pata tha yeh kachchi hain."'),
(41.23,45.3,1,0,4.36,'Teen sardiyan pehle, woh deewar baarish mein gir gayi thi.'),(45.38,47.45,1,4.36,6.3,'Us ka shohar neeche tha.'),(47.54,49.55,1,6.3,8.64,'Sab ne toofan ko qasoor diya.'),(49.62,51.32,1,8.64,10.56,'Sirf yeh aadmi jaanta tha.'),(51.4,52.7,1,10.56,12.18,'Lathiyan uthti hain.'),(52.76,56.1,1,12.18,14.88,'Magar bewa diya liye beech mein aa jaati hai.'),
(56.22,58.55,4,0,2.4,'"Mujhe teesri raat se pata hai."'),(58.66,61.0,3,6.6,E,'"To aap ne mujhe roka kyun nahi?"'),(61.12,63.5,4,2.4,4.7,'"Intezar tha ke tum khud kaho."'),(63.6,67.36,1,14.88,19.32,'Woh eent uthati hai, aur wapas us ke haathon mein rakh deti hai.'),(67.42,68.76,4,4.7,6.12,'"Ab ise poora karo.'),(68.8,70.34,4,6.12,E,'Din ki roshni mein."'),
(70.42,73.9,1,19.32,22.44,'Agli subah woh sab ke saamne deewar banata hai.'),(73.95,77.6,1,22.44,26.22,'Aur jo lathiyan laaye the, wohi ab eintein utha rahe hain.'),(77.67,80.9,1,26.22,29.46,'Andhere mein pachtana sirf aadha raasta hai.'),(80.95,83.95,1,29.46,E,'Baaqi aadha, sach hai.')]
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
au=[]
for i in range(5):
    x=load(W+f'{i}.mp3').mean(1);au.append(x*.1/np.sqrt((x[np.abs(x)>.01]**2).mean()))
def cut(x,t):
    if t<=0:return 0,-99
    if t>=len(x)/SR-.1:return len(x)/SR,-99
    c=np.arange(t-.16,t+.16,.004);k=int(.01*SR);v=[rms(x[max(0,int(i*SR)-k):int(i*SR)+k]) for i in c];return c[int(np.argmin(v))],min(v)
out=np.zeros((int(DUR*SR),2),'f4');cues=[]
for n,(t0,t1,q,a,b,txt) in enumerate(L):
    x=au[q];s,_=cut(x,a);e,lv=cut(x,b);y=x[int(s*SR):int(e*SR)];k=SR//100;r=np.sqrt((y[:len(y)//k*k].reshape(-1,k)**2).mean(1));on=np.flatnonzero(r>10**(-46/20));y=y[max(0,on[0]*k-int(.02*SR)):(on[-1]+1)*k+int(.05*SR)]
    y=y*10**(min(5,max(0,-24-rms(y)))/20)                      # lift the softest lines
    sp=max(1.0,min(1.25,len(y)/SR/(t1-t0)))
    y=np.frombuffer(subprocess.run([FF,'-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sp:.4f}','-f','f32le','-'],input=y.astype('f4').tobytes(),capture_output=True,check=True).stdout,'f4').copy()
    h=int(.008*SR);y[:h]*=np.linspace(0,1,h);y[-h:]*=np.linspace(1,0,h);i=int(t0*SR);y=y[:len(out)-i];out[i:i+len(y)]+=y[:,None];end=t0+len(y)/SR;cues.append([t0,end,txt]);nxt=L[n+1][0] if n+1<len(L) else DUR
    print(f"{t0:6.2f}-{end:6.2f} speed {sp:.2f} level {rms(y):.0f} cut {lv:.0f} {'CHECK overlap %.2f'%(end-nxt) if end>nxt else ''} {txt}")
print('peak',np.abs(out).max());out=np.clip(out,-.97,.97)
ns['load']=lambda p:out if p=='voiceover.mp3' else load(p);ns['mix_audio']()
B='dubs/ur/He Climbed Her Wall Every Night - Urdu'
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','_mix.f32','-af','loudnorm=I=-14:TP=-1.8:LRA=9,apad','-ar','48000','-b:a','256k','-t',str(DUR),B+' Audio.mp3'],check=True);os.remove('_mix.f32');np.save(W+'voice.npy',out[:,0])
T=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
G=[]
for n,c in enumerate(cues):
    if n in(7,14,30):G[-1][1]=c[1];G[-1][2]+=' '+c[2]      # very short ones together
    else:G.append(c[:])
for a,b in zip(G,G[1:]):a[1]=min(a[1]+.25,b[0]-.01)
G[-1][1]=min(DUR,G[-1][1]+.4)
open(B+' Subtitles.srt','w',encoding='utf-8').write('\n'.join(f'{i}\n{T(a)} --> {T(b)}\n{s}\n' for i,(a,b,s) in enumerate(G,1)))

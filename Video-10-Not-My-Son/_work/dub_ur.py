"""Urdu audio for YouTube Languages, on this video's timing, under its music and effects. Phrases: start, latest end, voice part, place in the part, Roman Urdu."""
import os,re,subprocess,sys,numpy as np
SK=os.path.expanduser('~/.claude/skills/story-shorts-maker/scripts');sys.path.insert(0,SK);W='dubs/ur/_work/'
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();argv,sys.argv=sys.argv,['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns);sys.argv=argv
SR,DUR,FF,load=ns['SR'],ns['DUR'],ns['FF'],ns['load'];E=99
# start, latest end, voice part, place in the part (from its pauses, _work/ur_split.py), Roman Urdu; | = next subtitle
L=[(.15,2.98,0,0,3.18,"Gaon wale kehte hain, us ka gumshuda beta laut aaya."),
(3.02,5.8,0,3.18,5.38,"Magar maa us ke sar ko ghoor rahi hai."),
(5.88,10.36,0,5.38,9.95,"1977 mein, us ka beta imtihaan dene gaya,| aur kabhi na lauta."),
(10.42,15.24,0,9.95,15.58,"Chaar saal baad, Bihar, India mein,| ek jawan bhikari kehta hai, main wohi beta hoon."),
(15.3,17.96,0,15.58,18.13,"Baap ameer hai, aur taqreeban andha."),
(18.02,21.66,1,0,E,'"Aap kehte hain yeh mera beta hai, to main ise rakh loon ga."'),
(21.72,24.56,0,18.13,21.09,"Magar maa bete ka purana nishan dhoondti hai."),
(24.62,26.32,0,21.09,22.42,"Nishan hai hi nahi."),
(26.38,28.86,2,0,E,'"Yeh jhoota mera beta nahi hai!"'),
(28.92,33.6,0,22.42,27.83,"Woh adalat jaati hai.| Magar woh wahin rehta hai, shaadi karta hai, aur zameen bech deta hai."),
(33.66,35.18,0,27.83,29.5,"Maa baap guzar jaate hain."),
(35.24,39.0,0,29.5,33.36,"Ek beti larti rehti hai.| Woh DNA test se inkaar karta hai."),
(39.06,41.04,0,33.36,35.69,"Police kehti hai, yeh koi aur aadmi hai."),
(41.1,44.2,0,35.69,39.07,"Us ke wakeel kaghaz laate hain: woh aadmi to mar chuka hai."),
(44.26,46.12,0,39.07,40.76,"Kaghaz jaali nikalta hai."),
(46.18,48.66,0,40.76,44.0,"2022 mein, woh mujrim saabit hota hai."),
(48.72,53.34,0,44.0,49.66,"Iktalees saal lage, woh saabit karne mein,| jo maa ne pehli nazar mein dekh liya tha."),
(53.42,54.88,0,49.66,51.01,"Aur asli beta?"),
(54.94,57.5,0,51.01,E,"Woh aaj tak kisi ko nahi mila.")]
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
au=[]
for i in range(3):
    x=load(W+f'{i}.mp3').mean(1);au.append(x*.1/np.sqrt((x[np.abs(x)>.01]**2).mean()))
def cut(x,t):
    if t<=0:return 0,-99
    if t>=len(x)/SR-.1:return len(x)/SR,-99
    c=np.arange(t-.16,t+.16,.004);k=int(.01*SR);v=[rms(x[max(0,int(i*SR)-k):int(i*SR)+k]) for i in c];return c[int(np.argmin(v))],min(v)
out=np.zeros((int(DUR*SR),2),'f4');cues=[]
for n,(t0,t1,q,a,b,txt) in enumerate(L):
    x=au[q];s,_=cut(x,a);e,lv=cut(x,b);y=x[int(s*SR):int(e*SR)];k=SR//100;r=np.sqrt((y[:len(y)//k*k].reshape(-1,k)**2).mean(1));on=np.flatnonzero(r>10**(-46/20));y=y[max(0,on[0]*k-int(.02*SR)):(on[-1]+1)*k+int(.05*SR)]
    y=y*10**(min(8,max(0,-22-rms(y)))/20)                      # lift the softest lines
    if len(y)/SR/(t1-t0)>1.08:                                   # too long: shorten the pauses inside the line before speeding up
        r=np.sqrt((y[:len(y)//k*k].reshape(-1,k)**2).mean(1));q=r<10**(-42/20);keep=[];run=0
        for w in range(len(q)):
            run=run+1 if q[w] else 0
            if run<=11:keep.append(w)
        y=np.concatenate([y[w*k:(w+1)*k] for w in keep])
    sp=max(1.0,min(1.38,len(y)/SR/(t1-t0)))
    y=np.frombuffer(subprocess.run([FF,'-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sp:.4f}','-f','f32le','-'],input=y.astype('f4').tobytes(),capture_output=True,check=True).stdout,'f4').copy()
    h=int(.008*SR);y[:h]*=np.linspace(0,1,h);y[-h:]*=np.linspace(1,0,h);i=int(t0*SR);y=y[:len(out)-i];out[i:i+len(y)]+=y[:,None];end=t0+len(y)/SR;cues.append([t0,end,txt]);nxt=L[n+1][0] if n+1<len(L) else DUR
    print(f"{t0:6.2f}-{end:6.2f} speed {sp:.2f} level {rms(y):.0f} cut {lv:.0f} {'CHECK overlap %.2f'%(end-nxt) if end>nxt else ''} {txt}")
print('peak',np.abs(out).max());out=np.clip(out,-.97,.97)
ns['load']=lambda p:out if p=='voiceover.mp3' else load(p);ns['mix_audio']()
B="dubs/ur/Her Son Came Home. She Said It Wasn't Him - Urdu"
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','_mix.f32','-af','loudnorm=I=-14:TP=-1.8:LRA=9,apad','-ar','48000','-b:a','256k','-t',str(DUR),B+' Audio.mp3'],check=True);os.remove('_mix.f32');np.save(W+'voice.npy',out[:,0])
T=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
G=[]
for a,b,s in cues:
    q=s.split('|');n=[len(x) for x in q];t=a
    for x,k in zip(q,n):u=t+(b-a)*k/sum(n);G.append([t,u,x.strip()]);t=u
for a,b in zip(G,G[1:]):a[1]=min(a[1]+.25,b[0]-.01)
G[-1][1]=min(DUR,G[-1][1]+.4)
open(B+' Subtitles.srt','w',encoding='utf-8').write('\n'.join(f'{i}\n{T(a)} --> {T(b)}\n{s}\n' for i,(a,b,s) in enumerate(G,1)))

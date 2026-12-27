"""Urdu audio for YouTube Languages, on this video's timing, under its music and effects. Phrases: start, latest end, voice part, place in the part, Roman Urdu."""
import os,re,subprocess,sys,numpy as np
SK=os.path.expanduser('~/.claude/skills/story-shorts-maker/scripts');sys.path.insert(0,SK);W='dubs/ur/_work/'
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();argv,sys.argv=sys.argv,['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns);sys.argv=argv
SR,DUR,FF,load=ns['SR'],ns['DUR'],ns['FF'],ns['load'];E=99
L=[(.38,4.86,0,0,5.86,'Har raat do baje, yeh boorha aadmi apni bahu ka darwaza khatkhatata hai.'),
(4.92,6.1,0,5.86,7.8,'Woh kabhi andar nahi aata.'),
(6.16,8.5,0,7.8,10.02,'Bas ek hi sawal poochta hai.'),
(8.55,10.1,2,0,1.7,'"Jaag rahi ho?"'),
(10.19,12.2,0,10.02,12.3,'Woh sargoshi karti hai, ji.'),
(12.27,14.45,0,12.3,14.5,'Aur qadam wapas chale jaate hain.'),
(14.53,16.4,3,0,2.28,'"Yeh to mere bachpan se hai.'),
(16.46,17.85,3,2.28,E,'Wajah koi nahi jaanta."'),
(17.91,19.86,0,14.5,16.82,'Parosi kehte hain, woh paagal hai.'),
(19.91,21.7,0,16.82,19.28,'To woh darwaze par kundi laga leti hai.'),
(21.75,24.33,0,19.28,22.19,'Magar har raat, dastak phir aati hai.'),
(24.39,26.73,0,22.19,24.86,'Phir shohar kaam ke liye shehar chala jaata hai.'),
(26.79,31.46,0,24.86,30.22,'Ab woh akeli hai, chhota beta saath, aur darwaze ke bahar ek boorha aadmi.'),
(31.52,33.65,0,30.22,32.86,'Yeh saal ki sab se sard raat hai.'),
(33.71,35.06,0,32.86,34.44,'Bachcha kaanp raha hai.'),
(35.12,39.86,0,34.44,41.0,'To woh koylon ki angeethi andar laati hai, khirki band karti hai, aur darwaze ke neeche kapra thoons deti hai.'),
(39.92,41.46,0,41.0,42.7,'Kamra garam ho jaata hai.'),
(41.52,43.23,0,42.7,45.0,'Us ka sar bhaari hone lagta hai.'),
(43.29,45.85,0,45.0,E,'Aur do baje, woh dastak deta hai.'),
(45.91,47.62,2,1.7,2.95,'"Jaag rahi ho?"'),
(47.68,48.74,1,0,1.6,'Woh sun rahi hai.'),
(48.8,50.18,1,1.6,2.94,'Munh kholti hai.'),
(50.24,51.7,1,2.94,4.98,'Magar awaz nahi nikalti.'),
(51.76,53.54,1,4.98,7.24,'Woh aur zor se khatkhatata hai.'),
(53.6,55.3,1,7.24,9.08,'Us ke baazu nahi hilte.'),
(55.36,56.82,1,9.08,11.0,'Phir kundi toot jaati hai.'),
(56.88,58.5,1,11.0,12.74,'Yakh hawa andar aati hai.'),
(58.56,61.46,1,12.74,15.64,'Woh dono ko ghaseet kar barf mein le aata hai.'),
(61.52,62.58,1,15.64,17.06,'Bachcha khaansta hai.'),
(62.64,63.7,1,17.06,18.28,'Phir rota hai.'),
(63.76,66.5,1,18.28,21.2,'Aur boorha ghutnon ke bal gir jaata hai.'),
(66.59,71.41,2,2.95,9.4,'"Tees sardiyan pehle, main ne apni beti ke liye angeethi jalayi thi, ke use thand na lage.'),
(71.47,72.67,2,9.4,10.26,'Subah...'),
(72.73,74.26,2,10.26,E,'Main ne dastak di."'),
(74.32,76.3,1,21.2,24.02,'Woh baat poori nahi kar paata.'),
(76.36,80.1,1,24.02,28.36,'Agli raat, do baje, woh phir us ke darwaze par aata hai.'),
(80.16,82.9,1,28.36,32.17,'Magar dastak se pehle hi, andar se awaz aati hai.'),
(82.97,85.1,4,0,E,'"Jaag rahi hoon, Baba."'),
(85.18,88.73,1,32.17,36.34,'Tees saal sab samajhte rahe, woh andar aana chahta hai.'),
(88.79,92.0,1,36.34,E,'Woh to bas chahta tha, ke koi jawab de.')]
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
    sp=max(1.0,min(1.3,len(y)/SR/(t1-t0)))
    y=np.frombuffer(subprocess.run([FF,'-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sp:.4f}','-f','f32le','-'],input=y.astype('f4').tobytes(),capture_output=True,check=True).stdout,'f4').copy()
    h=int(.008*SR);y[:h]*=np.linspace(0,1,h);y[-h:]*=np.linspace(1,0,h);i=int(t0*SR);y=y[:len(out)-i];out[i:i+len(y)]+=y[:,None];end=t0+len(y)/SR;cues.append([t0,end,txt]);nxt=L[n+1][0] if n+1<len(L) else DUR
    print(f"{t0:6.2f}-{end:6.2f} speed {sp:.2f} level {rms(y):.0f} cut {lv:.0f} {'CHECK overlap %.2f'%(end-nxt) if end>nxt else ''} {txt}")
print('peak',np.abs(out).max());out=np.clip(out,-.97,.97)
ns['load']=lambda p:out if p=='voiceover.mp3' else load(p);ns['mix_audio']()
B='dubs/ur/He Knocks On Her Door At 2 AM - Urdu'
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','_mix.f32','-af','loudnorm=I=-14:TP=-1.8:LRA=9,apad','-ar','48000','-b:a','256k','-t',str(DUR),B+' Audio.mp3'],check=True);os.remove('_mix.f32');np.save(W+'voice.npy',out[:,0])
T=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
G=[]
for n,c in enumerate(cues):
    if n in(7,21,29,33):G[-1][1]=c[1];G[-1][2]+=' '+c[2]      # very short ones together
    else:G.append(c[:])
for a,b in zip(G,G[1:]):a[1]=min(a[1]+.25,b[0]-.01)
G[-1][1]=min(DUR,G[-1][1]+.4)
open(B+' Subtitles.srt','w',encoding='utf-8').write('\n'.join(f'{i}\n{T(a)} --> {T(b)}\n{s}\n' for i,(a,b,s) in enumerate(G,1)))

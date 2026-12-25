"""Urdu audio for YouTube Languages: the Urdu voices of ../Video-1-Kitchen-Lock on this video's timing, under this video's music and effects."""
import json,os,re,subprocess,sys,numpy as np
SK=os.path.abspath('../.claude/skills/story-shorts-maker/scripts');sys.path.insert(0,SK);U='../Video-1-Kitchen-Lock/'
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();argv,sys.argv=sys.argv,['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns);sys.argv=argv
SR,DUR,FF,load=ns['SR'],ns['DUR'],ns['FF'],ns['load']
# start in the video, latest end, part, first word, last word (inclusive), quote style
L=[(.06,4.55,0,0,13),(4.63,6.05,0,14,16),(6.14,7.4,1,0,0),(7.62,9.38,1,1,4),(9.46,12.33,2,0,8),(12.45,13.9,2,9,11),(13.99,15.72,2,12,16),
(15.81,18.4,2,17,23),(18.42,19.5,2,24,27),(19.55,20.7,2,28,31),(21.0,23.25,3,0,7),(23.37,24.85,4,0,4),(24.92,26.85,4,5,12),(26.95,28.62,4,13,19),(28.71,30.14,4,20,24),
(30.21,31.95,4,25,31),(32.0,34.06,4,32,40),(34.12,35.76,4,41,47),(35.95,37.2,5,0,0),(37.39,38.5,5,1,3),(38.71,41.0,6,0,6),(41.1,42.7,6,7,10),(42.88,45.6,7,0,6),
(45.83,47.6,7,7,10),(47.85,49.5,7,11,13),(49.69,51.98,7,14,20),(52.08,53.62,7,21,24),(53.69,55.0,7,25,27),(55.15,57.42,8,0,6),(57.49,59.9,8,7,15)]
parts=json.load(open(U+'voice.json'))['parts'];au=[];wd=[]
for p in parts:
    x=load(U+p['file']).mean(1);s=np.sqrt((x[np.abs(x)>.01]**2).mean());au.append(x*10**((-20+p.get('gain',0))/20)/s);wd.append(json.load(open(U+p['words']))['words'])
wd[4][24]['end']=6.90;wd[4][25]['start']=6.96  # real pause, heard in the levels
assert [i for q in range(9) for r in L if r[2]==q for i in range(r[3],r[4]+1)]==[i for q in range(9) for i in range(len(wd[q]))]
def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
def cut(x,t,lo,hi):                                  # quietest 20 ms between two words
    c=np.arange(max(0,t-lo),t+hi,.004);k=int(.01*SR);v=[rms(x[max(0,int(i*SR)-k):int(i*SR)+k]) for i in c];return c[int(np.argmin(v))],min(v)
out=np.zeros((int(DUR*SR),2),'f4');cues=[]
for n,(t0,t1,q,a,b) in enumerate(L):
    x,w=au[q],wd[q];s=0 if a==0 else cut(x,(w[a-1]['end']+w[a]['start'])/2,.09,.09)[0];e=(len(x)/SR,-99) if b==len(w)-1 else cut(x,(w[b]['end']+w[b+1]['start'])/2,.09,.09)
    y=x[int(s*SR):int(e[0]*SR)];k=SR//100;r=np.sqrt((y[:len(y)//k*k].reshape(-1,k)**2).mean(1));on=np.flatnonzero(r>10**(-46/20));y=y[max(0,on[0]*k-int(.02*SR)):(on[-1]+1)*k+int(.05*SR)]
    sp=max(.95 if q==3 else 1.0,min(1.18,len(y)/SR/(t1-t0)))
    y=np.frombuffer(subprocess.run([FF,'-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={sp:.4f}','-f','f32le','-'],input=y.astype('f4').tobytes(),capture_output=True,check=True).stdout,'f4').copy()
    h=int(.008*SR);y[:h]*=np.linspace(0,1,h);y[-h:]*=np.linspace(1,0,h)
    i=int(t0*SR);out[i:i+len(y)]+=y[:,None];end=t0+len(y)/SR;txt=' '.join(z['text'] for z in w[a:b+1]);cues.append([t0,end,txt])
    nxt=L[n+1][0] if n+1<len(L) else DUR
    print(f"{t0:6.2f}-{end:6.2f} speed {sp:.2f} level {rms(y):.0f} cut {e[1]:.0f} {'CHECK overlap' if end>nxt else ''} {txt}")
print('peak',np.abs(out).max());out=np.clip(out,-.97,.97)
ns['load']=lambda p:out if p=='voiceover.mp3' else load(p)
ns['mix_audio']()
N='She Locked The Kitchen Every Night English';d='dubs/ur';os.makedirs(d+'/_work',exist_ok=True);B=f'{d}/{N} - Urdu'
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','_mix.f32','-af','loudnorm=I=-14:TP=-1.8:LRA=9,apad','-ar','48000','-b:a','256k','-t',str(DUR),B+' Audio.mp3'],check=True);os.remove('_mix.f32')
np.save(d+'/_work/voice.npy',out[:,0])
T=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
G=[]                                                 # reading units: split the long first line, join a call with what follows, quote speech
for n,(a,b,t) in enumerate(cues):
    if n==0:
        m=a+(2.82-.14)/1.03;G+=[[a,m,'ہر رات، وہ اپنی بوڑھی ساس کے سامنے'],[m+.01,b,'باورچی خانے کو تالا لگا دیتی۔']]
    elif n in(3,19):G[-1][1]=b;G[-1][2]+=' '+t
    else:G.append([a,b,t])
# Roman Urdu on purpose: the user does not want Urdu script
RU="""Har raat, woh apni boorhi saas ke saamne
bawarchi khane ko taala laga deti.
Amma darwaza khatkhataati.
"Beti, mujhe bhook lagi hai."
Magar bahu chaabi mutthi mein daba kar khamosh rehti.
Poora mohalla kehta,
"Yeh bahu nahi, zaalim hai."
Phir ek shaam beta pardes se lauta,
us ne hathora uthaya,
aur taala tor diya.
"Subah hote hi nikal jao mere ghar se!"
Biwi ne kuch na kaha.
Bas chaabi us ke haath par rakh di.
Aadhi raat ko us ki aankh khuli.
Bawarchi khane mein roshni thi.
Amma jalte choolhe ke paas khari thin,
aur dupatte ka pallu sholon ko chhoone wala tha.
Woh bhaaga, aur Amma ko kheench liya.
"Beta, tum kaun ho?"
Tab us ne biwi ke haath dekhe.
Dono jale hue the.
"Amma khaana kha kar bhool jaati hain.
Unhein aag se bachate,
mere haath jale.
Aap pareshan hote, is liye chup rahi.
Taala Amma par nahi,
aag par tha."
Kabhi kabhi jise aap zaalim samajhte hain,
wohi aap ke apnon ko bacha raha hota hai.""".split("\n")
assert len(RU)==len(G),(len(RU),len(G))
for g,r in zip(G,RU):g[2]=r
for a,b in zip(G,G[1:]):a[1]=min(a[1]+.25,b[0]-.01)
G[-1][1]+=.4
open(B+' Subtitles.srt','w',encoding='utf-8').write('\n'.join(f'{i}\n{T(a)} --> {T(b)}\n{s}\n' for i,(a,b,s) in enumerate(G,1)))

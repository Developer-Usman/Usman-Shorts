"""Shorten long pauses inside each voice part and move the word times with them."""
import json,subprocess,numpy as np,imageio_ffmpeg,sys
FF=imageio_ffmpeg.get_ffmpeg_exe();SR=44100;K=SR//100
KEEP=float(sys.argv[1])
START={"02":1.30,"06":1.14}
tot=0
for i in range(1,10):
    n=f"{i:02d}"
    a=np.frombuffer(subprocess.run([FF,'-v','error','-i',f'voice/{n}.mp3','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32)
    W=json.load(open(f'voice/{n}.json'))['words']
    e=20*np.log10(np.sqrt((a[:len(a)//K*K].reshape(-1,K)**2).mean(1))+1e-9)
    q=e<np.percentile(e,90)-30
    cuts=[]
    if n in START: cuts.append((0,START[n]))
    j=0
    while j<len(q):
        if q[j]:
            k=j
            while k<len(q) and q[k]:k+=1
            L=(k-j)/100
            if L>KEEP and j/100>=START.get(n,0): cuts.append((j/100+KEEP/2,k/100-KEEP/2))
            j=k
        else:j+=1
    def mp(t): return t-sum(max(0,min(t,y)-x) for x,y in cuts)
    out=[];p=0
    for x,y in cuts: out.append(a[int(p*SR):int(x*SR)]);p=y
    out.append(a[int(p*SR):])
    f=int(.006*SR)
    for z in range(len(out)):
        s=out[z].copy()
        if len(s)>2*f: s[:f]*=np.linspace(0,1,f);s[-f:]*=np.linspace(1,0,f)
        out[z]=s
    b=np.concatenate(out);subprocess.run([FF,'-v','error','-y','-f','f32le','-ac','1','-ar',str(SR),'-i','-',f'voice/{n}t.wav'],input=b.astype(np.float32).tobytes(),check=True)
    for w in W: w['start'],w['end']=round(mp(w['start']),3),round(mp(w['end']),3)
    json.dump({"words":W},open(f'voice/{n}t.json','w'),ensure_ascii=False)
    print(n,round(len(a)/SR,2),'->',round(len(b)/SR,2),'cuts',[(round(x,2),round(y-x,2)) for x,y in cuts]);tot+=len(b)/SR
print(tot)

# phrase borders of the narrator from its pauses: best match of pause positions with the expected share of syllables
import subprocess,re,json,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); f="dubs/ur/_work/0.mp3"
o=subprocess.run([FF,"-hide_banner","-i",f,"-af","silencedetect=n=-38dB:d=0.07","-f","null","-"],capture_output=True,text=True).stderr
s=[float(x) for x in re.findall(r"silence_start: ([\d.-]+)",o)]; e=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",o)]
ph=[l.split('0,"')[1].split('"')[0] for l in open("_work/dub_ur.py") if re.match(r"(R=\[)?\([\d.]+,[\d.]+,0,",l)]
syl=[len(re.findall(r"[aeiou]+",p.lower()))+0.6*p.count(",") for p in ph]
gaps=[(a,b) for a,b in zip(s,e) if a>.4 and b<53]
end=s[-1] if s and s[-1]>51 else 53.1; st=e[0] if s and s[0]<.1 else 0
rate=(end-st-sum(b-a for a,b in gaps))/sum(syl)
print("gaps",len(gaps),"phrases",len(ph),"rate %.3f"%rate)
speech=lambda a,b:(b-a)-sum(max(0,min(b,y)-max(a,x)) for x,y in gaps)
n=len(ph);G=len(gaps);INF=1e9;D=[[INF]*(G+1) for _ in range(n+1)];B={}
pos=[(st,st)]+gaps
D[0][0]=0
for i in range(1,n):
    for g in range(1,G+1):
        for h in range(i-1,g):
            if D[i-1][h]>=INF: continue
            d=speech(pos[h][1],pos[g][0]);w=syl[i-1]*rate
            c=D[i-1][h]+((d-w)/(.12+.25*w))**2-min(.6,pos[g][1]-pos[g][0])*3
            if c<D[i][g]: D[i][g]=c;B[i,g]=h
best=min(range(1,G+1),key=lambda h:D[n-1][h]+((speech(pos[h][1],end)-syl[-1]*rate)/(.12+.25*syl[-1]*rate))**2)
c=[best]
for i in range(n-1,1,-1): c.append(B[i,c[-1]])
c=c[::-1]; cuts=[(pos[g][0]+pos[g][1])/2 for g in c]
E=[0]+cuts+[99]
for i,p in enumerate(ph): a,b=E[i],min(E[i+1],end); print(f"{a:6.2f}-{b:6.2f} speech {speech(a,b):.2f} want {syl[i]*rate:.2f} pause after {0 if i==n-1 else pos[c[i]][1]-pos[c[i]][0]:.2f} {p}")
print("unused:",[f"{a:.2f}/{b-a:.2f}" for k,(a,b) in enumerate(gaps,1) if k not in c])
json.dump(E,open("dubs/ur/_work/cuts.json","w"))

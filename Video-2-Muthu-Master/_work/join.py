import json,subprocess,sys,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
def load(f,sr=16000): return np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-f","f32le","-ac","1","-ar",str(sr),"-"],capture_output=True).stdout,np.float32)
def quiet(f,a,b):
    x=load(f); best=None; t=a
    while t<b:
        s=x[int((t-.03)*16000):int((t+.03)*16000)]; d=20*np.log10(np.sqrt((s**2).mean())+1e-9)
        if best is None or d<best[1]: best=(round(t,2),d)
        t+=.01
    print(f,best); return best
S=sys.argv[1]
j=json.load(open("voice/01.json")); j["words"][0]["start"]=.05; j["words"][0]["end"]=.5; json.dump(j,open("voice/01.json","w"),ensure_ascii=False)
parts=[("01",.2,1),("02",.35,1),("03",.35,1),("04",.45,1)]
def cut(n,ranges,gaps,last,tempo):
    ts=[quiet(f"voice/{n}.mp3",*r)[0] for r in ranges]
    r=subprocess.run([sys.executable,S+"/split_voice.py",n]+[str(t) for t in ts],capture_output=True,text=True); print(r.stdout[-300:],r.stderr[-300:])
    ok=r.returncode==0
    return [(n+"abc"[i],g,tempo) for i,g in enumerate(gaps+[last])] if ok else [(n,last,tempo)]
parts+=cut("05",[(16.4,16.85),(34.3,34.95)],[.4,.4],.35,1)
parts+=[("06",.5,1)]
parts+=cut("07",[(15.2,15.95)],[.55],0,1.04)
json.dump({"tempo":1.0,"parts":[{"file":f"voice/{n}.mp3","words":f"voice/{n}.json","gap":g,"tempo":t} for n,g,t in parts]},open("voice.json","w"),indent=1)
print(subprocess.run([sys.executable,S+"/join_voice.py","voice.json"],capture_output=True,text=True))
W=json.load(open("words.json"))["words"]
import re
n=lambda s:re.sub(r"[^a-z' -]","",s.lower().replace("’","'")).split()
t=open("SCRIPT.md").read().split("## Script")[1].split("## Fact")[0]
sc=[w for r in t.splitlines() if r.startswith("|") and "---" not in r and "| Who" not in r for w in n(r.split("|")[2])]
sp=[w for x in W for w in n(x["text"])]
print("script == words:",sc==sp,len(sc),len(sp))
x=load("voiceover.mp3"); x=x[:len(x)//1600*1600]
e=20*np.log10(np.sqrt((x.reshape(-1,1600)**2).mean(1))+1e-9)
run=best=0;at=0
for i,v in enumerate(e):
    run=run+1 if v<-45 else 0
    if run>best: best,at=run,i
print("longest silence",best/10,"s ending",at/10)
r=subprocess.run([FF,"-i","voiceover.mp3","-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr.split("Summary:")[1]; print(r)
for p in json.load(open("voice.json"))["parts"]: pass

import json,subprocess,sys,re,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); S="/Users/administrator/.claude/skills/story-shorts-maker/scripts/"
def load(f): return np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,np.float32)
def quiet(f,a,b):
    x=load(f); c=[(20*np.log10(np.sqrt((x[int((t-.03)*16000):int((t+.03)*16000)]**2).mean())+1e-9),round(float(t),2)) for t in np.arange(a,b,.01)]
    m=min(c); print(f,"cut",m); return m[1]
def cut(n,*r):
    ts=[str(quiet(f"voice/{n}.mp3",*x)) for x in r]
    p=subprocess.run([sys.executable,S+"split_voice.py",n]+ts,capture_output=True,text=True); print(p.stdout[-300:],p.stderr[-300:]); p.check_returncode()
cut("01",(5.1,5.55),(9.6,9.98)); cut("03",(2.4,2.86)); cut("05",(5.9,6.3),(11.55,11.93),(14.55,14.9),(16.0,16.42),(22.85,23.34),(24.3,24.76))
parts=[("01a",.45),("01b",.4),("01c",.45),("02",.5),("03a",.4),("03b",.55),("04",.6),("05a",.3),("05b",.35),("05c",.35),("05d",.5),("05e",.6),("05f",.45),("05g",0)]
json.dump({"tempo":1.0,"parts":[{"file":f"voice/{n}.mp3","words":f"voice/{n}.json","gap":g} for n,g in parts]},open("voice.json","w"),indent=1)
p=subprocess.run([sys.executable,S+"join_voice.py","voice.json"],capture_output=True,text=True); print(p.stdout,p.stderr); p.check_returncode()
W=json.load(open("words.json"))["words"]
n=lambda s:re.sub(r"[^a-z' ]","",s.lower().replace("’","'")).split()
t=open("SCRIPT.md").read().split("## Script")[1].split("## Fact")[0]
sc=[w for r in t.splitlines() if r.startswith("|") and "---" not in r and "| Who" not in r for w in n(r.split("|")[2])]
sp=[w for x in W for w in n(x["text"])]
print("script == words:",sc==sp,len(sc),len(sp))
x=load("voiceover.mp3"); x=x[:len(x)//1600*1600]; e=20*np.log10(np.sqrt((x.reshape(-1,1600)**2).mean(1))+1e-9)
run=best=at=0
for i,v in enumerate(e):
    run=run+1 if v<-45 else 0
    if run>best: best,at=run,i
print("longest silence",best/10,"s, ends at",at/10)
r=subprocess.run([FF,"-i","voiceover.mp3","-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr.split("Summary:")[1]
print(re.findall(r"(I|LRA|Peak):\s+(-?[\d.]+)",r))

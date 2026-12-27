import json,subprocess,sys,re,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe(); S="/Users/administrator/.claude/skills/story-shorts-maker/scripts/"
def load(f): return np.frombuffer(subprocess.run([FF,"-v","error","-i",f,"-f","f32le","-ac","1","-ar","16000","-"],capture_output=True).stdout,np.float32)
def quiet(f,a,b):
    x=load(f); c=[(20*np.log10(np.sqrt((x[int((t-.03)*16000):int((t+.03)*16000)]**2).mean())+1e-9),round(float(t),2)) for t in np.arange(a,b,.01)]
    m=min(c); print(f,"cut",m); return m[1]
def cut(n,*r):
    ts=[str(quiet(f"voice/{n}.mp3",*x)) for x in r]
    p=subprocess.run([sys.executable,S+"split_voice.py",n]+ts,capture_output=True,text=True); print(p.stdout[-300:],p.stderr[-300:]); p.check_returncode()
cut("05",(13.4,13.75),(24.9,25.3)); cut("07",(13.0,13.4)); cut("08",(5.8,6.3)); cut("09",(1.5,2.15)); cut("11",(3.0,3.5))
parts=[("01",.45),("02",.55),("03",.55),("04",.45),("05a",.45),("05b",.5),("05c",.5),("06",.6),("07a",.8),("07b",.6),("08a",.5),("08b",.9),("09a",.8),("09b",.45),("10",.8),("11a",.7),("11b",0)]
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

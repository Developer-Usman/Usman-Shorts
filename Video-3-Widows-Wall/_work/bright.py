import sys,subprocess,numpy as np,imageio_ffmpeg
from PIL import Image
fs=[int(x) for x in sys.argv[1:]]
r=subprocess.run([sys.executable,sys.argv[0].replace("_work/bright.py","")+__import__("os").path.expanduser("~/.claude/skills/story-shorts-maker/scripts/code_video.py"),"sheet",*map(str,fs)],capture_output=True,text=True)
if r.returncode: sys.exit(r.stdout[-500:]+r.stderr[-500:])
im=Image.open("_work/sheet.jpg").convert("RGB"); W,H=im.size; w=W/6; h=H/-(-len(fs)//6)
new=[np.asarray(im.crop((int(i%6*w)+8,int(i//6*h)+8,int((i%6+1)*w)-8,int((i//6+1)*h)-8))).max(2).mean()/255 for i in range(len(fs))]
sel="+".join(f"eq(n\\,{f})" for f in fs)
b=subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),"-v","error","-i","He Climbed Her Wall Every Night.mp4","-vf",f"select='{sel}',scale=108:192","-fps_mode","passthrough","-f","rawvideo","-pix_fmt","rgb24","-"],capture_output=True).stdout
old=np.frombuffer(b,"u1").reshape(len(fs),-1,3).max(2).mean(1)/255
print("old",old.mean().round(3),"new",np.mean(new).round(3),"expected audit",round(.43*np.mean(new)/old.mean(),3))

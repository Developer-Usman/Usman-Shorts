"""look.py <shot[:frac,frac]> ...  -> _work/look1.jpg ... (12 pictures each), from one bundle"""
import sys,json,subprocess,glob,re,os,shutil
from PIL import Image,ImageDraw
sh={s["n"]:s for s in json.load(open("remotion/src/shots.json"))["shots"]}
want=[]
for a in sys.argv[1:]:
    r,_,fr=a.partition(":");lo,_,hi=r.partition("-");fr=[float(x) for x in fr.split(",")] if fr else [.3,.85]
    for n in range(int(lo),int(hi or lo)+1): want+=[(sh[n]["from"]+int(sh[n]["frames"]*q),n) for q in fr]
want=sorted(set(want))
R=os.path.abspath("remotion");d=os.path.abspath("_work/_look");shutil.rmtree(d,ignore_errors=True);os.makedirs(d)
b=os.path.abspath("_work/_bundle");shutil.rmtree(b,ignore_errors=True)
def run(*c):
    r=subprocess.run(["npx","remotion",*c],cwd=R,capture_output=True,text=True)
    if r.returncode: sys.exit((r.stdout+r.stderr)[-3000:])
run("bundle","--out-dir="+b)
run("render",b,"Short",d,"--sequence","--frames="+",".join(str(f) for f,_ in want),"--image-format=jpeg","--scale=0.3","--concurrency=5")
fs=sorted(glob.glob(d+"/*.jpeg"),key=lambda f:int(re.findall(r"\d+",os.path.basename(f))[-1]))
assert len(fs)==len(want),(len(fs),len(want))
for f in glob.glob("_work/look[0-9]*.jpg"): os.remove(f)
for k in range(0,len(fs),12):
    p=fs[k:k+12];im=[Image.open(f) for f in p];w,h=im[0].size;o=Image.new("RGB",(6*(w+5),-(-len(im)//6)*(h+5)))
    for i,x in enumerate(im): ImageDraw.Draw(x).text((8,8),f"{want[k+i][1]} f{want[k+i][0]}",fill="black",font_size=24);o.paste(x,(i%6*(w+5),i//6*(h+5)))
    o.save(f"_work/look{k//12+1}.jpg",quality=85)
print(len(fs),"frames")

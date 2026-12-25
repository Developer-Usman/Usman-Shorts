import json,subprocess,glob,imageio_ffmpeg
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
FF=imageio_ffmpeg.get_ffmpeg_exe();v=glob.glob('She*.mp4')[0]
S=json.load(open('remotion/src/shots.json'))['shots']
J=[(i+1,k,(s['from']+s['frames']*p)/24) for i,s in enumerate(S) for k,p in enumerate((.12,.5,.9))]
def g(j):
    subprocess.run([FF,'-v','error','-y','-ss',f'{j[2]:.3f}','-i',v,'-frames:v','1','-vf','scale=432:-1',f'_work/big/{j[0]:02}-{j[1]}.png'],check=True)
with ThreadPoolExecutor(6) as e: list(e.map(g,J))
for n in range(7):
    im=Image.new('RGB',(432*6,768*2))
    for c in range(12 if n<6 else 6):
        s=n*4+c//3+1;k=c%3
        im.paste(Image.open(f'_work/big/{s:02}-{k}.png'),((c%6)*432,(c//6)*768)); ImageDraw.Draw(im).text(((c%6)*432+8,(c//6)*768+8),f'{s}.{k}',fill='white',font_size=30)
    im.save(f'_work/big/S{n+1}.png')

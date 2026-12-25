import subprocess,glob,imageio_ffmpeg
from PIL import Image,ImageDraw
FF=imageio_ffmpeg.get_ffmpeg_exe();v=glob.glob('She*.mp4')[0]
im=Image.new('RGB',(540*4,960))
for i,t in enumerate((0.0,17.2,36.6,46.6)):
    subprocess.run([FF,'-v','error','-y','-ss',str(t),'-i',v,'-frames:v','1','-vf','scale=540:-1','_work/big/u.png'],check=True)
    f=Image.open('_work/big/u.png').convert('RGB');d=ImageDraw.Draw(f,'RGBA')
    d.rectangle((0,770,540,960),fill=(255,0,0,70));d.rectangle((475,430,540,770),fill=(255,0,0,70));im.paste(f,(i*540,0))
im.save('_work/big/ui.png')

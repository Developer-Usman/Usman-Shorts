import subprocess,imageio_ffmpeg,numpy as np
F=imageio_ffmpeg.get_ffmpeg_exe()
for n,step in(("music.mp3",6),("sfx/knock.mp3",.1),("sfx/pound.mp3",.1),("sfx/burst.mp3",.2),("sfx/snowsteps.mp3",.25),("sfx/cough.mp3",.2),("sfx/wind.mp3",1)):
    a=np.frombuffer(subprocess.run([F,"-v","error","-i",n,"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,"f4")
    k=int(16000*step); print(n,round(len(a)/16000,2),"step",step,[int(20*np.log10(np.sqrt((a[i:i+k]**2).mean())+1e-6)) for i in range(0,len(a)-k//2,k)])

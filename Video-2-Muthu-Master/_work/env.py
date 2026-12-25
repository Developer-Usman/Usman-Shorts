import subprocess,numpy as np,imageio_ffmpeg,sys
FF=imageio_ffmpeg.get_ffmpeg_exe()
for n in sys.argv[1:]:
    x=np.frombuffer(subprocess.run([FF,'-v','error','-i',n,'-f','f32le','-ac','1','-ar','8000','-'],capture_output=True).stdout,'f4')
    r=20*np.log10(np.sqrt((x[:len(x)//400*400].reshape(-1,400)**2).mean(1))+1e-6)
    print(n,round(len(x)/8000,2),' '.join('%d'%v for v in r[:40]))

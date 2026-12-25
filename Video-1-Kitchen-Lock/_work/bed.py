import glob,json,subprocess,numpy as np,imageio_ffmpeg
from PIL import Image
FF=imageio_ffmpeg.get_ffmpeg_exe();v=glob.glob('She*.mp4')[0]
def pcm(f):return np.frombuffer(subprocess.run([FF,'-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,'f4')
m=pcm(v);vo=pcm('voiceover.mp3');n=len(vo)
db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
N=2**22;c=np.fft.irfft(np.fft.rfft(m[:n],N)*np.conj(np.fft.rfft(vo,N)),N);l=int(np.argmax(c));l=l-N if l>N//2 else l
print('lag ms',l/48);vv=np.roll(vo,l)
S=[s['start'] for s in json.load(open('project.json'))['shots']]+[51.4]
# per 0.25 s least squares gain, so ducking/limiter does not count as bed
B=12000;V=np.zeros(n);
for i in range(0,n-B,B):
    a=vv[i:i+B];g=np.dot(a,m[i:i+B])/(np.dot(a,a)+1e-6);V[i:i+B]=g*a
R=m[:n]-V
for i in range(38):
    q=slice(int(S[i]*48000),int(S[i+1]*48000));print(i+1,'voice',round(db(V[q]),1),'bed',round(db(R[q]),1),'diff',round(db(V[q])-db(R[q]),1))
# loudest onset of smash

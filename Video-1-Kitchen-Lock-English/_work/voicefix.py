"""After join_voice.py: soften one click, lift words that are too quiet, correct four word times."""
import json,subprocess,numpy as np,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe();R=44100;src='_work/before-a3/voiceover.mp3'
a=np.frombuffer(subprocess.run([FF,'-v','error','-i',src,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'f4').copy()
t=np.arange(len(a))/R;g=np.zeros(len(a))
for x0,x1,d,r in((6.10,6.126,-9,.004),(24.90,26.45,2.5,.05),(26.08,26.45,4.5,.05),(40.24,40.58,5,.06),(58.93,59.42,6,.06)):
    g+=np.interp(t,[x0-r,x0,x1,x1+r],[0,d,d,0])
a*=10**(g/20);print('peak',np.abs(a).max());a=np.clip(a,-.97,.97)
subprocess.run([FF,'-y','-v','error','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','256k','voiceover.mp3'],input=a.astype('f4').tobytes(),check=True)
W=json.load(open('_work/before-a3/words.json'))
T={'fire.':(33.55,33.83),'He':(34.12,34.25),'her.':(53.17,53.37)}
for w in W['words']:
    if w['text'] in T and abs(w['start']-T[w['text']][0])<.4:w['start'],w['end']=T[w['text']]
json.dump(W,open('words.json','w'),indent=1,ensure_ascii=False)

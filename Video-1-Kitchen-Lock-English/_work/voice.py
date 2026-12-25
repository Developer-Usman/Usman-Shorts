import json,subprocess,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
L=lambda n:json.load(open(f'voice/{n}.json'))
for n in('01','09'):
    d=L(n);d['words'][0]['start']=0.05;json.dump(d,open(f'voice/{n}.json','w'))
c=1.2;subprocess.run([FF,'-y','-v','error','-ss',str(c),'-i','voice/02.mp3','voice/02t.wav'],check=True)
d=L('02')
for w in d['words']:w['start']=round(w['start']-c,3);w['end']=round(w['end']-c,3)
json.dump(d,open('voice/02t.json','w'))
G=[('01',.1),('02t',.15),('03',.22),('04',.3),('05',.15),('06',.4),('07',.25),('08',.4),('09',0)]
P=[]
for n,g in G:
    p=dict(file=f'voice/{n}.'+('wav' if n=='02t' else 'mp3'),words=f'voice/{n}.json',gap=g)
    if n=='04':p.update(gain=-2.0,tempo=1.0)
    if n in('02t','06'):p.update(tempo=1.05)
    if n in('07','08'):p['gain']=1.0
    P.append(p)
json.dump(dict(tempo=1.14,parts=P),open('voice.json','w'),indent=1)

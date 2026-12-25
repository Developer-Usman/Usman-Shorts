import json,subprocess,re,glob,imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe();v=glob.glob('The Man*.mp4')[0]
w=json.load(open('words.json'))['words'];n=0
for i in range(1,len(json.load(open("voice.json"))["parts"])+1):
    p=json.load(open('voice.json'))['parts'][i-1];c=len(json.load(open(p['words']))['words'])
    a,b=w[n]['start'],w[n+c-1]['end'];n+=c
    o=subprocess.run([FF,'-hide_banner','-ss',str(a),'-t',str(b-a),'-i',v,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
    print(i,round(a,2),round(b,2),re.findall(r'I:\s+(-?[\d.]+) LUFS',o)[-1])

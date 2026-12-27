"""New sound mix (project.json) under the finished picture: no new drawing."""
import os,subprocess
SK=os.path.expanduser('~/.claude/skills/story-shorts-maker/scripts');import sys;sys.path.insert(0,SK)
src=open(f'{SK}/render.py',encoding='utf-8').read().rstrip();sys.argv=['render.py'];ns={'__name__':'mix','__file__':f'{SK}/render.py'};exec(compile(src[:-len('main()')],'render.py','exec'),ns)
V="He Knocks On Her Door At 2 AM.mp4"; ns['mix_audio']()
subprocess.run([ns['FF'],'-y','-v','error','-i',V,'-f','f32le','-ar',str(ns['SR']),'-ac','2','-i','_mix.f32','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-c:a','aac','-b:a','256k','-t',str(ns['DUR']),'-map_metadata','0','-movflags','+faststart','_work/remix.mp4'],check=True)
os.remove('_mix.f32');os.replace('_work/remix.mp4',V);print('OK',V)

s=open("_work/shots.py").read()
s=s.replace('if os.path.exists("remotion/src/Thumb.tsx"): os.remove("remotion/src/Thumb.tsx")','pass')
s+='''
# thumbnail composition
_p="remotion/src/Composition.tsx"; _c=open(_p).read()
if "Thumb" not in _c:
    _c=_c.replace('import shots from','import { Thumb } from "./Thumb";\\nimport shots from',1).replace('<Composition id="Cast"','<Composition id="Thumb" component={Thumb} durationInFrames={1} fps={24} width={1080} height={1920} /><Composition id="Cast"',1)
    open(_p,"w").write(_c)
'''
open("_work/shots.py","w").write(s)

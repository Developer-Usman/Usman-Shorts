p="remotion/src/Shots.tsx"; s=open(p).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
r('#ffeecb 0, #f0c894 26%, #c0926a 52%, #8f6c54 78%, #745747 100%','#fff3d8 0, #fadcb0 26%, #d9ae86 52%, #b18c72 78%, #967867 100%')
r('tint="#8f9bb0"','tint="#b3bccb"',2); r('NIGHT_LANE = "#8e93ad"','NIGHT_LANE = "#a6abc2"')
r('translate(${570 + d * 120} ${1240 - d * 160}) scale(.62)','translate(${594 + d * 125} ${1203 - d * 103}) scale(.62)')
r('from={[-40, 60, 1]} to={[170, 40, 1.45]}','from={[-170, 120, 1]} to={[235, 20, 1.72]}')
open(p,"w").write(s)
p="remotion/src/Composition.tsx"; s=open(p).read()
r('{ 6: 8, 18: 10, 20: 8, 24: 8, 32: 10, 34: 10 }','{ 18: 10, 20: 8, 32: 10 }'); open(p,"w").write(s)
p="remotion/src/Thumb.tsx"; s=open(p).read()
r('translate(770 2560) scale(1.95)','translate(770 2545) scale(1.82)'); r('fontSize: 290','fontSize: 270'); r('top: 180','top: 165'); open(p,"w").write(s)

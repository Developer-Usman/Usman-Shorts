p="remotion/src/Shots.tsx"; t=open(p).read()
def r(a,b):
    global t
    assert t.count(a)==1,(a,t.count(a)); t=t.replace(a,b)
r("const out = Easing.out(Easing.cubic);\n","")
r("n: P2 = [112, -690 - p * 250], q: P2 = [250, -500 + p * 40]","n: P2 = [138 + p * 22, -690 - p * 215], q: P2 = [250, -530 + p * 40]")
r('<Guest who="g6" x={250} y={1640}','<Guest who="g6" x={262} y={1600}')
r('<Steam f={f} s={0.9} o={0.6} />','<Steam f={f} s={0.5} o={0.45} />')
r('f={f} o={1.2} />','f={f} o={0.9} />'); r('flip f={f} o={3.1} />','flip f={f} o={4.4} />')
r("brightness(.12) sepia(1) blur(5px)","brightness(0) blur(5px)"); r("k * 0.8}","k * 0.74}")
r('translate(905 1800)','translate(868 1800)'); r('translate(620 1640)','translate(596 1640)')
open(p,"w").write(t)

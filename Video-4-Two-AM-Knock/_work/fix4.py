import re
p="_work/new_c.tsx"; t=open(p).read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:80]); t=t.replace(a,b)
r('translate(2520 1540) scale(2.84)','translate(2730 1540) scale(2.84)')
r('translate(236 -250) rotate(-8)','translate(300 -190) rotate(-8)')
r('M100 -600 Q150 -470 280 -480','M100 -600 Q170 -430 330 -430',2)
i=t.index('<path d={`M${x + 300} 1650'); j=t.index('/>',i)+2; t=t[:i]+t[j:]
open(p,"w").write(t)
p="_work/new_b.tsx"; t=open(p).read()
i=t.index("/** Light and gap under her door"); j=t.index("const Tea"); t=t[:i]+t[j:]
open(p,"w").write(t)

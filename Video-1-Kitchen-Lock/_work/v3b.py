p='remotion/src/Shots.tsx';s=open(p).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('translate(790 2480) scale(-1.96 1.96)','translate(890 2360) scale(-1.7 1.7)')
r('lean={4} arms="think" /></g>\n    <g transform="translate(270 2440) scale(1.96)">','lean={1} arms="belt" /></g>\n    <g transform="translate(215 2330) scale(1.7)">')
r('lean={6} near={[128, -700','lean={2} near={[128, -690')
r('translate(640 2700) scale(-2.5 2.5)','translate(640 2760) scale(-2.45 2.45)')
r('translate(650 2620) scale(-2.4 2.4)','translate(660 2730) scale(-2.35 2.35)')
r('translate(650 2690) scale(-2.5 2.5)','translate(650 2800) scale(-2.4 2.4)')
r('brow="up" mood="awe" nod={-5 + ez(f, 4, 20, 0, 5)} lean={Math.sin(f * 0.12) * 2} arms="think"','brow="worry" mood="sad" nod={-3 + ez(f, 4, 20, 0, 5)} lean={Math.sin(f * 0.12) * 2} near={[104, -742]} nearHand="flat" nearTurn={-50}')
i=s.index('    <g transform="translate(900 2580)');j=s.index('\n',i)+1;k=s.index('\n',j)+1
s=s[:i]+s[j:k]+s[i:j].replace('translate(900 2580)','translate(945 2580)').replace('130 + h * 62','130 + h * 78')+s[k:]
open(p,'w').write(s)

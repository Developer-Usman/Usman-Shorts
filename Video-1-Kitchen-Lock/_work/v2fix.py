p='remotion/src/Shots.tsx';s=open(p).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r('rotate(${-78 + k * 26}) scale(.85)','rotate(${104 + k * 22}) scale(.85)')
r('hx = 806 - 1.4 * (138 + k * 62) - 62','hx = 850 - 1.4 * (215 + k * 62) - 100')
r('near={[142 + k * 58, -800]} nearBend={1} nearTurn={-10} far={[60, -430]}','near={[70, -560]} nearHand="flat" nearTurn={-30} far={[215 + k * 62, -770]}')
r('M${hx - 40} 1010 l-44 -34 M${hx - 56} 1060 h-52 M${hx - 40} 1110 l-44 30','M${hx + 20} 1060 l-34 -36 M${hx - 4} 1130 h-46 M${hx + 20} 1200 l-34 34')
r('[-40 + p * 140, -440 - p * 250] as [number, number]','[-40 + p * 196, -440 - p * 205] as [number, number], nearTurn: p * 14')
r('who={["kisan", "amma", "tajir"]}','who={["kisan", "tajir", "jawan"]}')
r('near={[-150 - u * 60, -520 - u * 300]} nearBend={-1} nearTurn={20 - u * 40}','near={[-130 + u * 40, -500 - u * 410]} nearBend={-1} nearTurn={u * 20}')
r('prop={<g transform={`translate(20 0) rotate(${-70 + u * 20}) scale(.8)`}><Hammer /></g>}','prop={<g transform="rotate(-28) scale(.82)"><Hammer /></g>}')
r('to={[0, -10, 1.14]} night={[330, 900, 1600]}','to={[24, 0, 1.08]} night={[330, 900, 1600]}')
r('translate(270 1960) scale(1.2)','translate(215 1960) scale(1.2)')
r('translate(650 1990) scale(-1.3 1.3)','translate(560 1980) scale(-1.24 1.24)')
r('near={[-110 - p * 100, -420 - p * 290]}','near={[-150 - p * 136, -420 - p * 250]}')
r('near={f < 9 ? undefined : [130 + g * 66, -600]} nearHand="flat" nearTurn={16}','near={f < 9 ? undefined : [120 + g * 64, -505]} nearHand="flat" nearTurn={10}')
i=s.index('export const Morning');b=s[i:]
def q(a,c):
    global b
    assert b.count(a)==1,a; b=b.replace(a,c)
q('from={[-10, -30, 1.3]} to={[-10, 100, 1.02]}','from={[-70, 20, 1.22]} to={[0, 130, 1]}')
q('translate(640 1650) scale(-1.04 1.04)','translate(175 1650) scale(1.04)')
q('look={f > 50 ? -0.9 : 0.8}','look={f > 46 ? 0.9 : 0.5} lookY={f > 46 ? 0.7 : 0}')
q('near={[166 + h * 12, -520 - h * 46]} far={[200, -590]}','near={[196 + h * 12, -510 - h * 40]} far={[226, -590]}')
q('translate(300 1680) scale(1.05)','translate(575 1735) scale(.94)')
q('translate(830 1690) scale(-1.08 1.08)','translate(985 1740) scale(-.96 .96)')
q('translate(565 1665)','translate(785 1725) scale(.86)')
s=s[:i]+b
open(p,'w').write(s)
p='remotion/src/Art.tsx';s=open(p).read()
r('<g><path d="M-112 -300 L-112 -70 H118 L114 -300Z" fill={C.cloth} {...ink(10)} /><path d="M-107 -300','<g><path d="M-112 -340 L-112 -70 H118 L114 -340Z" fill={C.cloth} /><path d="M-107 -340 L-112 -70 M114 -340 L118 -70" {...ink(10)} /><path d="M-107 -300')
i=s.index('<path d="M84 -40 q34 -18');j=s.index('/>',i)+2;s=s[:i]+s[j:]
r('fill="#8d3a2a" opacity=".42"','fill="#9a4632" opacity=".34"')
open(p,'w').write(s)

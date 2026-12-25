import re,json
p='remotion/src/Shots.tsx';s=open('_work/v2/Shots.tsx').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r('lean={3 + h * 4} near={[96 + h * 64, -560 - h * 30]} nearHand="open" nearTurn={6} far={[150, -500]} farHand="open"','lean={3 + h * 4} arms="pray"')
r('<Lock shut={ez(f, 26, 30, 0, 1)} />','<Lock shut={0} />')
r('look={ez(f, 30, 38, 0.7, -0.9)} lookY={0.3} brow="stern"','look={ez(f, 12, 20, 0.7, -0.9)} lookY={0.3} brow="stern"')
r('from={[-20, 260, 1.45]} to={[0, -40, 1.12]} push={[16, 40]}','from={[0, -20, 1.06]} to={[0, -90, 1.24]}')
r('c = ez(f, 10, 20, 0, 1);','c = 1;')
r('lid={f > 40 ? ez(f, 40, 48, 0.35, 0.72) : lid(f, 24, 0.35)} look={ez(f, 28, 36, 0.7, -0.7)} lookY={0.4}','lid={ez(f, 14, 22, 0.35, 0.72)} look={ez(f, 4, 13, 0.7, -0.7)} lookY={0.4}')
r('nod={4 + ez(f, 34, 50, 0, 7)}','nod={4 + ez(f, 8, 26, 0, 8)}')
r('n = ez(f, 0, 46, 0, 1), s = Math.sin(f * 0.17) * 26','n = ez(f, 0, 26, 0, 1), s = Math.sin(f * 0.17) * 26')
r('u = ez(f, 20, 40, 0, 1), s = Math.sin(f * 0.3)','u = ez(f, 16, 30, 0, 1), s = Math.sin(f * 0.3)')
r('g = ez(f, 26, 38, 0, 1);','g = ez(f, 8, 24, 0, 1);')
r('g = ez(f, 24, 40, 0, 1), s = ez(f, 36, 41, 0, 1);','g = ez(f, 8, 20, 0, 1);')
r('<Lock brass shut={s} />','<Lock brass shut={0} />')
r('look={f > 46 ? 0.9 : 0.5} lookY={f > 46 ? 0.7 : 0} brow={f > 50 ? "worry" : "calm"} mood={f > 40 ? "smile" : "calm"} nod={ez(f, 48, 58, 4, 10)','look={0.9} lookY={ez(f, 6, 14, 0, 0.8)} brow="calm" mood="smile" nod={ez(f, 6, 18, 2, 10)')
r('from={[-10, -50, 1.2]} to={[0, 150, 1]}','from={[0, 150, 1]} to={[10, 180, 1.12]}')
r('void INK;','''/** Amma behind her, watching the lock. */
export const Watches: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="kdoor" bz={1.6} bx={-260} by={120} blur={4} from={[0, 0, 1]} to={[-20, -30, 1.12]} night={[760, 760, 1450]}>
    <g transform="translate(640 2560) scale(-2.4 2.4)"><Person who="maa" lid={lid(f, 15, 0.2)} look={0.8} lookY={ez(f, 3, 12, 0, 0.6)} brow="worry" mood="sad" nod={ez(f, 4, 20, -2, 6)} lean={2} arms="pray" /></g>
  </Shot>;
};
/** Her bowl is empty. */
export const EmptyBowl: S = () => {
  const f = useCurrentFrame(), u = ez(f, 0, 12, 60, 0, out), j = Math.sin(f * 1.1) * 3;
  return <Shot bg="kdoor" bz={2} bx={200} by={-200} blur={5} from={[0, 20, 1]} to={[0, 60, 1.16]} night={[540, 900, 1400]}><g transform={`translate(0 ${u + j})`}>
    <path d="M250 1000 Q280 1330 540 1340 Q800 1330 830 1000Z" fill="#8a5a3c" {...ink(11)} /><path d="M270 1070 Q330 1280 480 1318 Q330 1230 318 1050Z" fill="#b57d57" opacity=".7" /><path d="M292 1140 Q540 1200 788 1140" fill="none" stroke="#5a3524" strokeWidth="8" />
    <ellipse cx="540" cy="1000" rx="292" ry="84" fill="#a87149" {...ink(11)} /><ellipse cx="540" cy="1008" rx="246" ry="60" fill="#4b2b1b" {...ink(6)} /><path d="M400 1030 Q540 1062 690 1026" fill="none" stroke="#7a4a30" strokeWidth="9" strokeLinecap="round" />
    <g transform="translate(262 1190) rotate(-140) scale(-1.05 1.05)"><BigArm who="maa" /></g><g transform="translate(818 1190) rotate(140) scale(1.05)"><BigArm who="maa" /></g></g>
  </Shot>;
};
/** The fist closes hard on the key. */
export const FistKey: S = () => {
  const f = useCurrentFrame(), q = ez(f, 4, 14, 0, 1), j = q * Math.sin(f * 2.1) * 3;
  return <Shot bg="hut" bz={1.8} bx={-60} by={100} blur={5} from={[0, 40, 1]} to={[0, 20, 1.2]} night={[600, 850, 1400]}>
    <g transform={`translate(${540 + j} ${1120 - q * 60})`}><g transform={`translate(-14 ${64 - q * 20}) rotate(-68) scale(1.75)`}><Key /></g><g transform={`rotate(${166 + q * 6}) scale(${1.72 - q * 0.06})`}><BigArm who="bahu" /></g></g>
  </Shot>;
};
/** Two neighbours, close: "she is cruel". */
export const Gossip: S = () => {
  const f = useCurrentFrame(), m = Math.abs(Math.sin(f * 0.62)) * 0.5;
  return <Shot bg="village" bz={1.5} by={60} blur={4} from={[0, 0, 1]} to={[-20, -20, 1.15]}>
    <g style={{ filter: "blur(2.5px)" }}><Talkers back f={f} side={-1} who={["jawan", "buzurg", "tajir"]} x={860} /></g>
    <g transform="translate(790 2480) scale(-1.96 1.96)"><Person who="kisan" lid={lid(f, 20, 0.1)} look={0.8} brow={f > 12 ? "up" : "stern"} nod={-2 + ez(f, 14, 24, 0, 7)} lean={4} arms="think" /></g>
    <g transform="translate(270 2440) scale(1.96)"><Person who="aurat" lid={lid(f, 28, 0.22)} look={0.8} brow="stern" mood="sad" mouth={m} nod={2 + m * 6} lean={6} near={[128, -700 + Math.sin(f * 0.4) * 10]} nearHand="flat" nearTurn={-40} /></g>
  </Shot>;
};
/** His face, shouting. */
export const ShoutFace: S = ({ start }) => {
  const f = useCurrentFrame(), m = useTalk(start);
  return <Shot bg="kdoor" bz={1.8} bx={-160} by={120} blur={5} from={[0, 0, 1]} to={[-20, -20, 1.14]} night={[300, 950, 1500]}>
    <g transform="translate(640 2700) scale(-2.5 2.5)"><Person who="beta" lid={0.04} look={0.8} brow="stern" mood="sad" mouth={Math.max(0.2, m)} nod={-3 + m * 6} lean={3 + ez(f, 0, 10, 0, 5)} near={[130, -600 - m * 20]} nearHand="fist" /></g>
  </Shot>;
};
/** He sees the fire at her shawl. */
export const SonSees: S = () => {
  const f = useCurrentFrame(), e = ez(f, 2, 9, 0, 1, out);
  return <Shot bg="kdoor" bz={1.7} bx={-200} by={100} blur={5} from={[20, 0, 1]} to={[-20, -20, 1.2]} night={[200, 1150, 1650]}>
    <g transform="translate(650 2620) scale(-2.4 2.4)"><Person who="beta" lid={0.16 - e * 0.16} look={0.8} lookY={0.2} brow="up" mood="awe" mouth={e * 0.55} nod={-e * 5} lean={-3 + e * 8} near={[110 + e * 50, -560 - e * 60]} nearHand="open" nearTurn={-20} /></g><Glow x={60} y={1300} r={980} f={f} o={0.6} />
  </Shot>;
};
/** His own mother does not know him. */
export const Unknown: S = () => {
  const f = useCurrentFrame();
  return <Shot bg="kitchen" bz={1.7} bx={-60} by={80} blur={5} from={[0, 0, 1]} to={[-10, -40, 1.16]} night={[260, 1000, 1500]}>
    <g transform="translate(650 2690) scale(-2.5 2.5)"><Person who="beta" lid={ez(f, 12, 22, 0.05, 0.4)} look={0.8} lookY={ez(f, 10, 20, 0.2, 0.7)} brow="worry" mood="sad" mouth={ez(f, 8, 16, 0.3, 0)} tear={Math.min(0.99, f / 34)} nod={ez(f, 6, 24, -3, 7)} arms="chest" /></g>
  </Shot>;
};
/** Memory: a moment later the meal is gone from her mind. */
export const Blank: S = () => {
  const f = useCurrentFrame();
  return <Memory><Shot bg="home" bz={1.5} bx={120} by={40} blur={4} from={[0, 0, 1]} to={[10, -30, 1.16]}>
    <g transform="translate(470 2380) scale(2.3)"><Person who="maa" pose="stand" lid={lid(f, 16, 0.15)} look={ez(f, 2, 14, 0.8, -0.8)} lookY={-0.5} brow="up" mood="awe" nod={-5 + ez(f, 4, 20, 0, 5)} lean={Math.sin(f * 0.12) * 2} arms="think" /></g>
  </Shot></Memory>;
};
/** Memory: the pain in her own hands. */
export const Hurt: S = () => {
  const f = useCurrentFrame(), e = ez(f, 0, 8, 0, 1, out), j = Math.sin(f * 2.2) * 5 * Math.exp(-f / 16);
  return <Memory><Shot bg="kitchen" bz={1.6} bx={160} by={40} blur={4} from={[0, 0, 1]} to={[0, -20, 1.16]} night={[250, 1200, 1650]}><Hands.Provider value="bare">
    <g transform={`translate(${620 + j} 2480) scale(-2.15 2.15)`}><Person who="bahu" lid={e} look={0.5} lookY={0.8} brow="worry" mood="sad" mouth={e * 0.3} tear={f > 9 ? Math.min(0.99, (f - 9) / 26) : 0} nod={6 + e * 6} lean={-e * 4} near={[150, -600 - e * 24]} nearHand="open" nearTurn={-20} far={[210, -570 - e * 20]} farHand="open" /></g><Glow x={40} y={1500} r={900} f={f} o={0.55} /></Hands.Provider>
  </Shot></Memory>;
};
/** The lock stood between her and this. */
export const OnFire: S = () => {
  const f = useCurrentFrame(), g = ez(f, 0, 14, 0.7, 1, out);
  return <Shot bg="kitchen" bz={2} bx={380} by={-560} blur={6} from={[0, 30, 1]} to={[0, -10, 1.18]} night={[540, 1200, 1700]}>
    <g style={{ filter: "blur(5px)" }}><path d="M-300 1700 Q540 1640 1400 1700 V2500 H-300Z" fill="#a9683f" {...ink(9)} /><g transform={`translate(540 1710) scale(${2.9 * g} ${2.6 * g})`}><Flame f={f} /></g></g><Glow x={540} y={1200} r={900} f={f} o={0.7} />
    <path d="M-40 560 H1120 V650 H-40Z" fill="#6d675c" {...ink(9)} /><g transform={`translate(540 960) rotate(${Math.sin(f * 0.22) * 4}) scale(1.75)`}><Lock /></g>
  </Shot>;
};
/** Her bandaged hand on his. */
export const Forgiven: S = () => {
  const f = useCurrentFrame(), h = ez(f, 0, 12, 0, 1);
  return <Shot bg="kitchen" bz={1.5} by={-160} blur={4} from={[10, 30, 1]} to={[0, 0, 1.15]} night={[330, 1100, 1700]}><Wrapped><Glow x={120} y={1500} r={900} f={f} o={0.45} />
    <g transform="translate(900 2580) scale(-2.1 2.1)"><Person who="bahu" lid={lid(f, 20, 0.4)} look={0.7} lookY={0.8} brow="worry" mood="smile" tear={Math.min(0.99, f / 36)} nod={11} lean={4} near={[130 + h * 62, -480 - h * 10]} nearHand="flat" nearTurn={10} /></g>
    <g transform="translate(180 2470) scale(1.95)"><Person who="beta" pose="kneel" lid={1} brow="worry" mood="sad" nod={20 - h * 4} lean={9} arms="pray" /></g>
  </Wrapped></Shot>;
};
/** The new lock, closed by his hand: back to the first picture. */
export const BrassShut: S = () => {
  const f = useCurrentFrame(), s = ez(f, 7, 10, 0, 1, Easing.in(Easing.quad)), y = 1010 - s * 14;
  return <Shot bg="kdoor" bz={2.5} bx={300} by={-330} blur={3} from={[0, 40, 1]} to={[10, 70, 1.18]}>
    <path d="M250 640 H830 V730 H250Z" fill="#6d675c" {...ink(9)} /><circle cx="300" cy="685" r="17" fill="#3f3b35" {...ink(5)} /><circle cx="780" cy="685" r="17" fill="#3f3b35" {...ink(5)} />
    <g transform={`translate(540 ${y}) rotate(${Math.sin(f * 0.5) * (f > 9 ? 3 * Math.exp(-(f - 9) / 8) : 0)}) scale(1.9)`}><Lock brass shut={s} /></g>
    <g transform={`translate(330 ${1190 - s * 14}) rotate(-128) scale(-.92 .92)`}><BigArm who="beta" /></g><Wrapped><g transform={`translate(${790 + (1 - s) * 60} ${1180 - s * 14}) rotate(122) scale(.9)`}><BigArm who="bahu" /></g></Wrapped>
    <path d="M700 -300 H1300 L700 2300 H-200Z" fill="#ffe7ad" opacity=".16" />
  </Shot>;
};
void INK;''')
open(p,'w').write(s)
# shot list: (old number, words kept in first half, new shot name, text, seen)
g={1:(3,'Watches','Amma watches from behind'),4:(2,'EmptyBowl','Close: her empty bowl'),5:(6,'Silent',"The wife's face, silent"),6:(3,'Gossip','Two neighbours whisper'),10:(3,'Shout','He points at the open door'),16:(3,'SonSees','He sees it, horrified'),18:(2,'Unknown',"The son's face"),21:(4,'Blank','Memory: Amma has already forgotten'),22:(4,'Hurt','Memory: pain in her own hands'),24:(4,'OnFire','Close: a lock before the flames'),25:(4,'Forgiven','Her bandaged hand on his'),26:(4,'BrassShut','Close: his hand shuts the new lock')}
first={5:'FistKey',10:'ShoutFace'}
src=open('_work/shots.py').read();ns={};exec(src.split("open('SHOTS.md'")[0],ns);T=ns['T']
c=open('_work/v2/Composition.tsx').read();E=re.findall(r'\["\d+ ([^"]+)", S\.(\w+)(?:, (\d+))?\]',c);assert len(E)==26
N=[];C=[];M={}
for i,((v,see,j),(nm,cp,x)) in enumerate(zip(T,E),1):
    M[i]=len(N)+1;w=v.split()
    if i in g:
        k,c2,d=g[i];assert 0<k<len(w),(i,len(w))
        N+=[(' '.join(w[:k]),see,j),(' '.join(w[k:]),d,'cut')];C+=[(nm,first.get(i,cp),x),(d,c2,'')]
    else: N.append((v,see,j));C.append((nm,cp,x))
open('SHOTS.md','w').write("# Shots\n\n"+"\n".join(f'### Shot {i+1:02d} · {s} · join: {j}\n**VO:** "{v}"\n**Seen:** {s}.\n**Motion:** slow drift in, one small act.\n' for i,(v,s,j) in enumerate(N)))
a=c.index('const SHOTS:');b=c.index('\n];',a)
rows=',\n'.join(f'  ["{i+1} {n}", S.{q}'+(f', {x}' if x else '')+']' for i,(n,q,x) in enumerate(C))
c=c[:a]+'const SHOTS: [string, React.FC<{ start: number }>, number?][] = [\n'+rows+','+c[b:]
open('remotion/src/Composition.tsx','w').write(c)
json.dump(M,open('_work/map.json','w'));print(len(N),M)

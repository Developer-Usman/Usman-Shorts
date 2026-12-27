p="_work/new_c.tsx"; t=open(p).read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:80]); t=t.replace(a,b)
r('<Under o={0.35} />','')
r('translate(150 1560) scale(1.05)','translate(240 1600) scale(1.05)')
r('translate(3120 1680) scale(2.84)','translate(2520 1540) scale(2.84)')
r('M-400 1560 Q540 1500 1500 1560 V2600','M-400 1480 Q540 1430 1500 1480 V2600')
i=t.index('    <g transform={`translate(${x + 1130} 1690)'); j=t.index("const Strains")
t=t[:i]+r'''    <g transform={`translate(${x + 830} 1690) rotate(14) scale(.86)`}><Person who="bahu" pose="lie" noShadow lid={0.75} mood="sad" brow="worry" far={[105, -886]} farHand="fist" near={[-90, -430]} /></g>
    <g transform={`translate(${x} ${y}) scale(${-s} ${s})`}><Person who="susar" walk={f * 0.3} lean={11} nod={-4} look={0.7} lid={0.2} brow="stern" mouth={0.34} near={[-176, -400]} nearHand="fist" nearBend={-1} far={[190, -520]} farHand="fist" /><g transform="translate(236 -250) rotate(-8) scale(-1 1)"><Person who="munna" noShadow lid={0.9} mood="sad" nod={16} near={[60, -520]} /></g><path d="M100 -600 Q150 -470 280 -480" fill="none" stroke={INK} strokeWidth="76" strokeLinecap="round" /><path d="M100 -600 Q150 -470 280 -480" fill="none" stroke="#8b8067" strokeWidth="62" strokeLinecap="round" /></g></Shot>; };
'''+t[j:]
r('sepia(.55) saturate(.82) brightness(1.05)','sepia(.6) saturate(1.45) brightness(1.04)')
r('translate(840 1850) scale(-1.4 1.4)','translate(905 1850) scale(-1.4 1.4)')
r('<path d="M728 540 V1430" stroke="#ffd98a" strokeWidth="7" opacity=".8" />','')
r('far={[120, -900 + Math.sin(f * 0.7) * 30]}','far={[214, -850 + Math.sin(f * 0.7) * 34]}')
r('far={[130, -900 + Math.sin(f * 0.6) * 40]}','far={[218, -860 + Math.sin(f * 0.6) * 40]}')
r('far={[120, -900 + Math.sin(f * 0.7) * 40]}','far={[214, -850 + Math.sin(f * 0.7) * 40]}')
open(p,"w").write(t)
p="remotion/src/Art.tsx"; t=open(p).read()
r('<path d="M-80 -110 L-76 6 Q-34 34 6 8 L-2 -40Z" fill={L.dark} {...ink()} />','<path d="M-80 -110 L-76 6 Q-34 34 6 8 L-2 -40 L-6 -130Z" fill={L.dark} {...ink()} />{L.woman && L.hat !== "dupatta" ? <g><path d="M-60 -200 Q-150 -190 -132 -110 Q-160 -70 -130 -36 Q-156 4 -124 40 Q-140 80 -112 112 L-88 108 Q-78 70 -92 40 Q-64 0 -90 -36 Q-62 -70 -84 -112Z" fill={L.hair} {...ink(6)} /><path d="M-134 -104 L-88 -84 M-134 -34 L-90 -10 M-126 40 L-92 58" {...ink(4)} opacity=".6" /><path d="M-122 104 L-82 100 L-70 150 L-100 134 L-128 154Z" fill="#a13f36" {...ink(5)} /></g> : null}')
open(p,"w").write(t)

import json
P=json.load(open("project.json"))
amb=lambda n,a,b,l,i=.2,o=.3:{"name":n,"at":a,"level":l,"until":b,"fade_in":i,"fade_out":o}
P["sfx"]=[
 amb("wind","s1","s3+1.29",-29,.05,.2), amb("night","s3+1.29","s4",-33,.1,.2), amb("wind","s4","s5",-31), amb("night","s5","s6",-33), amb("wind","s6","s7",-29,.2,.4),
 amb("garden","s7","s9",-31,.3,.3), amb("murmur","s8","s9",-27,.1,.3), amb("night","s9","s11",-32), amb("wind","s10","s10+1.0",-31,.05,.2),
 amb("garden","s11","s12",-32,.3,.3), amb("night","s12","s12+2.33",-32), amb("wind","s12+2.33","s13",-28,.1,.1), amb("wind","s13","s14",-22,.1,.3),
 amb("night","s14","s19",-34), amb("fire","s15","s19",-29,.3,.3), amb("wind","s19","s20+1.7",-26,.1,.2), amb("fire","s21","s23",-29,.2,.2), amb("wind","s23","s24",-25,.1,.2),
 amb("fire","s24","s25",-32,.1,.1), amb("wind","s25+0.6","s29",-20,.05,.8), amb("wind","s29","s30+1.8",-30,.3,.6), amb("fire","s30+1.8","s31",-29,.4,.5),
 amb("wind","s33","s36",-31,.4,.3), amb("night","s36","s37",-33), amb("garden","s37","s37+1.75",-33,.2,.2), amb("wind","s37+1.75","end-0.3",-32,.2,1.2),
 {"name":"knock","at":[0,2.71,"s10+0.13","s10+0.88","s19+1.33"],"level":-14},
 {"name":"knock","at":"s32+0.13","until":"s32+0.6","level":-15,"fade_out":.1},
 {"name":"pound","at":["s23","s23+0.96"],"level":-12},
 {"name":"pound","at":"s25","until":"s25+0.5","level":-14,"fade_out":.05},
 {"name":"burst","at":"s25+0.42","level":-10},
 {"name":"crack","at":"s25+0.6","level":-16},
 {"name":"lock","at":"s9+0.8","level":-18},
 {"name":"door","at":["s16+0.5"],"level":-20},
 {"name":"door","at":["s37+1.85"],"level":-24},
 {"name":"snowsteps","at":["s6+1.0"],"until":"s7","level":-24,"fade_out":.3},
 {"name":"snowsteps","at":["s19"],"until":"s19+1.33","level":-24,"fade_out":.1},
 {"name":"snowsteps","at":["s27"],"until":"s28","level":-20,"fade_out":.2},
 {"name":"snowsteps","at":["s34"],"until":"s34+3.1","level":-22,"fade_out":.3},
 {"name":"snowsteps","at":["s38+1.4"],"until":"end-0.2","level":-26,"fade_out":.6},
 {"name":"cough","at":"s28+0.38","level":-17},
 {"name":"stamp","at":"s29+0.95","level":-19},
 {"name":"heart","at":["s3+1.5","s5+0.2","s12+2.9","s18+0.3","s21+1.2","s22+0.1","s24+0.2","s35+0.5"],"level":-22},
 {"name":"boom","at":[0.2,"s2+0.6","s4","s12+3.4","s18+0.95","s26+0.1","s31+0.1","s32+0.33","s35+0.6"],"level":-20},
 {"name":"whoosh","at":[3.48,"s2-0.06","s3-0.06","s6-0.06","s8-0.06","s10-0.06","s13-0.06","s19-0.06","s23-0.06","s27-0.06","s30+1.7","s34-0.06","s37+1.7"],"level":-30}]
P["music"]={"file":"music.mp3","skip":0,"fade_out":[91.0,92.2]}
json.dump(P,open("project.json","w"),indent=1)

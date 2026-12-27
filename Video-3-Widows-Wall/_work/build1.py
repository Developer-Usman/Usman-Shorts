import re
p=open("Places.tsx").read()
i=p.index('const Sehan ='); j=p.index('</g>;\n',i)+6
night=p[i:j]
day=night.replace('const Sehan','const SehanDin')
for a,b in {'#3a4658':'#e6c288','#2f3a4b':'#dcae72','#4b586a':'#f0d6a4','#ded3a8':'#f6e2b0','#d9d0ae':'#e6c288','#8f6040':'#c2915f','#6b452c':'#96683f','#b98f66':'#d8b68a','#c09a70':'#d8b68a','#a4704a':'#c08a5a'}.items(): day=day.replace(a,b)
day=day.replace('</g>;\n','</g>;\n')
def back(name,sky,top,mk,sun,wall,ground,gm,stars):
    return f'''const {name} = <g><R c="{sky}" /><path d="M-210 -290 H1290 V160 H-210Z" fill="{top}" /><Marks y0={{-200}} y1={{900}} c="{mk}" n={{36}} w={{280}} />{stars}
  <path d="M-210 1010 Q120 930 420 990 T900 960 T1290 1000 V1420 H-210Z" fill="{sun}" {{...line(4, 0.35)}} /><path d="M-210 440 L250 470 V1400 H-210Z" fill="{wall}" {{...line(7, 0.85)}} /><path d="M-210 386 L292 424 V506 L-210 470Z" fill="#6b4028" {{...line(6, 0.9)}} /><path d="M10 760 h110 v130 h-110Z" fill="#3a251b" {{...line(7, 0.9)}} /><path d="M46 760 v130 M84 760 v130" {{...line(8, 0.8)}} /><path d="M-60 560 l30 90 l-20 70 M190 960 l-24 80 l18 60" fill="none" {{...line(4, 0.5)}} />
  <R c="{ground}" y={{1390}} h={{840}} /><path d="M-210 1390 H1290" {{...line(6, 0.5)}} /><Marks y0={{1430}} y1={{2200}} c="{gm}" n={{80}} /><Pot x={{170}} y={{1430}} s={{1.3}} /></g>;
'''
star='{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={260 + seed(i + 20) * 1000} cy={-220 + seed(i + 80) * 900} r={3 + seed(i) * 3} fill="#d9d0ae" opacity=".7" />)}'
new='/** The same yard by day, and the open ground behind the house by night and by day. */\n'+day+back('Pichla','#3a4658','#2f3a4b','#4b586a','#3b4038','#9a6844','#875a3c','#64402a',star)+back('PichlaDin','#e8c78e','#dfb478','#f2dbab','#b9a066','#c48e5e','#c89a66','#9c6f45','')
p=p[:j]+new+p[j:]
p=p.replace('= { sehan: Sehan,','= { sehan: Sehan, sehanDin: SehanDin, pichla: Pichla, pichlaDin: PichlaDin,',1)
open("Places.tsx","w").write(p)

s=open("Shots.tsx").read()
s=s.replace('import { Lamp, MudWall, Palm, Person, Who } from "./Art";','import { BigArm, Body, Brick, INK, ink, Lamp, LOOK, MudWall, P2, Palm, Person, Who } from "./Art";')
s=s.replace('night?: [number, number, number]; children','night?: [number, number, number]; tint?: string; over?: React.ReactNode; children').replace('blur = 1.5, night, children','blur = 1.5, night, tint, over, children')
s=s.replace('''/></AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960)''','''/></AbsoluteFill>
    {tint ? <AbsoluteFill style={{ mixBlendMode: "multiply", backgroundColor: tint }} /> : null}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960)''',1)
s=s.replace('45%, transparent)` }} /></> : null}\n','45%, transparent)` }} /></> : null}{over}\n',1)
assert 'tint ? <' in s and '{over}' in s
s+=open("../../_work/more.tsx").read()
open("Shots.tsx","w").write(s)
names="Quiet LampOut Waiting Drop Grab Falls Accuse NotGold ItsBrick NewWall OneRow Forty WhyHide IAmOne Sold Crumbles Collapse Under Blamed OnlyHe SticksUp Between Known WhyNot SayIt PicksUp GivesBack Daylight Builds Carry DayLamp Truth".split()
assert len(names)==32
c=open("Composition.tsx").read()
c=c.replace('import { DirtyHands, OverWall, Whisper } from','import { DirtyHands, OverWall, Whisper, '+', '.join(names)+' } from')
c=c.replace('3: Whisper }','3: Whisper, '+', '.join(f'{i+4}: {n}' for i,n in enumerate(names))+' }').replace('FADE: Record<number, number> = { }','FADE: Record<number, number> = { 6: 8, 18: 10, 20: 8, 24: 8, 32: 10, 34: 10 }')
open("Composition.tsx","w").write(c)

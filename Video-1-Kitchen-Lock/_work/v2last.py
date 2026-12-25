import re,json
p='remotion/src/Shots.tsx';s=open(p).read()
i=s.index('    {k > 0.55 ? <path');j=s.index('\n',i)+1;s=s[:i]+s[j:]
a=', hx = 850 - 1.4 * (215 + k * 62) - 100';assert a in s;s=s.replace(a,'')
a='from={[-70, 20, 1.22]}';assert a in s;s=s.replace(a,'from={[0, 20, 1.17]}')
open(p,'w').write(s)
p='SCRIPT.md';s=open(p).read()
a='| Bahu | اماں سب بھول جاتی ہیں۔ تالا اماں پر نہیں، آگ پر تھا۔ |';assert a in s
s=s.replace(a,'| Bahu | اماں کھانا کھا کر بھول جاتی ہیں۔ انہیں آگ سے بچاتے، میرے ہاتھ جلے۔ آپ پریشان ہوتے، اس لیے چپ رہی۔ تالا اماں پر نہیں، آگ پر تھا۔ |')
s=re.sub(r'\*\*Chhupa ishara:\*\*.*','**Chhupa ishara:** bahu ki aasteenein shuru se haathon par latki hui hain; patti aur jalne ke nishan pehli dafa shots 19-20 mein nazar aate hain.',s)
open(p,'w').write(s)
S=json.load(open('project.json'))['shots'];st=[x['start'] for x in S]+[51.9]
W=json.load(open('words.json'))['words']
vo=re.findall(r'\*\*VO:\*\* "(.*)"',open('SHOTS.md').read());assert len(vo)==26 and ' '.join(vo).split()==[w['text'] for w in W]
en=["Every night, in front of her old mother-in-law,","she put a lock on the kitchen.","Amma would knock on the door:",'"Daughter, I am hungry."',"But she held the key in her fist and stayed silent.",'The whole street said: "She is cruel."',"Then one evening the son came home from abroad,","lifted a hammer,","and broke the lock.",'"At dawn, get out of my house!"',"His wife said nothing.","She just laid the key on his palm.","At midnight he woke up.","There was light in the kitchen.","Amma was standing by the burning stove,","the end of her shawl about to touch the flames.","He ran and pulled her back.",'"Son, who are you?"',"Then he saw his wife's hands.","Both were burned.",'"Amma eats, and then forgets.','Saving her from the fire burned my hands.','You would have worried, so I kept silent.','The lock was not on Amma. It was on the fire."',"Sometimes the one you think is cruel","is the one protecting your own."]
t=lambda x:f"{int(x//3600):02}:{int(x%3600//60):02}:{int(x%60):02},{int(round(x%1*1000)):03}"
n=0
rows=[]
for i,v in enumerate(vo):
    k=len(v.split());rows.append((W[n]['start'],min(W[n+k-1]['end']+.15,st[i+1]-.04)));n+=k
for lang,L in(('en',en),('ur',vo)):
    open(f'She Locked The Kitchen Every Night - subtitles-{lang}.srt','w').write('\n'.join(f"{i+1}\n{t(a)} --> {t(b)}\n{x}\n" for i,((a,b),x) in enumerate(zip(rows,L))))

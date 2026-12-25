import json,re
W=json.load(open('words.json'))['words'];V=re.findall(r'\*\*VO:\*\* "(.*?)"',open('SHOTS.md').read())
J={21,}  # shot 21 + 22 are one phrase
n=0;R=[]
for i,v in enumerate(V,1):
    k=len(v.split());w=W[n:n+k];assert ' '.join(x['text'] for x in w)==v,(i,v);n+=k
    if i-1 in J or i in(36,38):R[-1][2]=w[-1]['end'];R[-1][0]+=' '+v
    else:R.append([v,w[0]['start'],w[-1]['end']])
assert n==len(W)
for a,b in zip(R,R[1:]):a[2]=min(b[1]-.01,a[2]+.25)
R[-1][2]+=.5
Q={5:'"Daughter, please..."',6:'"I\'m so hungry."',10:'"That girl is a monster."',14:'"First thing tomorrow,',15:'get out of my house!"',23:'"Tell me, son...',24:'who are you?"'}
t=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
out=[]
for i,(s,a,b) in enumerate(R,1):
    if s=='Your mother eats,':s='"'+s
    if s=='It was for the fire.':s+='"'
    out.append(f'{i}\n{t(a)} --> {t(b)}\n{Q.get(i,s)}\n')
open('She Locked The Kitchen Every Night English - subtitles-en.srt','w').write('\n'.join(out));print('\n'.join(out))

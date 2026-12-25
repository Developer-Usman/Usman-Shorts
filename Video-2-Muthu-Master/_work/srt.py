import json,re
W=json.load(open('words.json'))['words'];V=re.findall(r'\*\*VO:\*\* "(.*?)"\s*$',open('SHOTS.md').read(),re.M) or re.findall(r'\*\*VO:\*\* "(.*?)"',open('SHOTS.md').read());R=[];n=0
J={13,14,29,30,49}   # very short lines go with the one before
Q={4:'"Master! One more tea!"',10:'"I will not marry again."',40:'"This name kept my daughter safe.',41:'I will be Muthu until I die."'}
z=lambda s:re.sub(r'[^a-z]','',s.lower())
for i,v in enumerate(V,1):
    k=len(v.split());w=W[n:n+k];assert z(''.join(x['text'] for x in w))==z(v),(i,v);n+=k;s=Q.get(i,v)
    if i in J: R[-1][0]+=' '+s;R[-1][2]=w[-1]['end']
    else:R.append([s,w[0]['start'],w[-1]['end']])
assert n==len(W) and len(V)==50,(n,len(V))
for a,b in zip(R,R[1:]):a[2]=min(b[1]-.01,a[2]+.25)
R[-1][2]+=.5
t=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,round(x%1*1000)%1000)
open('The Man Who Was Her Mother - subtitles-en.srt','w').write('\n'.join(f'{i}\n{t(a)} --> {t(b)}\n{s}\n' for i,(s,a,b) in enumerate(R,1)));print(len(R),[r[0] for r in R])

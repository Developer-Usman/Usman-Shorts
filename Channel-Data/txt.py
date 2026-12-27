import sys,re,html
for f in sys.argv[1:]:
    t=open(f,errors='ignore').read()
    t=re.sub(r'<(script|style)\b.*?</\1>','',t,flags=re.S)
    ps=[html.unescape(re.sub('<[^>]+>','',p)).strip() for p in re.findall(r'<p[^>]*>(.*?)</p>',t,re.S)]
    print('=====',f); print('\n'.join(p for p in ps if len(p)>40)[:5500])

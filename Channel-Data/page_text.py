import sys,re,html
t=sys.stdin.read()
t=re.sub(r'(?s)<(script|style|nav|footer|header).*?</\1>','',t)
p=[html.unescape(re.sub(r'<[^>]+>','',x)).strip() for x in re.findall(r'(?s)<p[^>]*>(.*?)</p>',t)]
print('\n'.join(x for x in p if len(x)>40)[:6500])

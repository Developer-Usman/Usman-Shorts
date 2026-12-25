# upload time windows chosen by the user, 2026-12-26: written into the SEO file and into mkseo.py
import glob
def ed(p,pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
U=("| `YouTube now` ya `Instagram schedule` |","| `YouTube Tier 1` | `YouTube` jaisa hi, magar waqt America, UK, Canada ke hisab se (raat 10:00 se 11:30) |\n| `YouTube now` ya `Instagram schedule` |")
N=("When I write only `YouTube`, `Languages`,","When I write only `YouTube`, `YouTube Tier 1`, `Languages`,")
V=("| Visibility | Schedule: the next 17:00 Pakistan time (UTC+5) that is at least 2 hours away. Tell me the date you chose. If I write `YouTube now`, choose Public instead |",
"| Visibility | Schedule, at a random time inside the window in UPLOAD TIME below. Tell me the date and time you chose. If I write `YouTube now`, choose Public instead |")
T=("**Reference channel, its 7 most viewed Shorts:**","**Reference channel, its 7 most viewed Shorts:**")
W='''### UPLOAD TIME
All times are Pakistan time (UTC+5).

| I write | Audience | Window | Best time |
|---|---|---|---|
| `YouTube` | Pakistan, India, Bangladesh | 16:30 to 17:30 (4:30 se 5:30 shaam) | 17:00 |
| `YouTube Tier 1` | America, UK, Canada | 22:00 to 23:30 (10:00 se 11:30 raat) | 22:00 |

1. Pick a **random minute inside the window**, such as 16:47 or 22:38, and a different one for each video. Never go outside the window.
2. Take the next day on which the chosen time is at least 2 hours away.
3. If the page accepts only fixed steps, such as every 15 minutes, pick a random step inside the window.
4. Check the time zone the page shows. If it is not Pakistan time, convert the chosen time first.
5. The video goes out once, in one window. Do not schedule it twice.

'''
f=glob.glob('SEO-*.md')[0]
ed(f,[U,N,V])
s=open(f,encoding='utf-8').read();i=s.index(V[1]);j=min(k for k in (s.find('\n---',i),s.find('\n## ',i),s.find('\n### ',i)) if k>0)
open(f,'w',encoding='utf-8').write(s[:j+1]+W+s[j+1:])
ed('_work/mkseo.py',[U,N])

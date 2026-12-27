"""Drive package for YT_Auto_Uploader (Youtube Automation Setup), built from the SEO file."""
import re,json,os,shutil,subprocess
N="Her Son Came Home. She Said It Wasn't Him"; R="Drive-Upload"; D=R+"/Video_10_Not_My_Son"
os.makedirs(D+"/subtitles",exist_ok=True); os.makedirs(D+"/audio",exist_ok=True)
t=open(f"SEO-{N}.md",encoding="utf-8").read()
b=lambda h:re.findall(re.escape(f"**{h}**")+r"\n```\n(.*?)\n```",t,re.S)
T,X=b("Title"),b("Description"); loc={"title":T[1],"description":X[1]}
m={"title":T[0],"description":X[0],"tags":[x.strip() for x in b("Tags")[0].split(",")],"categoryId":"1","defaultLanguage":"en","defaultAudioLanguage":"en",
"publishAt":"2026-12-27T22:30:00+05:00","localizations":{"ur":loc,"hi":dict(loc)}}
json.dump(m,open(D+"/metadata.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
subprocess.run(["cp","-c",N+".mp4",D+"/video.mp4"],check=True)
for a,c in [(N+" - thumbnail.jpg","thumbnail.jpg"),(N+" - subtitles-en.srt","subtitles/en.srt"),(f"dubs/ur/{N} - Urdu Subtitles.srt","subtitles/ur.srt"),(f"dubs/ur/{N} - Urdu Subtitles.srt","subtitles/hi.srt"),(f"dubs/ur/{N} - Urdu Audio.mp3","audio/ur.mp3"),(f"dubs/ur/{N} - Urdu Audio.mp3","audio/hi.mp3")]: shutil.copyfile(a,f"{D}/{c}")
open(R+"/READY.txt","w").close()
pin=b("Pinned comment")[0]
open(R+"/UPLOAD-GUIDE.md","w",encoding="utf-8").write(f"""# Video 10: Drive se upload

**Video:** {N} 👁️
**Public hogi:** aaj, 27 December 2026, raat 10:30 (Pakistan)

Waqt badalna ho to Drive mein dalne se pehle `metadata.json` ki `publishAt` line badlein. Khali (`""`) chhorein to video Private rahegi. Guzra hua waqt script qabool nahi karti.

## Drive mein
1. Poora folder `Video_10_Not_My_Son` Drive ke `YT_Queue` mein daalein.
2. "Upload complete" ka intezar karein. Video 98 MB ki hai.
3. Ab `READY.txt` ko Drive mein **us folder ke andar** daalein, `video.mp4` ke sath. Ye sab se aakhir mein.
4. Script har 15 minute baad chalti hai. Kaam hone par email aayegi. Masla ho to `READY.txt` ka naam `ERROR.txt` ho jayega.

## Email ke baad, Public hone se pehle, YouTube Studio mein
Script ye cheezein nahi lagati:
- [ ] **AI use (altered content): Yes**
- [ ] Languages > Urdu > Dub: `audio/ur.mp3`
- [ ] Languages > Hindi > Dub: `audio/hi.mp3` (wohi Urdu awaz)
- [ ] Playlist: True Stories
- [ ] Related video: He Hugged His Brother After 74 Years 🤝 (agar public ho)
- [ ] Thumbnail, subtitles aur title ek dafa dekh lein
- [ ] Comments: on, hold potentially inappropriate ones

Dub na lage to description se ye line hata dein: "Urdu ya Hindi mein sunne ke liye..."

## Public hone ke baad
Ye comment likh kar pin karein:
```
{pin}
```

Is video ko SEO file wale tareeqe (Chrome extension) se dobara upload **na** karein, warna do videos ban jayengi.
""")

import re
p='_work/mkseo.py'; s=open(p).read()
def sub(a,b,new,incl_b=False):
    global s
    assert s.count(a)==1,(s.count(a),a); i=s.index(a); j=s.index(b,i)+(len(b) if incl_b else 0); s=s[:i]+new+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)

# description line + generated text
rep("data=o[o.index('## SEO data'):]","""a='Urdu mein sunne ke liye: settings, phir Audio track, phir Urdu.'
assert a in yt
yt=yt.replace(a,'Urdu ya Hindi mein sunne ke liye: settings, phir Audio track, phir apni zuban.')
data=o[o.index('## SEO data'):]""")
# user part
rep("1:00 · English · VIDEO ID: `KITCHEN-LOCK-EN-60`","1:00 · Upload in English · Languages added after it: Urdu, Hindi")
sub("| `Check` |","\n","| `Check` | sirf file ka naam milayega, kuch badlega nahi |")
sub("| `YouTube` | pehle","\n","| `YouTube` | file ka naam milayega, phir YouTube ka sab data aur settings (English) |")
sub("| `Urdu` | YouTube","\n","| `Languages` | YouTube upload ke baad Urdu **aur** Hindi dono: title, description, audio, subtitles |\n| `Urdu` ya `Hindi` | sirf wahi ek zuban |")
sub("| `Instagram` | pehle","\n","| `Instagram` | file ka naam aap se poochega, phir Instagram ka caption aur settings |")
rep("STOP aaye to video ghalat hai, file dobara chunein.","STOP aaye to file ka naam alag hai, sahi file chunein. Video ka naam badlein nahi.")
rep("| YouTube Urdu audio |","| YouTube audio, Urdu **aur** Hindi dono ke liye |")
rep("| YouTube Urdu subtitles |","| YouTube subtitles, Urdu **aur** Hindi dono ke liye |")
# rules
rep("When I write only `YouTube`, `Urdu`, `Instagram` or `Check`,","When I write only `YouTube`, `Languages`, `Urdu`, `Hindi`, `Instagram` or `Check`,")
rep("Until its result is MATCH, do not type, paste or change anything.","It compares the file name only. **Never play the video**, move its preview or compare pictures. Until the result is MATCH, do not type, paste or change anything.")
rep("10. After publishing on YouTube, ask me before you post and pin the comment.","10. After the YouTube upload is scheduled or published, ask me before you post and pin the comment. Then ask me whether to go on with `Languages`.")
sub("## VIDEO CHECK (before anything else)","## FINAL CHECK","""## VIDEO CHECK (before anything else)
Compare the file name only. Do not play the video.

**The file name must be exactly:**
```
{n}.mp4
```
1. **YouTube:** read the name beside **Filename**, under the small preview on the Details page. While the file is still uploading it may be shown at the top of the upload window. The title field does not count, because its text can be changed.
2. **Instagram** does not show the file name. Ask me once: "Which file did you choose?" and compare my answer.
3. Write one line:
   - **MATCH**: the name is the same, letter for letter. `.mp4` may be missing if the page hides it. Go on without waiting for me.
   - **STOP**: anything else, even a small difference. Show me both names, change nothing, and wait for me.
   - **NOT SURE**: no file name is shown. Say so and ask me. Do not guess, and do not play the video instead.

`She Locked The Kitchen Every Night.mp4`, without `English` at the end, is my old Urdu video: **STOP**.

""")
sub("3. Show me: VIDEO ID,","**the name","3. Show me: the file name, the result of the VIDEO CHECK, ")
# languages
sub("## 2. Urdu (on YouTube, after the upload)","## 3. Instagram Reels","""## 2. YouTube Languages: Urdu and Hindi (after the upload)
Page: https://studio.youtube.com

The video itself is uploaded in **English**. Urdu and Hindi are added to that same video in the **Languages** section. Never upload a second video for them.

| Language | Title and description | Audio | Subtitles |
|---|---|---|---|
| English | already there from section 1, do not touch | the sound of the video itself | already there |
| Urdu | Roman Urdu, from the blocks below | the audio file below | the subtitle file below |
| Hindi | **the same** Roman Urdu text as Urdu | **the same** audio file as Urdu | **the same** subtitle file as Urdu |

Best done while the video is scheduled and not public yet, because the English description already tells viewers about both languages.

**Before the first language**
1. Open **Content** in the left menu, click the video `She Locked The Kitchen On Her Mother-in-Law 🔒` and do the VIDEO CHECK on its Details page. If the video is not there, or two videos match, stop and tell me.
2. Check there that the video language is **English**. If it is not, tell me first.
3. Open **Languages** in the left menu and click the same video. If there is no Languages menu, or no **Add** beside **Dub**, stop and tell me: the channel may need YouTube's advanced features. Do not turn anything on yourself. Then offer me to remove the line "Urdu ya Hindi mein sunne ke liye..." from the English description.

**For each language** (`Languages` means Urdu first, then Hindi; `Urdu` or `Hindi` means only that one)
1. Look whether the language is already in the list. If it has a dub, title, description or subtitles, tell me what is there and ask before you delete or replace anything. An automatic dub has to be deleted before my own audio can be added.
2. Click **Add language** and choose the language: **Urdu** or **Hindi**.
3. **Title and description:** click **Add** and paste both blocks below exactly. They are in Roman Urdu on purpose, for Hindi too: do not translate them and do not turn them into Urdu or Hindi script.
4. **Dub:** click **Add**. Tell me the audio file name, wait for my `done`, then check the name on the page.
5. **Subtitles:** click **Add**, **Upload file**, **With timing**. Tell me the file name, wait for my `done`, then check the name.
6. Read the title and description on the page once more and correct what did not stick.
7. **Stop before Publish.** Show me a table: language, title, description, audio file, subtitle file. Publish only after my yes. My yes is for that language only.

The files have `Urdu` in their names. For Hindi that is correct: use the same files and do not stop because of the name.

{ur}

| File I choose, for Urdu and again for Hindi | Folder `dubs/ur` |
|---|---|
| Dub | `{n} - Urdu Audio.mp3` |
| Subtitles | `{n} - Urdu Subtitles.srt` |

**At the end** show me this table filled in:

| Language | Title and description | Audio | Subtitles | Published or processing |
|---|---|---|---|---|
| Urdu | | | | |
| Hindi | | | | |

---

""")
rep("The Urdu audio is for YouTube only.","The Urdu and Hindi audio is for YouTube only.")
open(p,'w').write(s)

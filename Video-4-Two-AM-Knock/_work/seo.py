import re,random,glob
OLD="He Climbed Her Wall Every Night"; T="He Knocks On Her Door At 2 AM"
u=f"dubs/ur/{T} - Urdu Title and Description.md"; ur=open(u).read()
ur=ur.replace("Khirki khuli rakhein aur sone se pehle angeethi bahar nikal dein.","Sone se pehle angeethi hamesha bahar nikal dein."); open(u,"w").write(ur)
SAFE="Never burn coal or wood in a closed room: carbon monoxide has no smell. Always take the stove outside before you sleep."
p=open("UPLOAD-PACK.md").read(); p=re.sub(r"Never burn coal or wood in a closed room:.*",SAFE,p); open("UPLOAD-PACK.md","w").write(p)
ub=re.findall(r"```\n(.*?)\n```",ur,re.S)
s=open(f"../Video-3-Widows-Wall/SEO-{OLD}.md").read()
def r(a,b,n=None):
    global s
    c=s.count(a); assert c and (n is None or c==n),(a[:60],c); s=s.replace(a,b)
def between(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i+len(a)); s=s[:i]+new+s[j:]
def block(sec,name,new):
    global s
    i=s.index(sec); k=f"**{name}**\n```\n"; i=s.index(k,i)+len(k); j=s.index("\n```",i); s=s[:i]+new.strip()+s[j:]
i=s.index("## SEO data"); tail=s[s.index("## After 48 hours"):]; s=s[:i]
r(OLD+" 🧱",T+" 🚪"); r(OLD,T); r("Video-3-Widows-Wall","Video-4-Two-AM-Knock"); r("Video 3 ·","Video 4 ·"); r("· 1:24 ·","· 1:32 ·")
r("and `The Man Who Was Her Mother.mp4` are other videos",f", `The Man Who Was Her Mother.mp4` and `{OLD}.mp4` are other videos"); r("English.mp4` ,","English.mp4`,")
block("## 1. YouTube","Description",f"""Every night at 2 AM, an old man knocks on his daughter-in-law's door. He never comes in. He only asks one question: are you awake?

The neighbors say he is mad, so she puts a bolt on the door. Then comes the coldest night of the year. He knocks again, and this time nobody answers.

A short animated emotional story with a twist, about family, grief and the people we judge too soon.

This is an original, fictional story written for this channel. Made with AI tools; the voices are AI voices.

Safety: {SAFE[0].lower()+SAFE[1:]}

Urdu ya Hindi mein sunne ke liye: settings, phir Audio track, phir apni zuban.

#emotionalstory #animatedstory #moralstory #urdukahani""")
block("## 1. YouTube","Tags","emotional story animated, sad story animated, story with a twist, moral story with a twist, suspense story, suspense story in english, moral story animated, moral story animated in english, old man story, old man story in english, father in law story, animated short story, village story, emotional kahani, emotional kahani urdu, sabaq amoz kahani, sabaq amoz kahani in urdu, urdu moral story")
block("## 1. YouTube","Pinned comment","""He knocked for 30 years and nobody asked him why. Kya aap ne pehle hi andaza laga liya tha? 👇

(An original story, written for this channel.)""")
block("## 2. YouTube","Title",ub[0]); block("## 2. YouTube","Description",ub[1])
block("## 3. Instagram","Caption","""Every night at 2 AM he knocks on her door and asks one question: are you awake? 🚪

The neighbors call him mad. She bolts the door.
Then, on the coldest night of the year, she cannot answer him.

Watch till the end to find out why he knocks.
Who in your family still checks on you at night? 👇 Send this to them.

(An original, fictional story.)

#emotionalstory #animatedstory #moralstory #familystory #urdukahani""")
between("2. The title or the caption must be about","3. Show me: the file name","2. The title or the caption must be about an old man who knocks on his daughter-in-law's door at night, and the thumbnail or cover must show the words `EVERY NIGHT HE ASKS` and `AWAKE?` with an old white-bearded man in a brown winter cap, his fist raised, a lantern in his other hand, and a woman in a yellow headscarf in a bright doorway (or, on Instagram without a cover upload, the old man at the door without words). The words \"true story\" must appear nowhere: this story is invented.\n")
between("| Related video |","| End screen",f"| Related video | my Short `{OLD} 🧱` if it is already public, otherwise none |\n")
random.seed(); a,b=f"16:{random.choice([x for x in range(31,60) if x!=38])}",f"22:{random.choice([x for x in range(1,60) if x!=52]):02d}"
r("**16:38**",f"**{a}**"); r("**22:52**",f"**{b}**")
s,n=re.subn(r"choose the frame at about 0:55 \([^|]*?\) \|","choose the frame at about 0:09 (the old man close at the door, speaking; this frame has no words on it) |",s); assert n==1
between("| Alt text |","| Captions","| Alt text | Animated story: an old man with a white beard and a lantern raises his fist to knock at night in the snow while a worried woman looks at him from a bright doorway |\n")
s+=f"""## SEO data (for me, not for the form)
Collected on 26 December 2026 on YouTube and Google without a sign-in, search box for the US and, for Urdu phrases, Pakistan. Six searches for Shorts: emotional story animated, father in law story, moral story animated, mysterious knock on door at night story, sabaq amoz kahani, carbon monoxide story. Then four searches for our own titles.

**Strongest Shorts for these searches**

| Title | Views | Length | Date |
|---|---|---|---|
| Emotional Story of a Child and Durga Maa's Love | 19,304,004 | 0:20 | 2024-09-30 |
| Big Elephant, Tiny Ants | 18,507,044 | 0:46 | 2026-10-01 |
| The Fox and The Goat, Story in English | 2,952,461 | 0:48 | 2025-07-11 |
| After my father-in-law's funeral, my jobless wife inherited $500M | 177,425 | 2:59 | 2026-10-23 |
| If someone knocks on your door at night, Analog Horror | 103,777 | 1:04 | 2025-10-25 |

**Watched this month**

| Title | Views | Length | Date |
|---|---|---|---|
| Meghalaya Living Root Bridge, Emotional Cartoon Story | 1,153,793 | 0:29 | 2026-12-17 |
| Father-In-Law Stormed Our Anniversary Dinner | 40,444 | 2:47 | 2026-12-22 |
| She Asked to Borrow Money and Her Father-in-Law Walked Away | 39,761 | 0:55 | 2026-12-23 |
| My FATHER IN LAW charged only me to use the SPLITTER | 26,324 | 2:38 | 2026-12-24 |
| It Wasn't a Murder, It was Carbon Monoxide | 13,873 | 0:37 | 2026-12-24 |

The Puppy Who Waited Every Day, an emotional animated story of 1:17 from 2026-11-27, has 247,940 views: the closest in kind and length to ours.

**What this means:** the big numbers belong to stories for small children. Emotional animated stories for everybody and family drama around a father-in-law also find viewers this month. Knocks at 2 or 3 AM are nearly always horror or story-time clips, and the new ones the search showed have about 2,000 views or fewer. So the hook is known, but a warm ending is not what people expect: that is our difference. Viewers will come from the feed, not from search.

**Search suggestions used:** emotional story animated, sad story animated, story with a twist, moral story with a twist, suspense story in english, moral story animated in english, old man story in english, father in law story, emotional kahani urdu, sabaq amoz kahani in urdu, urdu moral story. **Avoided:** "father in law and daughter in law relationship" and "sasur bahu ki kahani", because the suggestions there are love affairs, crime shows and dance songs; "knocking on door at night", because it is horror; everything for kids; "carbon monoxide", because it gives the ending away (it stands only in the safety line at the bottom of the description); "sachi kahani", because the story is invented.

**Why this title:** a person, an hour and a question that stays open, 29 characters and an emoji. No video with the same title came up. The nearest are `Every night at 2am someone knocks on her door` (170 views) and `He Knocked Every Night at 3 A.M. Then She Found Out Why` (1.7 thousand views, a few hours old). **Backup title:** `Nobody Knew Why He Knocked 🚪`. Switch to it if, after 48 hours, "Viewed" is clearly below the channel's other Shorts. `He Asks One Question Every Night` is not the backup, because several small Shorts already use almost those words.

**Not checked:** TikTok, Facebook and Instagram (the Instagram text is built on the YouTube findings), and how many people search each phrase.

**Sources:** none for the story, it is invented. The safety line (carbon monoxide from burning coal or wood has no smell) agrees with the search results of Iredell County, NC (.gov), and Red Feather Development Group on Google; the pages themselves were not opened.

"""+tail
open(f"SEO-{T}.md","w").write(s); print(a,b)

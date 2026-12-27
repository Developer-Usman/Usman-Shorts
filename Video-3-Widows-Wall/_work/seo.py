import re, json, random
old=open("../Video-2-Muthu-Master/SEO-The Man Who Was Her Mother.md").read()
s=old
def r(a,b,n=None):
    global s
    c=s.count(a); assert c and (n is None or c==n),(a[:60],c); s=s.replace(a,b)
def between(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i+len(a)); s=s[:i]+new+s[j:]
T="He Climbed Her Wall Every Night"
# text blocks first
def block(sec,name,new):
    global s
    i=s.index(sec); i=s.index(f"**{name}**\n```\n",i)+len(f"**{name}**\n```\n"); j=s.index("\n```",i); s=s[:i]+new.strip()+s[j:]
ur=open(f"dubs/ur/{T} - Urdu Title and Description.md").read()
ub=re.findall(r"```\n(.*?)\n```",ur,re.S)
block("## 1. YouTube","Title",T+" 🧱")
block("## 1. YouTube","Description","""Every night a man drops into a widow's yard. Every morning he leaves with dirt on his hands, and the whole lane calls him a thief.

The widow says nothing. She only leaves a lamp burning on her step.

So one night the neighbors wait in the dark with sticks. They grab him, and something heavy falls from his shawl. It isn't gold.

A short animated moral story about guilt, forgiveness and telling the truth.

This is an original, fictional story written for this channel. Made with AI tools; the voices are AI voices.

Urdu ya Hindi mein sunne ke liye: settings, phir Audio track, phir apni zuban.

#moralstory #emotionalstory #animatedstory #urdukahani""")
block("## 1. YouTube","Tags","moral story animated, moral story animated in english, moral story, emotional story animated, sad story animated, widow story, thief moral story, repentance story, forgiveness story, story with a twist, animated short story, village story, moral story in urdu, urdu moral story, sabaq amoz kahani, sabaq amoz kahani in urdu, chor ki kahani, ek bewa ki kahani")
block("## 1. YouTube","Pinned comment","""She knew for 37 nights and said nothing. Aap hotay to maaf kar dete? 👇

(An original story, written for this channel.)""")
block("## 2. YouTube","Title",ub[0]); block("## 2. YouTube","Description",ub[1])
block("## 3. Instagram","Caption","""Every night he climbed into a widow's yard. The whole lane called him a thief. 🧱

She said nothing. She only left a lamp burning for him.
Then the neighbors caught him, and what fell from his shawl was not gold.

Watch till the end: she had known since the third night.
Could you forgive him? 👇 Send this to someone who finds it hard to say sorry.

(An original, fictional story.)

#moralstory #emotionalstory #animatedstory #forgiveness #urdukahani""")
# names and checks
r("The Man Who Was Her Mother 🧔",T+" 🧱"); r("The Man Who Was Her Mother",T); r("Video-2-Muthu-Master","Video-3-Widows-Wall"); r("Video 2 ·","Video 3 ·")
r("and `She Locked The Kitchen Every Night English.mp4` is another video: **STOP** for both.","and `She Locked The Kitchen Every Night English.mp4` and `The Man Who Was Her Mother.mp4` are other videos: **STOP** for all of them.")
between("2. The title or the caption must be about","3. Show me: the file name","2. The title or the caption must be about a man who climbs a widow's wall every night, and the thumbnail or cover must show the words `SHE LET HIM STEAL?` with a black-haired man in a brown shawl holding a red brick and a woman with a small lamp behind a wall. The words \"true story\" must appear nowhere: this story is invented.\n")
r("| Playlist | True Stories (create it if it is missing) |","| Playlist | Moral Stories (create it if it is missing). Not the True Stories playlist |")
between("| Related video |","| End screen","| Related video | my Short `The Man Who Was Her Mother 🧔` if it is already public, otherwise none |\n")
a,b=f"16:{random.randint(31,59)}",f"22:{random.randint(1,59):02d}"
between("1. Pick a **random minute","2. Take the next day",f"1. The random minute for this video is **{a}** for `YouTube` and **{b}** for `YouTube Tier 1`. If one of my other videos is already scheduled in the same window on that day, take the next free day.\n")
r("at a random time inside the window in UPLOAD TIME below. Tell me the date and time you chose.","at the minute given in UPLOAD TIME below. Tell me the date and time you chose.")
r("such as every 15 minutes, pick a random step inside the window","such as every 15 minutes, take the nearest step inside the window")
w=json.load(open("words.json")); w=w if isinstance(w,list) else w.get("words",w)
tx=[(x.get("word") or x.get("text") or x.get("w"),x.get("start",x.get("s"))) for x in w]
t=[tx[i][1] for i in range(len(tx)-2) if tx[i][0].lower()=="widow" and tx[i+1][0].lower()=="steps"][0]
f=int(t)+2
r("choose the frame at 0:05 (the big shadow of a mother with a baby)",f"choose the frame at about 0:{f} (the widow steps between the sticks with her lamp)")
between("| Alt text |","| Captions","| Alt text | Animated moral story: a man in a brown shawl holds a red brick at night while a widow with a small oil lamp watches him from behind a wall |\n")
i=s.index("## SEO data"); j=s.index("## After 48 hours")
s=s[:i]+f"""## SEO data (for me, not for the form)
Collected on 26 December 2026 on YouTube and Google without a sign-in, search box for Pakistan and the US. Six searches: moral story animated, widow story, thief moral story, emotional story animated, sabaq amoz kahani, urdu moral story.

**Strongest Shorts for these searches**

| Title | Views | Length | Date |
|---|---|---|---|
| The Parrot and the Mango Tree, Heart Touching Moral Story | 46,839,046 | 0:47 | 2025-10-17 |
| Emotional Story of a Child and Durga Maa's Love | 19,303,938 | 0:20 | 2024-09-30 |
| Big Elephant, Tiny Ants | 18,506,832 | 0:46 | 2026-10-01 |
| The Fox and The Goat, Story in English | 2,952,421 | 0:48 | 2025-07-11 |
| Meghalaya Living Root Bridge, Emotional Cartoon Story | 1,152,206 | 0:29 | 2026-12-17 |

**Watched this month**

| Title | Views | Date |
|---|---|---|
| Meghalaya Living Root Bridge, Emotional Cartoon Story | 1,152,206 | 2026-12-17 |
| Fakhar Ne Zarooratmand Dost Ki Madad Ki (Islamic story for kids) | 410,539 | 2026-12-17 |
| A Kind Stranger Gives a Widowed Mother Hope Again | 22,585 | 2026-12-04 |
| The Widow Who Kept Getting Flowers From Her Husband | 22,327 | 2026-12-07 |
| A Widow's Painful Life in an Indian Village | 10,865 | 2026-12-21 |

**What this means:** moral stories reach millions, but nearly all the big ones are for small children, with animals. Widow stories found this month stay under 25,000 views, so the words widow and thief alone will not bring viewers from search. This story is for adults and lives from the feed: the first seconds and the title count most.

**Search suggestions used:** moral story animated, moral story animated in english, emotional story animated, sad story animated, widow story, repentance story, moral story in urdu, urdu moral story, sabaq amoz kahani in urdu, chor ki kahani, ek bewa ki kahani. **Avoided:** everything with "for kids", "bacchon", "cartoon" and "fairy tales", because this video is not made for kids, "islamic", because the story is not a religious one, and "sachi kahani", because it is invented.

**Why this title:** it asks for an answer without giving the brick away, and the search found no Short with the same title. That search does show Chinese dramas about wall-climbing lovers, so the thumbnail words `SHE LET HIM STEAL?` make clear that this is another kind of story. **Backup title:** `She Let The Thief Come Back 🪔`. Switch to it if, after 48 hours, "Viewed" is clearly below the channel's other Shorts.

**Not checked:** TikTok, Facebook and Instagram (the Instagram text is built on the YouTube findings), and how many people search each phrase. Google showed mostly church pages for stories about confession, nothing that fits.

**Sources:** none, the story is invented.

"""+s[j:]
open(f"SEO-{T}.md","w").write(s)
print(a,b,"cover 0:%d"%f, [l for l in s.splitlines() if re.search(r"muthu|petch|lungi|tamil|kitchen|mother",l,re.I)])

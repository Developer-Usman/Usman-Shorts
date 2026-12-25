import re
A="She Locked The Kitchen Every Night English";N="The Man Who Was Her Mother"
t=open(f"../Video-1-Kitchen-Lock-English/SEO-{A}.md").read()
def r(a,b,n=1):
    global t
    assert t.count(a)>=1,a[:60];t=t.replace(a,b)
r("`She Locked The Kitchen Every Night.mp4`, without `English` at the end, is my old Urdu video: **STOP**.","`TEST.mp4` is only a 3-shot test, and `"+"KITCHEN"+"` is another video: **STOP** for both.")
r(A,N);r("KITCHEN",A+".mp4")
r("She Locked The Kitchen On Her Mother-in-Law 🔒","The Man Who Was Her Mother 🧔")
r("Video 1 · ","Video 2 · ");r("· 1:00 ·","· 1:24 ·");r("Video-1-Kitchen-Lock-English","Video-2-Muthu-Master")
r("about the locked kitchen, and the thumbnail or cover must show the words `EVERY NIGHT` and `CRUEL?` with a crying woman holding a key","about a mother who lived as a man, and the thumbnail or cover must show the words `WHOSE SHADOW?` with an old grey-haired person in a white shirt and the shadow of a mother holding a baby")
def block(name,new,k=0):
    global t
    m=list(re.finditer(rf"^\*\*{name}\*\*\n```\n(.*?)\n```",t,re.M|re.S))[k]
    t=t[:m.start(1)]+new+t[m.end(1):]
block("Description","""Everyone at the tea shop called him Master. Almost nobody knew that he was a mother.

Petchiammal was 20 when her husband died, 15 days after the wedding. She was carrying his child. Men harassed her everywhere she worked, so she cut her hair, put on a shirt and a lungi, and became Muthu. She lived as a man for 36 years to raise her daughter in safety.

Then she grew old and needed help, and her disguise had worked too well.

A true story from Tamil Nadu, India, told to the press in 2022. Some reports say 30 years, others 36 or 37. Animated with AI; a few lines and scenes are dramatised. A July 2026 report says she now lives openly as a woman again.

Urdu ya Hindi mein sunne ke liye: settings, phir Audio track, phir apni zuban.

Sources: Tribune India, IBTimes, ETV Bharat, SheThePeople, The Logical Indian

#truestory #muthumaster #motherlove #emotionalstory""")
block("Tags","muthu master, petchiammal, petchiammal story, petchiammal to muthu master, muthu master story in hindi, muthu master tamil nadu, woman lived as man 36 years, woman lived as a man, mother sacrifice story, single mother story, emotional story real life story, true story, true story animation, real life story animated, animated story in english, sachi kahani, sachi kahaniyan in urdu, maa ki kahani")
block("Pinned comment","""She hid for her daughter for 36 years. Aap hotay to kya yeh raaz rakh paate? 👇

(True story, told to the press in 2022. A July 2026 report says she now lives openly as a woman again.)""")
u=open(f"dubs/ur/{N} - Urdu Title and Description.md").read();q=re.findall(r"```\n(.*?)\n```",u,re.S)
block("Title",q[0],1);block("Description",q[1],1)
block("Caption","""Everyone called him Master. Almost nobody knew he was a mother. 🧔

She was a widow at 20, carrying a child. Men harassed her everywhere she worked.
So she cut her hair, put on a shirt and became Muthu, for 36 years.

Watch till the end: her disguise worked too well.
Would you have kept the secret? 👇 Send this to someone who loves their mother.

(True story from Tamil Nadu, India. A few scenes are dramatised.)

#truestory #muthumaster #motherlove #emotionalstory #animatedstory""")
r("| Playlist | Moral Stories (create it if it is missing) |","| Playlist | True Stories (create it if it is missing) |")
r("| Related video | none |",f"| Related video | my Short about the locked kitchen (`She Locked The Kitchen On Her Mother-in-Law`) if it is already public, otherwise none |")
r("the frame at 0:42 (the two hands)","the frame at 0:05 (the big shadow of a mother with a baby)")
r("Animated story: a woman locks a kitchen door at night while her old mother-in-law watches","Animated true story: an old tea seller in a man's shirt stands before a wall that shows the shadow of a mother holding a baby")
i=t.index("## SEO data (for me");t=t[:i]+"""## SEO data (for me, not for the form)
Collected on 26 December 2026 on YouTube and Google without a sign-in, search box for Pakistan, India, Bangladesh and the US.

**The subject is hot and crowded.** One search round found 88 Shorts, not all of them about her. The strongest about her:

| Title | Views | Length | Date |
|---|---|---|---|
| This Woman Had To Dress Like a Man for 37 Years. Why? | 7,599,582 | 1:34 | 2026-09-10 |
| Indian Woman Pretended to Be a Man After Becoming a Young Widow | 1,967,250 | 0:22 | 2026-06-23 |
| India's Bravest Mother Who Lived 36 Years As A Man | 1,358,190 | 0:59 | 2026-12-02 |
| Petchiammal's Innocent story | 1,204,668 | 1:19 | 2026-12-12 |
| The Mother Who Became Muthu Master | 1,171,082 | 1:29 | 2026-09-10 |

**Watched this month, same subject**

| Title | Views | Date |
|---|---|---|
| India's Bravest Mother Who Lived 36 Years As A Man | 1,358,190 | 2026-12-02 |
| Petchiammal's Innocent story | 1,204,668 | 2026-12-12 |
| 37 saal tak mard bankar rahi (Hindi) | 41,676 | 2026-12-02 |
| Why a mother lived as a man for 37 years | 4,857 | 2026-12-23 |
| India's Bravest Mother: Petchiammal Lived 36 Years as a Man | 1,378 | 2026-12-05 |

So the story can pass a million views this month, but most copies stay small. What sets this one apart is the animation and the shadow idea.

**Search suggestions used:** muthu master, muthu master story in hindi, petchiammal to muthu master, petchiammal story, woman lived as man 36 years, emotional story real life story, sachi kahaniyan in urdu, maa ki kahani. **Avoided:** "woman disguised as man", because its suggestions are nearly all Chinese and Korean dramas.

**Why this title:** the strong titles above give the whole story away. This one is a contradiction that needs an answer, and no Short with this title came up. **Backup title:** `Why Did This Mother Live As A Man? 🧔`. Switch to it if, after 48 hours, "Viewed" is clearly below the channel's other Shorts; questions with "Why" lead this subject.

**Facts seen while searching:** 30, 36 and 37 years are all reported; video and texts say 36. The return to living as a woman comes from one source, The Logical Indian (28 July 2026, page read again today). Google's summary says the opposite, probably from older reports.

**Not checked:** TikTok, Facebook and Instagram (the Instagram text is built on the YouTube findings), and how many people search each phrase.

**Sources:** https://www.tribuneindia.com/news/trending/woman-lives-in-the-guise-man-for-36-years-to-raise-her-daughter-after-passing-away-of-her-husband-395105 · https://www.ibtimes.com/woman-disguises-self-man-36-years-safely-raise-daughter-alone-3508568 · https://etvbharat.com/english/bharat/mother-becomes-tomboy-to-her-daugher-after-husbands-death/na20220511184222027027298 · https://www.shethepeople.tv/news/tamil-nadu-woman-guises-as-man-for-daughter-muthu/ · https://thelogicalindian.com/pechiyammal-lived-as-a-man-for/

## After 48 hours
| Number in YouTube Studio | Good | If lower |
|---|---|---|
| Viewed vs swiped away | same as or above the channel's other Shorts | change to the backup title |
| Average percentage viewed | same as or above the channel's other Shorts | note the second where viewers leave, for the next video |
"""
open(f"SEO-{N}.md","w").write(t)

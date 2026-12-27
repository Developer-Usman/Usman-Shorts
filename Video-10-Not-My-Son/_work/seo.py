import re,glob
N="Her Son Came Home. She Said It Wasn't Him"; O="The Bride Who Couldn't Hear"
t=open(f"../Video-9-Silent-Bride/SEO-{O}.md",encoding="utf-8").read()
def sub(a,b,n=1):
    global t
    assert t.count(a)>=1,a; t=t.replace(a,b)
def block(head,new,k=0):
    "replace the k-th code block that follows a **head** line"
    global t
    ms=list(re.finditer(re.escape(head)+r"\n```\n.*?\n```",t,re.S)); m=ms[k]
    t=t[:m.start()]+head+"\n```\n"+new.strip()+"\n```"+t[m.end():]
tags="fake son true story, imposter true story, missing son returns after years, missing son found, lost son found after years, mother knows her son, family secret true story, bihar real story, bihar ki real story, bihar crime story, true crime india, true crime story animated, indian true story, animated true story, bihar ki kahani, sachi kahani in urdu, sacchi kahani, khoya hua beta, nakli beta, maa ki kahani"
desc="""In 1977, a sixteen-year-old boy in Bihar, India, left for an exam and never came back. Four years later, a young beggar said he was that missing son.

The villagers believed him. The father, rich and nearly blind, kept him. But the mother looked for her son's old scar, and it wasn't there. She went to court. The stranger stayed, married and sold the family's land. Both parents died, and one daughter kept fighting. He refused a DNA test. In 2022, after forty-one years, a court found him guilty. Nobody has ever found the real son.

A short animated true story about a fake son and the mother who knew.

Animated with AI tools, with AI voices. The spoken lines are shortened English versions of reported words. Faces, rooms and some scenes are dramatised.

Urdu ya Hindi mein sunne ke liye: settings, phir Audio track, phir apni zuban.

Sources: BBC report (July 2022, Spanish edition), IANS, The National, TBS, Homegrown, Eastern Eye

#truestory #bihar #truecrime #animatedstory #sachikahani"""
ig="""Her missing son came home after four years. She looked at his head and said: this is not my son. 👁️

The whole village believed him.
The father kept him.
Only the mother saw that one scar was missing.

It took forty-one years to prove her right.
Who would you have believed? 👇 Send this to someone whose mother always knows.

(A true story from Bihar, India, 1977 to 2022. Some moments are dramatised.)

#truestory #bihar #truecrime #animatedstory #sachikahani"""
ud=open(f"dubs/ur/{N} - Urdu Title and Description.md",encoding="utf-8").read(); ub=re.findall(r"```\n(.*?)\n```",ud,re.S)
pin=re.search(r"## Pinned comment\n```\n(.*?)\n```",open("UPLOAD-PACK.md",encoding="utf-8").read(),re.S)[1]
block("**Title**",N+" 👁️",0); block("**Title**",ub[0],1)
block("**Description**",desc,0); block("**Description**",ub[1],1)
block("**Tags**",tags); block("**Pinned comment**",pin); block("**Caption**",ig)
sub("`He Set A Trap For His Wife.mp4` and `He Hugged His Brother After 74 Years.mp4` are other","`He Set A Trap For His Wife.mp4`, `He Hugged His Brother After 74 Years.mp4` and `@@.mp4` are other")
sub(f"{O} - thumbnail 2 (upload).jpg",f"{N} - thumbnail.jpg")
t=t.replace(O+" 👂",N+" 👁️").replace(O,N).replace("@@",O)
sub("Video 9 ·","Video 10 ·"); sub("· 1:37 ·","· 0:58 ·"); sub("Video-9-Silent-Bride","Video-10-Not-My-Son")
a=t.index("2. The title or the caption must be about"); b=t.index("3. Show me: the file name",a)
t=t[:a]+"""2. The title or the caption must be about a mother who says the man who came home is not her son, and the thumbnail or cover must show the words `WHERE IS THE` and `SCAR?` with two people: on the left an older woman in a cream headscarf and maroon dress, on the right a bearded young man in an orange shirt, with a finger pointing at the side of his head (or, on Instagram without a cover upload, @COVER@, without words). This is a **true** story, so the words "true story" in the description are correct. No text may name the people in the story.
"""+t[b:]
sub("| Playlist | Moral Stories (create it if it is missing). Not the True Stories playlist |","| Playlist | True Stories (create it if it is missing). Not the Moral Stories playlist |")
t=re.sub(r"\| Related video \|.*","| Related video | my Short `He Hugged His Brother After 74 Years 🤝` if it is already public (also a true story), else `She Let Her Train Leave On Purpose 🚉` if that is public, otherwise none |",t)
sub("**17:06**","**17:17**"); sub("**22:19**","**22:46**")
t=re.sub(r"If no upload is offered, choose the frame at about.*?\|","If no upload is offered, choose the frame at about @FRAME@ |",t)
t=re.sub(r"\| Alt text \|.*","| Alt text | Animated story: an older woman in a cream headscarf looks worried at a bearded young man in an orange shirt, while a finger points at the side of his head where a scar should be |",t)
t=t[:t.index("## SEO data (for me")]+"""## SEO data (for me, not for the form)
Collected on 27 December 2026 on YouTube and Google; search box for the US and, for "kahani" phrases, India and Pakistan. The browser was signed in to YouTube, so the order of results may be a little personal. Shorts were read for all time and for new uploads. View counts are as shown that day.

**The same case (all long videos; no Short about it came up)**

| Title | Views | Age | Length |
|---|---|---|---|
| EP 1058: 41 saal tak wo naqli beta bankar ghar mein raha (title in Hindi script) | 1.65 million | 4 years | 24:10 |
| For 41 years he lived a luxurious life as a fake son in the house | 433 | 1 year | 20:56 |
| A Fake Son, A 41-Year Deception | 12 | 3 months | 9:25 |
| Maa kehti rahi ye mera beta nahi hai (title in Hindi script) | 4 | 6 hours | 15:36 |

**Shorts with a similar idea**

| Title | Views | Age or date |
|---|---|---|
| Father Finds His Kidnapped Son After 24 Years | 7.66 million | January 2026 |
| Dad Found Kidnapped Son After 24-Year Search | 821 thousand | May 2024 |
| Mom Said "You're Not My Son", Then He Found The Papers | 32 thousand | 2 months |
| The IMPOSTER Who Pretended to Be Their MISSING Son! | 1.5 thousand | 3 months |
| He Convinced a Family Their Missing Son Came Back | 1.2 thousand | September 2026 |
| Police Returned Her Missing Son, But She Said It Wasn't Him, Part 1 | 639 | 2 months |

**New this month**

| Title | Views | Date |
|---|---|---|
| Never Look Under His Bed (animation) | 291 thousand | 18 December |
| Help bring this missing son back home | 80 thousand | 27 December |
| He Came Home From War. His Ghost Wife Waited For Him | 33 thousand | 19 December |
| In This Town, Every Movie Is a True Story… Then I Saw Mine (animation) | 17 thousand | 22 December |
| A Chinese Mother Searched 32 Years for Her Kidnapped Son | 15 thousand | 25 December |
| Why couldn't this mother touch her own son for 12 years? | 12 thousand | 26 December |

**What this means:** a lost son who comes home is very strong, and a long Hindi video shows that this case interests people. The Shorts told from the impostor's side ("He pretended to be their missing son") stay small. This month's titles also work with two short sentences and a homecoming ("He Came Home From War. His Ghost Wife Waited For Him"). So the title keeps the mother and the homecoming in front, and the fake son is in the description and tags.

**Search suggestions used:** fake son true story, imposter true story, missing son returns after years, missing son found, lost son found after years, mother knows her son, family secret true story, bihar real story, bihar ki real story, bihar crime story, true crime india, true crime story animated, indian true story, animated true story, bihar ki kahani, sachi kahani in urdu, sacchi kahani, khoya hua beta, maa ki kahani. "Nakli beta" is not a suggestion of its own (the box offers "nakli beti" dramas), but it is what the story is called in Hindi. **Avoided:** "impostor challenge" and "impostor" alone, because they bring up a song game and Among Us; "not my son", because it brings up a Michael Jackson song; "khakee bihar chapter", because that is a web series.

**Why this title:** the mother's answer contradicts the good news in the first half, and the thumbnail asks the next question, WHERE IS THE SCAR? **Backup title:** `He Was Someone Else's Son For 41 Years 🎭`. Switch to it if, after 48 hours, "Viewed" is clearly below the channel's other Shorts.

**Facts:** the Google results (BBC, Saudi Gazette, Daily Mail) agree with the script on 41 years and the conviction in April 2022; only their search previews were read. The people are not named on purpose.

**Not checked:** the English BBC article (the browser did not open it), the TikTok, Facebook and Instagram sites (the Instagram text is built on the YouTube findings), and how many people search each phrase.

**Sources:** in `UPLOAD-PACK.md`, with links.

"""+t[t.index("## After 48 hours"):]
t=t.replace("@COVER@","the same older woman close, hands together, villagers behind her").replace("@FRAME@","0:04 (the older woman close, eyes open, hands together, villagers behind her; this frame has no words on it)")
open(f"SEO-{N}.md","w",encoding="utf-8").write(t)

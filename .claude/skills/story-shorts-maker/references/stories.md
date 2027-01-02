# Finding and building stories people stop for

Contents: what the data says, the six story engines, the pick test, the crowd check, the beat plan, lines that work, platforms, output format.

## What the data says (checked 2026-12-19)

This is background. Today's numbers from `references/trends.md` come first, and win where the two disagree.

Read this as a guide, not a law: channels are few, older videos had more time to collect views, and TikTok and Facebook show almost nothing without a login, so their rules come from official posts and studies rather than from watching hits.

| Where | Hit | Views | What carries it |
|---|---|---|---|
| YouTube, Zelva | boy avenges his father, becomes a mascot | 3.4M | injustice, countdown, ironic ending |
| YouTube, Zelva | condemned man feeds his executioners' dogs | 2.5M | impossible trap, clever way out |
| YouTube, Zelva | shopkeeper and the bottle of gold | 1.9M | a secret object, then the trick explained |
| YouTube, Zelva | principal faces a gunman | 1.2M | one ordinary person, huge courage |
| YouTube, Zelva | farmer plants flowers for his blind wife | 0.8M | love shown through work |
| YouTube and Instagram, Ricks Clips | jar that warned an empire; gaps in a railroad; sailors' oil | 36M, 35M, 18M | everyone laughs at an odd choice, then he is proved right |
| YouTube, another channel | six prisoners save their guard | 9M | people we judge do the right thing |
| YouTube, LoreKonnect | spy who kept the lights off | 4.4M | one strange detail as a question |
| Instagram, popular page | cashiers who win the lottery; stay-or-leave heist | 14.4M, 3.8M | secret trick, viewer must choose |

Lessons:
1. **The situation sells, not the fame.** Nobody needs to know the person, the country or the date. On Zelva, stories that need a period explained first (a royal affair, Newton's shares, an ancient spy) sit around 170-180K, while situations anyone grasps in one second reach millions.
2. **Highest like rates on Zelva come from justice and sacrifice** (6-8% of views: the town bully, the boy avenger, the driver who burned); money stories get views but few likes (about 2%).
3. **Copying a hit fails.** Another channel used the exact title and story of an 11M Ricks Clips video and had 367 views. Borrow the engine, never the story.
4. **Strong emotions get shared.** In a study of nearly 7,000 news articles, awe, anger and anxiety spread; plain sadness did not (Berger and Milkman, 2012). So a sad story needs a turn into awe, justice or hope.

## Six story engines

| Engine | Shape | Feeling |
|---|---|---|
| **They laughed** | odd choice -> mocked -> disaster or proof -> he was right | satisfaction |
| **Impossible trap** | no way out -> clever or brutal trick -> escape | tension, relief |
| **Justice** | cruel wrong -> law fails -> ordinary person settles it | anger, release |
| **One against many** | danger -> could walk away -> doesn't | awe |
| **Love through work** | loss -> years of quiet effort -> the reveal | warmth |
| **Wrong about them** | we judge someone, an animal, an enemy -> they surprise us | surprise, hope |

In any list of five, use at least three engines, weighted towards the ones winning in today's data, and vary country, century and who the hero is. Include places the user's viewers know (South Asia, the Middle East) when the story is strong enough.

## The pick test

Score 0-2 each. Keep a story at 12 or more out of 16, with nothing at 0 in the first four. Score honestly: if every story gets 15, the test is not working.

1. **One-second grasp:** does a 12-year-old or a grandmother in any country get the stakes from sentence one?
2. **Stakes:** life, freedom, family, love, dignity. Not reputation or statistics.
3. **Want:** one person wants one clear thing, and something strong is in the way.
4. **Ending:** a true last fact that changes how the beginning looks.
5. **Escalation:** at least three steps, each worse or closer, ideally countable.
6. **Picture:** at least six different striking images, and one object or visual sign to remember.
7. **Retelling:** would someone say "you won't believe this" at dinner? Does it split opinion or make people tag someone?
8. **Makeable:** few main characters (1-3), and image generation will accept it: no gore, no abuse, no hurt children in close-up.

**Dark real people.** If the main person did serious harm outside the story, say so to the user with the source, leave it out of the video, draw the person cold rather than charming, and use no admiring words in title, description or comment (video 2, Mr Brown).

Throw out: the plot, script or title of another channel's video (a true event seen there may be told from our own sources, `trends.md` section 4); stories already in the Shorts folder; unverifiable internet legends; recent private victims; ongoing court cases; stories whose only point is a death; religious or political provocation. If a story has been retold a lot, keep it only with a detail or angle others miss, and say so.

## The crowd check

Do this before fact-checking. On 2026-12-19 the obvious ideas (the slave who stole a warship, the spy with 27 fake agents, the soldier bear, the Japanese mayor's wall) each had dozens of near-identical AI Shorts uploaded that same week, most with under 2,000 views. Any AI asked for stories gives these first.

Run `scripts/crowd_check.js` in the built-in browser on youtube.com. It shows, among the top 20 Shorts for a story, how many are from the last month and the biggest hit.

| Result | Meaning |
|---|---|
| 0-5 recent, top under about 300K | **Open.** Best choice. |
| 6-12 recent, or an older hit | **Busy.** Only with an angle or fact the others miss. Say so. |
| 13 or more recent, or a multi-million hit in the last 6 months | **Burnt.** Drop it. |

A name search always finds something, so some old videos are normal. An open story has usually been told, but never told well in this format.

Where open stories hide: local newspaper archives and obituaries, bravery medal citations, court cases, museum and archive blogs, news features from 5-20 years ago that were big for a week, and stories known in one language or country only. Search in the local language too.

## Beat plan (60-105 seconds, 150-240 words)

| Time | Beat |
|---|---|
| 0-3 s | **The strange moment, already happening.** One person, one action, one thing that makes no sense. |
| 3-12 s | Why it matters: what he loses if it fails. Place and year in half a sentence, or later. |
| 12-30 s | The obstacle, and people who doubt, laugh or threaten. First spoken line. |
| 30-60 s | Three rising steps. Use a count: "Two down, four to go", "Day six." |
| 60-80 s | Lowest point, then the act. Second spoken line. |
| 80-95 s | Payoff, short sentences. |
| last 5 s | The **twist fact**. Stop there. No moral, no "subscribe". In a moral story: one line that carries the lesson (`moral-stories.md`), never "the moral is". |

Every sentence either raises a question or answers one, and a new question opens before the last one closes. Test the links between beats: they should read "but" or "so", never "and then".

## Lines that work

Build openings from these shapes, with fresh words:
- Action that makes no sense: a man does X while everyone else does the opposite.
- Object with a secret: nobody knows what is in it, or why he keeps it.
- Verdict first: everyone thinks he is dead, mad or guilty.

Style: present tense, 5-12 words a sentence, everyday words, "he/she" before the name. Give the name late, or at the very end. Concrete numbers beat adjectives ("46 people are standing right there"). One dry joke if the story allows it. Endings: ironic fact, number, or the hero's own short line.

**True means true.** The big channels bend facts; we don't, because the label says true story. Invented dialogue is limited to what plausibly was said in a documented scene, and is listed as dramatised. If a famous detail is doubtful, leave it out or say "legend says".

Titles: under 50 characters, a person plus a contradiction ("He Paid To..."), never the answer. Check that the script really delivers it.

## Platforms

One master video works everywhere if it is over 60 and under 105 seconds.

| Platform | What matters for the story |
|---|---|
| YouTube Shorts | The first 1-2 seconds against the swipe. Up to 3 minutes allowed; the hits measured here ran 65-106 s. |
| TikTok | Creator Rewards needs original videos **over one minute**, and counts originality, play time, search value and engagement (TikTok newsroom). Put the searchable words in the caption: place, event, name. |
| Instagram Reels | One 2026 study put the best length at 45-60 s, so prefer the tight version of a story. Sharing in messages suits "Wrong about them" and "Love through work". |
| Facebook | Content you made yourself counts as original; reposts and small edits are pushed down (Meta, March 2026). Simple, emotional, family-friendly stories. Every fact clear with the sound off. |

Upload the clean master file to each platform, never a copy with another app's watermark.

When a fresh check shows something that contradicts this file, correct it here.

## Output of "create stories"

Save to `STORIES.md` in the Shorts folder (append; it is also the list of used ideas), and show the same in chat:

Open with **Taaza data (date)** in the format of `references/trends.md`, section 5. Then for each of 5 stories, in the user's language:
```
### 1. <English title + emoji>   Score 14/16 · <engine>
**Kahani:** the whole story in 5-7 lively sentences, ending included
**Pehla jumla (English):** "..."
**Aakhri jumla (English):** "..."
**Kyun chalegi:** one line
**Sabaq:** only for a moral story: the lesson in one plain sentence
**Topic / event:** the hot topic or event from the research that it comes from; for an event also the last useful day
**Abhi kya chal raha hai:** the recent hit whose pattern this follows, with views, age and outlier score or subscribers
**Bheer:** open or busy, with the numbers
**Sach:** what two opened sources confirm, what is disputed, with links
```
Before showing it, audit the list (`step-audits.md`, step 1). Mark the best one and write its **full English script** straight away, with speakers marked and word count, so there is something finished to react to. End by asking which number to produce.

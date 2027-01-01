# Research before every story list

Do all of this every time stories are asked for, also when the last list is only a day old: hits appear within days. Stories come **out of** this research: first what people are watching, then the topics, then the stories.

Contents: 1 the sources, 2 find the hot topics, 3 latest events, 4 from topic to story, 5 what to show.

## 1. The sources, in this order

| # | Source | What it answers |
|---|---|---|
| A | Studio **Research**: https://studio.youtube.com > Insights > Research | which Shorts beat their own channel's normal views |
| B | Studio **Overview** and **Audience** (same page, other tabs) | what our own viewers watch and where they live |
| C | **Shorts feed**: https://www.youtube.com/shorts | what YouTube is serving right now |
| D | `scripts/trend_check.js` on youtube.com | the fastest story Shorts of the last 45 days |
| E | **Google Trends** and the web | latest events and what people search |
| F | TikTok's trend list | extra, often empty |

Try A to E every time; "did not check" is not a result. If one fails, repeat it once, then name it with the reason in the source line (section 5). If everything fails, say so plainly and ask whether to continue on older data; never present old numbers as today's.

Use the built-in browser, in tabs of your own. A and B need the user's sign-in; if Studio shows a sign-in page, ask the user to sign in and do C to E meanwhile. Only read: change nothing in Studio, and like, comment on or subscribe to nothing.

### A. Studio Research
Set the viewport to 1400x1100 (`desktop` again at the end) and wait about 10 s: the page is empty at first. Read with `get_page_text`.

1. **Without a search**: the row "Shorts getting more views than usual" holds about 24 Shorts chosen for this channel's niche. Each has subscribers, outlier score, views and age. Look at the long videos' row too, for topics.
2. **5-7 searches**: two on what works on our channel (husband and wife, mother-in-law, family secret), two on true stories ("true story animated", "real life hero"), one on moral stories ("moral story animated", "sabaq amoz kahani", "karma story"), one on the event or topic found in E, one in Hindi or Roman Urdu. Set type **Shorts**, then **Publish date > Last 7 days**, or 30 days if little comes back. The menu opens slowly, sometimes after more than 5 s, and a click too early lands on a video: take a screenshot, click only when the menu is there, and check that the button now reads "Last 30 days" before using the results. Hover a strong hit for **More like this**.
3. Without a date filter old giants (1-3 years) are mixed in. They prove a topic lasts, not that it is hot.

**Outlier score** is how far a video beats its own channel's earlier videos: 5x is strong, 10x and more means the topic or story did it. Very new videos and tiny channels often have no score; then compare views with subscribers (350K views on 300 subscribers is a hit). "Watched by my viewers" is a filter YouTube describes but this channel did not have it on 2027-01-02; use it once it appears. Do not press "Analyse videos" or Ask Studio: reading the rows is enough.

### B. Our own channel
Overview: views of the last 48 hours per video. Audience: top countries, age, "Popular with different audiences", "What your audience watches". Content: how many stayed instead of swiping away. Our own hit counts more than a stranger's: it was measured on our viewers. The top country decides which Trends page is read first and which places and customs a story uses.

### C. Shorts feed
Front the tab, run `scripts/shorts_feed.js`, press Down 12 times 4 s apart, run it again. It returns views, views per day, age, likes and channel size. The feed is mixed (comedy, edits, ads): ignore ads and take **topics and feelings** from it, such as kindness, mothers, school, a famous building. It is personal to this account, so it is a hint and never proof on its own. It also adds to the account's watch history, so keep it to these 12.

### D. trend_check.js
Run it on a youtube.com page. Change some of the searches in `Q` each time and add the user's theme and the topics from A and E.

- **perDay** shows speed now. **views against subs** matters more: 1M views on a channel with 6,000 subscribers means the *story* did it.
- **likePct** shows love: 5% and more is strong here, 1-2% is curiosity only.
- The script can take longer than the browser tool's 45 s limit. That is not a failure: wait with the `wait` action and read the result, do not start it again.
- `empty` searches returned nothing; repeat once. `errors` above 10: run again.

### E. Google Trends and the web
- `https://trends.google.com/trending?geo=IN&hours=168`, then `geo=PK`, then `geo=US`. Order by our top countries in B. Most rows are sport, films, prices and exams: pick the two or three with a human story in them.
- 3-5 web searches with the month and year, see section 3.

### F. Others
`https://ads.tiktok.com/creative/creativeCenter/trends/hashtag?period=7&region=US`: signed out it shows only the top 3. Instagram and Facebook show almost nothing without a sign-in: say they were not checked.

## 2. Find the hot topics

Put everything together and write **5-8 topics**. A topic is a situation plus a feeling ("a son ashamed of his mother", "laughed at for his body, then proved right"), not a word like "family".

| Heat | Evidence (a working guide, not YouTube's own rule) |
|---|---|
| **Hot** | two or more hits from different channels, at most 14 days old, each at 10x or more, or with at least 10 times as many views as subscribers |
| **Rising** | one such hit, or several at 5x, or our own video doing far better than usual |
| **Lasting** | big for months, and still a fresh hit this month |
| **Drop** | only old hits, one giant channel, or hits that live on a celebrity, a film clip, music or a prank |

For the 5-8 best story hits, open the description or transcript far enough to know what happens, then note: **engine** (`stories.md`), the **hook** in one line, the **feeling**, and what several hits share: that is the pattern to use. Skip what is not our format: study tips, film clips, drama recaps, gaming.

## 3. Latest events

Look at the last 14 days and at the next 14: a video needs a day or more to make, so a day that is coming is worth more than one that has passed.

1. **Coming days**: festivals (check this year's date: Eid, Ramadan, Diwali, Holi and others move), national days, Mother's and Father's Day, exams, weddings season, winter, first or last day of a month or year, and anniversaries of true events. Our own "Nobody Wants Her On The 31st", public around 31 December, was the channel's fastest video (1.3M views in 48 hours): an original family story tied to that date. The date is a likely reason, not a proven one.
2. **News**: searches such as "<month year> rescued after", "reunited after years <country>", "stranger saved", "honest driver returned", "court frees man after years", once in Hindi or Urdu. Also Good News Network, Upworthy, The Better India and local papers. **Open the page and check the date**: search results for "January 2027" returned stories from a year earlier.
3. **Searched names** from Google Trends: ask what older true story is connected with it.

Three ways to use an event:

| Way | When |
|---|---|
| **Original story on the day** | a festival or date everyone knows. The event is the situation, the people are invented. |
| **Older true story behind the news** | a film, record, disaster or anniversary brings it back. Well sourced; usually the best. |
| **The event itself** | only if it is over, ended well, two reliable outlets confirm it, and the people spoke to the press themselves. |

Never: a death or crime of the last weeks, private victims, children in danger, running court cases, politics, religion against religion, rumours about celebrities, "viral video" scandals. They have thin sources and real people in pain, however high the search numbers are.

Give each event story a **last useful day**. If it cannot be public by then, leave it out.

## 4. From topic to story

Every story starts from a topic of section 2 or an event of section 3. Two kinds:

- **Original on a hot topic**: take the situation and feeling, and invent new people, place, object and twist. Never the hit's own plot, title or drawings: a copy of a hit got 367 views where the original had 11M. It is not called a true story anywhere.
- **True story found in the research**: what happened belongs to nobody, so a true story seen in a trending video may be told. But the video is only the tip, not the source: find two reliable sources of your own, write from those, use a different opening and a detail the video missed, and run the crowd check. Burnt stays burnt, and if the sources do not confirm the twist, drop it.

In a list of five (the same shares for longer lists):
- at least **3** follow a Hot or Rising topic;
- at least **1** uses a latest event or a day that is coming;
- at least **1** is a true story with two opened sources;
- at least **1** is a moral story built as `moral-stories.md` says, and its lesson is on a topic people watch now.

One story can fill two of these (a moral story on a hot topic, a true story on an anniversary). If nothing good enough was found for one, give a stronger story of another kind and say so in one line: a weak story is not added to fill a place. When the user asks for only true, only event or only moral stories, that wins.

High numbers do not excuse a weak story: the pick test, the crowd check and the sources still decide. When our own channel's numbers disagree with the rest of YouTube, follow our own for the best pick and use the others to try something new.

## 5. Show it

Start the list, in chat and in `STORIES.md`, in the user's language:

```
## Taaza data (YYYY-MM-DD)
**Dekha gaya:** Studio Research ✓ · Apna channel ✓ · Shorts feed ✓ · YouTube search ✓ · Google Trends IN, PK, US ✓ · Web ✓ · TikTok ✗ (wajah)

| Garam topic | Heat | Saboot (video, views, umar, outlier ya subs) | Log kyun dekh rahe hain |
|---|---|---|---|

| Event / din | Tareekh | Kis tarah istemal | Aakhri kaam ka din |
|---|---|---|---|

**Pattern:** one or two lines on what people like now
```

4-6 topics and 2-4 events, each with real numbers from today. A source gets ✓ only if it was opened in this run. Then the stories, as `stories.md` says.

## Snapshot 2027-01-02 (an example of the reading, not data for later lists)
| Topic | Heat | Evidence |
|---|---|---|
| Husband tests or hides something from his wife | Hot | He Hid a Whole Room From His Wife 615K, 4 days, 195 subs; For 6 Years, She Pretended to Be Asleep 1.2M, 8 days, >100x |
| Mocked or born different, then proved right (true) | Rising | He Was Born Without Hands And Feet 2M and The Tallest Woman 1M, both 2 days old but from one channel, 16.8K subs |
| Trapped for years in a strange place (true) | Rising | He Lived in an Airport for 18 Years 357K, 4 days, 337 subs, 30x |
| One strange thing done every night | Lasting | The Grandma Who Would Not Stop Knitting 2.2M, 1 month, 75x; The Prisoner Who Watered His Wall 4M, 2 months, 37x |

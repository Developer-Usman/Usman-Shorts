# Collecting the data

Collect it new on every run, also for a video that already has an SEO file: titles, hashtags and suggestions move within days. Never reuse numbers from an older file or from this page.

Use the built-in browser (load `mcp__Claude_Browser__*` tools if needed). About 10 minutes of work; stop when the choices are clear.

## YouTube (the most useful)
1. Open `https://www.youtube.com/@ZelvaStudio/shorts` or any YouTube page.
2. Check that the tab the script runs in really shows youtube.com and pass its `tabId`: with several tabs open it once ran on a Google page and returned nothing. Set `SEEDS` and `ABOUT` in `scripts/youtube_data.js` and run the whole script with `javascript_tool`. It returns:
   - `suggestions`: what the search box offers for each seed, best first. `null` means it did not load: run again once.
   - `shorts`: the most watched Shorts for these searches, with real views, length, date, category, tags and hashtags. `about: true` means the same subject.
   - `thisMonth`, `hashtagsThisMonth`: what was uploaded this month, most viewed first. This outweighs the all-time list: take title shapes and hashtags from here when they fit our video.
   - `tagCount`, `hashtagCount`: what several of them share. `found`: how many Shorts cover the same subject.
3. Read it like this: strongest same-subject title (do not repeat it), its age (a 1M video from this year means the subject works), words that return in the suggestions, suggestions that belong to something else (avoid those words alone), category used.

Reference channel, measured 2026-12-20 on four videos: category Entertainment, 13-31 tags, 3-4 hashtags in the description, descriptions of 290-1800 characters opening with the story, published between 06:30 and 13:00 Pacific time. Check again now and then.

4. For the wider picture run `scripts/trend_check.js` too (skip it if it ran today): the title shapes of the fastest story Shorts right now.

## Google
Open `https://www.google.com/search?q=<main phrase>+story&hl=en&gl=us` and read: "People also ask" (questions the description can answer), the words used for the subject, and whether the facts there disagree with our script. If they do, check before writing.

`https://trends.google.com/trending?geo=US&hours=168` lists what people search this week. Use a topic from it only if our story is really about it. The Trends *Explore* chart did not load in the built-in browser (2026-12-20).

## TikTok, Instagram, Facebook
Without a sign-in they show almost nothing: TikTok hashtag pages say "no videos" even for tags that exist, Instagram goes to its sign-in page, and `site:` searches on Google return unrelated pages. TikTok's own list, `https://ads.tiktok.com/creative/creativeCenter/trends/hashtag?period=7&region=US`, opens signed out but shows only the top 3: use one only if it truly fits. Try one page each; if it is blocked, use the YouTube findings for these platforms and say so in the file. Never report "no videos" from a signed-out TikTok page as a fact. If the user has signed in there in the built-in browser, look at the search suggestions and the top results for the main phrase.

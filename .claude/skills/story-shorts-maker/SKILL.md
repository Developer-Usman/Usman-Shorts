---
name: story-shorts-maker
description: "Make an animated true-story YouTube Short, from story idea to upload-ready MP4 with SEO: narrator plus character voices, captions, sound effects. Asks which platform makes the pictures (Google AI Flow, Codex/ChatGPT, Gemini, or Claude's own Remotion/three.js code), then which visual style, then does story, script, ElevenLabs sound, pictures, render, audit, thumbnail, upload pack, SEO, dubs and the YouTube upload. Use it whenever the user wants a new story Short or names a style (\"AhtyshamAfzal style me video banao\", \"Afzal style\"), says \"create stories\", \"viral topics\", \"nayi video banao\", \"script likho\", \"shot list banao\", \"Flow prompts banao\", \"clips daal diye\", \"final render karo\", \"audit karo\", \"thumbnail banao\", \"upload pack do\", \"startzelvaseo\", \"SEO karo\", \"upload settings do\", \"dub banao\", \"upload folder banao\", \"is video ko upload kro\", \"naya style add karo\" or \"ab kya karna hai\", reports a blocked Flow prompt, or wants changes to a video already in this pipeline, even if they name only one step."
---

# Story Shorts Maker

Produces a 60-105 second vertical Short (1080x1920, 24 fps): a true, original or moral story told by a narrator over 14-20 animated shots joined into long flowing camera moves. Most rules here exist because something went wrong once.

Reply in the language the user writes in (Roman Urdu for Roman Urdu). Scripts and image/video prompts stay in English unless asked otherwise.

## Start here

1. **New story or video?** Do step 0 first: ask for the platform, showing all steps that follow, then ask for the style, then check the setup. Nothing else before both answers, not even the trend search (unless the user asked only for research).
2. **Existing video?** Run `steps.py` in its folder: it shows what is done, what is now and what comes next. Continue there, on the platform and in the style of `platform.json`.
3. **Audit every step before the user gets its result**, fix what the audit finds, audit again, and only then deliver: `references/step-audits.md`. No step is exempt, and no reminder is needed.
4. Read the reference before doing a step; it holds the measured values and the mistakes to avoid.

| The user says | Step | Read first |
|---|---|---|
| first message about a new video, "create stories", "10 kahaniyan do" | 0 Platform and style, 1 Stories | `platforms.md`, `styles.md`, `trends.md`, `moral-stories.md`, then `stories.md` |
| "viral topics dekho", "trending research karo", "latest event par story do" | 1 Stories; only the research if no stories are wanted (then step 0 is not needed) | `trends.md` |
| "moral stories do", "sabaq wali kahani" | 0, then 1 Stories, all of them moral | `trends.md`, `moral-stories.md`, `stories.md` |
| "story 2 banao", "script likho" | 2 Script and facts (0 first if no platform or style is chosen) | `stories.md`, the style file |
| "script theek hai, aage barho" | 3 Voice | `elevenlabs.md` |
| "awaz theek hai" | 4 Pictures: animation question, shot list, test of 3 shots; 5 Sound | the platform's reference, below |
| "Shot 07 acha nahi", "Shot 07 block ho gaya", "naya prompt do" | 4 that shot | the platform's reference |
| "test clips daal diye", "Shot 03 check kro" | 6 Render (test), 7 Audit | `render.md`, `audit.md` |
| "test theek hai, baqi banao" | 4 the rest, then 6, 7, 8 without a stop if Claude animates | the platform's reference, `render.md`, `audit.md`, `thumbnail.md` |
| "clips daal diye, final render karo" | 6, 7, 8 without a stop | `render.md`, `audit.md`, `thumbnail.md` |
| "music thora tez", "shot 7 hata do" | 6 Changes | `render.md` |
| "audit karo", "reference jaisi hai ya nahi" | 7 Audit; "script ka audit", "SEO check karo" and the like: that step | `audit.md`, `step-audits.md` |
| "thumbnail banao", "upload pack do" | 8 Upload pack | `thumbnail.md` |
| "SEO karo", "SEO file bana do", "upload settings do", "startzelvaseo" | 9 SEO | `seo.md` |
| "dub banao", "Spanish audio banao", "dubs YouTube par lagani hain" | 10 Dubs | `dubbing.md` |
| "upload folder banao", "Drive ka folder do", "10:30 PM par schedule karo" (not yet uploaded) | 11 Upload folder | `upload.md` |
| "is video ko upload kro", "YouTube par laga do", "Drive par upload kro" | 12 Upload | `upload.md` |
| "naya style add karo", "is jaisa style banao", "kaunse styles hain" | Styles | `styles.md` |
| "ab kya karna hai", "kahan tak hua" | run `steps.py` | - |

**The order is fixed**: 0 Platform, then style, then setup, 1 Stories, 2 Script, 3 Voice, 4 Pictures and clips, 5 Music and effects, 6 Render, 7 Audit, 8 Upload pack, 9 SEO, 10 Dubs (only when asked, or when the user's standing rules want them), 11 Upload folder (always), 12 Upload (only when asked). If the user asks for a later step while an earlier one is missing, say which one is missing and do that first. Step 5 may run while images are being made.

**Stop for the user only here:** the platform; the style; choosing the story; approving the script; listening to the voice; who animates (`codex`, `gemini`); the test of the first 3 shots; the remaining clips, if the user makes them; the finished video; the upload (who does it, and the time). A missing login or a needed install also stops. Between these points keep going without asking.

**End every message at a stop with where we are**, in the user's language, four short lines:

> **Ho gaya:** Step 2, script aur fact check.
> **Audit:** pass. 1 cheez theek ki: title 54 huroof ka tha, ab 46.
> **Agla kaam:** Step 3, awaz ElevenLabs se. Is ke liye ElevenLabs connected hona chahiye.
> **Aap se chahiye:** script parh kar "theek hai" likhein.

Name in the line "Agla kaam" whatever the next step needs (a login, credits, a tool, time), so the user can prepare it.

## Fixed rules

- **Audited before delivered.** Stories, script, voice, pictures, test, sounds, final video, pack, thumbnail, SEO, dubs, upload folder and upload: measure, look, fix, measure again, record, then hand over (`references/step-audits.md`). Something that cannot be fixed is said first, never hidden under "ho gaya".

| Claude | User |
|---|---|
| Story ideas, fact check, script | Picks the story, approves the script |
| Voice, music and sound effects (ElevenLabs) | Listens and says what to change |
| Shot list and prompts; on `codex` and `gemini` also images and thumbnail, and the clips if the user wants that; on `code` all pictures | Looks at the test; on `google` makes images, clips and thumbnail in Flow |
| Cuts, captions, mix, render, audit, upload pack, SEO, audio dubs, upload folder; the upload too when asked | Listens to the result; uploads, or lets Claude do all of it |

- **One platform per video**, the one the user chose in step 0: `google`, `codex`, `gemini` or `code`. A limit, a failed login or a refusal never leads to another one, and it is not offered either: stop, report, continue later on the same one (`platforms.md`, "Never switch").
- **One style per video**, the one the user chose: `styles/<name>.md`. Its style line goes into every image prompt unchanged. All style files live in the folder `styles/`, one file each, and nothing about a single style is written anywhere else.
- **Ask before animating**: on `codex` and `gemini` the user decides whether Claude or another tool moves the images.
- **Flow is run by hand** by the user. Never take over the user's screen: Gemini runs in the built-in browser pane.
- **Set up only what is needed, when it is needed.** Check first, ask before installing, and let the user type every login.
- **ElevenLabs is for sound only**: voice, music, effects, dubs. Never use its image or video generation, even though the connector offers it.
- **Images use the user's allowance** on every platform. Do not draw one twice without a reason, and test 3 shots before making the rest.
- **Claude cannot hear.** Report measured levels, and ask the user to check voice, caption sync and balance by ear.
- **Every generation costs credits.** Never repeat a generation call to retry; check first whether it went through.
- **Finished files carry the video's title** in their name, never `FINAL` or `SEO` alone, so files of different videos cannot be mixed up.
- **True means true.** Only what the opened sources support, in the script, the pictures, the titles and the description.
- **Original.** Follow the techniques of the channel a style learns from (pacing, hooks, camera, look), never its drawings, characters, logo, scripts or a story retold from its video.
- **No gore.** Show deaths and injuries through silhouettes and reactions. That respects real victims, and it gets through the image tool's filters and YouTube's rules.

## The video folder

Each video has its own folder, `Video-N-Short-Name/`, in the user's Shorts folder:

```
platform.json      platform, style, who animates, clip lengths (steps.py)     step 0, 4
SCRIPT.md          titles, script, fact check, voice and flow IDs             step 2
voiceover.mp3      the voice; words.json: time of every spoken word           step 3
voice/ voice.json  narrator and character parts, before joining               step 3
FLOW-PROMPTS.md    google: character sheet + shots to paste into Flow         step 4
SHOTS.md           codex, gemini, code: shot list                                 step 4
images.json        codex, gemini: every image: file, prompt, references       step 4
remotion/          code: the Remotion project                                 step 4
animation.json     Claude animates: layers, camera, poses, effects            step 4
project.json       cuts, joins, music, effects, captions                      step 4, 6
images/            C1.png, s01-bg.png ...; shotNN.png stands in for a clip    step 4
clips/             shot01.mp4 ... from animate.py, Flow or the other tool     step 4
music.mp3  sfx/                                                               step 5
TEST.mp4           first 3 shots                                              step 6
<Title>.mp4        finished video (older folders: FINAL.mp4)                  step 6
AUDIT.md  _audit/  result of the last audit, frame sheets                     step 7
audits.json        which steps passed their audit, with what was fixed         all
UPLOAD-PACK.md     titles, thumbnail prompt, pinned comment, sources          step 8
SEO-<Title>.md, <Title> - subtitles-en.srt                                    step 9
dubs/<code>/       audio, subtitles and text in other languages               step 10
Drive-Upload/      package for the automatic upload, READY.txt, UPLOAD-GUIDE.md   step 11
```

The scripts are in this skill's `scripts/`; `<skill>` below is this skill's folder. Run them **from the video folder** with `<py>`, a Python that has numpy, pillow and imageio-ffmpeg; `platforms.md` says how to find or make it on a Mac and on Windows.

The Shorts folder is the project folder, and **everything this skill makes is saved inside it** (the user's rule): video folders, `STORIES.md`, downloads, transcripts, test renders. Scratch files go to `<video folder>/_work/`, nothing to Desktop, Downloads or a temp folder. `codex_image.py` also removes the copy Codex keeps under `~/.codex/generated_images`, only the one it just made.

## Step 0 - Platform, style and setup

**First the platform.** Read `references/platforms.md`. Ask which platform makes the pictures, and **show with the question all steps that follow, in order, for each platform** (the table is there):

1. **Google AI** (`google`): Claude writes the prompts, the user makes images and clips in Google Flow.
2. **Codex / ChatGPT** (`codex`): Claude makes the images with Codex.
3. **Gemini** (`gemini`): Claude makes the images on Gemini's website.
4. **Claude code** (`code`): Claude draws the video itself in Remotion and three.js, without AI images.

After the answer, show the chosen platform's steps once more as a numbered list.

**Then the style.** Read `references/styles.md`, run `steps.py styles`, and ask which one to use: **show every style it lists, each time, on every platform**, with "add a new style" as the last choice. Read the chosen file in `styles/`.

**Then the setup.** Run `<py> <skill>/scripts/steps.py check <platform>`, fix what is missing with the user, note both choices at the top of `STORIES.md`, and go on. When the video folder exists: `steps.py choose <platform>` and `steps.py style <name>` inside it.

## Step 1 - Stories ("create stories")

When the user types **create stories** (or asks for ideas in any words), ask only the platform and style questions of step 0, then create them without further questions. A number ("create 10 stories") or a theme ("create stories survival") changes the count or narrows the engine; the default is 5 mixed.

1. **Research first**, every time, following `references/trends.md`: YouTube Studio Research, our own channel, `scripts/trend_check.js`, Google Trends and the web. Out of it come 5-8 hot topics and the latest or coming events. The user wants stories on what people are watching right now, so do not think of stories before this is done.
2. Read `references/stories.md`: the six engines, the pick test and the output format. Note what is used already: the project folders and `STORIES.md` in the Shorts folder.
3. Think of 15-20 candidates, each from a hot topic or an event of step 1: originals on that topic, true stories found in the research, and moral stories (`references/moral-stories.md`). The shares for the final list are in `trends.md`, section 4. Score them, then run the crowd check from `stories.md` and drop the burnt ones. The first ideas that come to mind are the ones every AI channel posted this week, so go past them.
4. Open at least two sources for each survivor and check the hook, the key numbers and above all the twist. Drop the story if the twist does not hold.
5. Write the research summary (sources, topics, events), the stories and the full script of the best one, and save them.
6. Audit the list with `step_audit.py stories` and `step-audits.md`, fix it, then show it and ask which number to make.

## Step 2 - Script, then facts

Follow the beat plan in `references/stories.md`. Write 150-240 words, for 62-100 seconds at about 145 words a minute; a tight story beats a long one, but stay over 60 seconds. Include 2-3 very short lines spoken by characters, marked with who speaks. Historic quotes must come from a source; otherwise keep them to what the sources say happened, and note them as dramatised in `SCRIPT.md`.

- The first sentence is the most shocking moment, already happening: "A seventeen-year-old girl is falling through the sky." No introduction.
- Present tense, short sentences, each one drawable. Think in camera journeys: one or two sentences that share a place become one shot.
- A new turn every 2-3 sentences, then an emotional reversal near the end.
- Last line: a fact that changes how the opening looks; in a moral story, one line that carries the lesson without preaching (`moral-stories.md`). The question for viewers goes in the pinned comment.

**Fact-check before the voiceover.** Once the voice is recorded, fixing a wrong detail costs a new take, new timings and new cuts. Last time the check came after the render, and "swollen shut" turned out to be unsupported. Open at least two sources, check each number, date, name and injury, and correct the script. In `SCRIPT.md`, list what each source confirmed, where sources disagree, and what stayed unverified.

Make the video folder `Video-N-Short-Name/`, run `steps.py choose <platform>` and `steps.py style <name>` in it, save `SCRIPT.md` with 5 titles (a contradiction plus one emoji), audit it (`step_audit.py script`), then get the user's OK on the script.

## Step 3 - Voiceover and word times

First check that ElevenLabs answers and tell the user the credits (`platforms.md`, Setup). Read `references/elevenlabs.md`: it has the model, voice, tone tags, and how to get the file and its transcript. In short: split the script at the spoken lines, generate each part as one take, download, transcribe, then for each part:

```bash
<py> <skill>/scripts/clean_words.py voice/01.mp3 _work/transcript-01.json voice/01.json
```

It removes tone tags that leak into the transcript and warns when the transcript belongs to another take. For a longer pause inside a part, cut it with `split_voice.py`. Then list the parts in `voice.json` and run `join_voice.py`, which makes the final `voiceover.mp3` and `words.json` at matched loudness. Audit it (`step_audit.py voice`), then let the user listen before any picture is made.

## Step 4 - Pictures and clips

14-20 shots of 3-7 seconds, each a camera journey with acting in it, mostly joined by `flow` or `whip` rather than cuts. The VO lines together must be the whole script, in order. The format of the shot list is parsed, so follow the reference exactly.

| Platform | First | Shot list | Read |
|---|---|---|---|
| `google` | - | `FLOW-PROMPTS.md` | `flow-prompts.md` |
| `codex`, `gemini`, Claude animates | the animation question, `steps.py animate claude` | `SHOTS.md`, `images.json`, `animation.json` | `animation.md` |
| `code` | `code_video.py new` | `SHOTS.md`, `remotion/src/` | `code-video.md` and the kit's `STYLE.md` |
| `codex`, `gemini`, another tool | the animation question, `steps.py animate "<tool>" --clips <lengths>` | `SHOTS.md`, `images.json` | `other-tool.md` |

**4a. Animation question** (`codex`, `gemini`): ask it now, before any image, as worded in `platforms.md`.

**4b. Shot list**, then:

```bash
<py> <skill>/scripts/plan_cuts.py
```

It finds every cut from the spoken words, writes the times into the shot headings (and the clip length to pick, when a video tool makes the clips), creates `project.json` and prints each shot's length, joins and words per minute. Fix every CHECK line, and split shots it calls too long. Rerunning is safe: only timings change.

**4c. Test with shots 1-3 before the bulk.** Create `clips/` and `images/`.

- **google**: tell the user what to do in Flow: characters first, then the key images, then one clip per shot using its start **and** end image, 9:16, Veo 3.1 Fast, x1, 1080p if offered, saved as `clips/shot01.mp4` ... Put the list of shots needing 6 s or more at the top of `FLOW-PROMPTS.md`. Ask for the first 3 clips only. A clip longer than its shot is expected, because the render fits it.
- **codex**: `<py> <skill>/scripts/codex_image.py --batch images.json --only C1 C2 s01 s02 s03 --jobs 3` (with another tool: the names of those images).
- **gemini**: the same images with `gemini_image.py next`, `receive` and `take`, as in `animation.md`.
- **code**: `code_video.py new`, `sync`, write shots 1-3, `sheet`, then `render --first 3` in place of `measure.py clips` and `render.py` below (`code-video.md`).
- Look at every image before it is used. Then Claude animates with `<py> <skill>/scripts/animate.py 1 2 3`, or the user makes the 3 clips in their tool.

When the 3 clips exist:

```bash
<py> <skill>/scripts/measure.py clips
```
```bash
<py> <skill>/scripts/render.py --first 3
```

Then audit `TEST.mp4` (step 7), fix what it finds, show the user the test and stop. Music and effects that do not exist yet are left out of the test; make them (step 5) while the user looks at it.

**4d. The rest**, on the user's yes. Claude animates: run the same commands without `--only` and shot numbers, several shots at a time and in the background, then go on to step 6 without stopping. At an image limit, first finish everything that needs no new image, then report what is left and when it continues. The user makes the clips: give them the remaining shots and the phrase for the end, "clips daal diye, final render karo".

If a picture or clip is refused or wrong, rewrite its prompts as the reference says, keeping the same VO line and the same platform.

## Step 5 - Music and sound effects

Both are covered in `references/elevenlabs.md`. Music is one instrumental track a little longer than the video. For effects, go through the shot list and make 10-15 short sounds: ambience beds for each location, one specific sound per big action, plus a reusable whoosh, boom and heartbeat. Plan about 20 low hits or impacts a minute, placed on camera arrivals and reveals. Save them as `sfx/<name>.mp3`. When they are placed in `project.json`, audit them (`step_audit.py sound`) before the render.

## Step 6 - Render

Read `references/render.md` for the fields of `project.json`. On platform `code`, `code_video.py render` replaces points 1, 2 and 4, and the picture fields of `project.json` do nothing (`code-video.md`).

1. `render.py --check` lists missing clips, music and effects. For a missing shot, draw its images and run `animate.py <n>`, or ask the user for that clip.
2. `contact_sheet.py clips sheet.png --every 0.5`, then look at the sheet. Check that each clip matches its shot (users misname files). Note cut-off heads, floating vehicles, shots that stand still, show a different face, have a rough cut-out edge or odd artefacts. Clips by Claude: fix them in `animation.json` or `images.json`. Clips by the user: `in`, `parts`, `crop` or `pull` in `project.json`.
3. Fill `project.json`: the `sfx` list, `shake` for impacts, `grade` if colours are dull. Sensible levels and a worked example are in the reference.
4. `render.py`. It names the file after the title marked (best) in `SCRIPT.md`, without the emoji, so it is ready to upload; a `title` in `project.json` overrides it. It takes a few minutes, so run it in the background if the command limit is short.
5. Audit it (step 7) and fix what it finds.

Only then send the user the video with its location. Mention any weak shots that are left, and ask them to listen once.

**Changes later** ("music thora tez", "shot 7 hata do"): edit `project.json` and render again. Removing a shot without re-recording means its neighbour covers that line: merge the VO lines in the shot list, renumber the shots there, in `animation.json` if it exists, and the clip files, move each shot's settings and `sN` effect times in `project.json` to the new numbers, rerun `plan_cuts.py`, and, if Claude animates, make the clips whose length changed again with `animate.py <shots>`.

## Step 7 - Audit (after every test and every final render)

Read `references/audit.md` and follow it: run `step_audit.py final` (or `step_audit.py test`), which includes `audit.py`, look at every frame sheet, compare with the reference, fix, render and audit again until it matches. Write `AUDIT.md` and record the pass with `--ok`. The user also starts this with "audit karo".

## Step 8 - Upload pack

Save it as `UPLOAD-PACK.md` as soon as the final video passes the audit:

- 5 titles under 50 characters, a contradiction plus one emoji, best one marked. Nothing the script doesn't support.
- Thumbnail: always, without being asked, write one complete prompt with `references/thumbnail.md` (close to the reference in technique, never the same picture, words or lettering), make the image on the video's platform as `<Title> - thumbnail.png`, look at it, and send it with the finished video. On `google` the user makes it. On **every platform, `code` too**, give the user the complete prompt: in the pack and in the chat message with the finished video, so they can make another version in Gemini, ChatGPT or Flow.
- A pinned comment asking the viewer a question (the SEO file later holds the final wording).
- Sources, and which moments are dramatised.

Audit both before sending them: `step_audit.py pack` and `step_audit.py thumbnail`.

Description, tags, hashtags and settings do not belong in the pack: they come from step 9, and two versions lead to the wrong one being pasted. End the delivery message by telling the user to write "SEO karo".

## Step 9 - SEO and upload settings

When the user asks for SEO, a description or upload settings, follow `references/seo.md`; start without questions. In short: collect live data in the browser (`seo-data.md`), decide one final value per field (`seo-settings.md`), then write in the video folder:

1. `SEO-<Title>.md` in the format of `seo-template.md`, with every text and setting for YouTube, TikTok, Instagram and Facebook.
2. `<Title> - subtitles-en.srt` with `make_srt.py`.
3. Audit with `step_audit.py seo` (it runs `seo_check.py`) until nothing is left to fix, then record it.

The user attaches the SEO file to Claude in Chrome, types only `YouTube` (or another site), and uploads the video themselves. With the automatic upload (steps 11 and 12) the extension is not used for YouTube, only for the other sites.

## Step 10 - Dubs in other languages (only when asked)

When the user says "dub banao", "Spanish audio banao", "languages add karni hain" or similar, follow `references/dubbing.md`. It makes an audio file, subtitles and a translated title and description per language (default: Spanish, German, French, Portuguese, Japanese, Hindi), under the video's own music and effects, with `scripts/dub.py`. **Urdu** (one audio with several voices, for Urdu and Hindi) has its own way there, with `scripts/dub_voices.py`. Audio and text only, never a dubbed video. Audit with `step_audit.py dubs`. Always finish with `dub.py upload`: it writes `dubs/DUBS-<Video name>.md`, the file the user gives to the Claude Chrome extension to add the dubs on YouTube. After the SEO is done, offer it in one line with the credit cost.

## Step 11 - Upload folder (every video)

When SEO and the dubs the user wants are done, make the upload folder without being asked, following `references/upload.md`:

```bash
<py> <skill>/scripts/upload_folder.py --at "YYYY-MM-DD HH:MM"
```

It writes `Drive-Upload/` with everything the automatic upload needs and `UPLOAD-GUIDE.md` in Roman Urdu. Audit it with `step_audit.py upload`. Give the user the folder, the public time, and the choice: upload it themselves with the guide, or write "is video ko upload kro".

## Step 12 - Upload (only when the user asks)

Follow `references/upload.md`: Claude puts everything into Drive itself, the big video in parts (`split_video.py`), so the user drags nothing; then the script's run, then in Studio AI use, related video, playlist and audio tracks, and after it is public the pinned comment. Read back every value after saving, and never upload a video twice.

## Files in this skill

| Reference | Holds |
|---|---|
| `platforms.md` | the platform question, setup and logins, the no-switching rule, who animates |
| `trends.md` | the research before every story list: sources with links, hot topics, latest events, from topic to story |
| `stories.md` | engines, pick test, crowd check, beat plan, output format |
| `moral-stories.md` | moral stories: what works now, shapes, how to build the lesson, limits |
| `styles.md` | the style question, using a style, adding a new one |
| `elevenlabs.md` | voices, word times, music, effects |
| `flow-prompts.md` | google: format of `FLOW-PROMPTS.md`, prompt rules, blocked shots |
| `other-tool.md` | codex, gemini with clips from another video tool |
| `code-video.md` | platform code: kits, steps, maps, what differs from a kit's `STYLE.md` |
| `animation.md` | codex, gemini with Claude animating: `SHOTS.md`, `images.json`, `animation.json`: formats, prompt rules, camera and pose recipes |
| `render.md` | every field of `project.json`, levels |
| `step-audits.md` | the audit every step passes before the user gets it: the round, what to check per step, what the user sees |
| `audit.md` | the check after every render |
| `thumbnail.md` | thumbnail prompt and image |
| `seo.md` | step 9 from finding the video to handing over the file |
| `seo-data.md` | what to collect in the browser, and how |
| `seo-settings.md` | every upload setting per site |
| `seo-template.md` | exact format of the SEO file |
| `dubbing.md` | languages, voices, costs, how to add dubs in YouTube |
| `dub-upload-instructions.md` | text that `dub.py upload` puts into the extension file |
| `upload.md` | steps 11 and 12: the upload folder, Drive, YouTube Studio |

| Folder `styles/` | Holds |
|---|---|
| `ahtyshamafzal-old-paper-cartoon.md` | the only style since 2026-12-31 |
| `<name>.md` | every further style, one file each; `steps.py styles` lists them |
| `_TEMPLATE.md` | empty form for a new style |
| `../kits/<kit>/` | for platform code: full recipe `STYLE.md`, `reference.jpg`, working example `template/` |

| Script | Does | Step |
|---|---|---|
| `steps.py` | checks setup, lists styles, saves platform and style, shows done / now / next | all |
| `styles.py` | used by the others: reads and checks the style files | - |
| `trend_check.js`, `crowd_check.js` | run in the browser on youtube.com: what is hot, what is overused | 1 |
| `clean_words.py`, `split_voice.py`, `join_voice.py` | word times; cut a part at its pauses; one voice track from the parts | 3 |
| `plan_cuts.py` | cut times, makes `project.json` | 4 |
| `codex_image.py` | platform codex: draws one image or a whole `images.json`; removes the background of figures | 4, 8 |
| `code_video.py` | platform code: `new`, `sync`, `sheet`, `render`, `still`, `places` | 4, 6, 8 |
| `animate.py` | turns the images into `clips/shotNN.mp4`: layers, camera, poses, effects; `--frames` for another tool | 4 |
| `gemini_image.py` | platform gemini: next prompts, receives the images from the browser, puts them in place | 4, 8 |
| `fix_cutout.py` | every platform: removes green tint inside a figure, fills see-through windows | 4 |
| `derive_image.py` | only when the user asks: silhouettes, paper cut-outs, simple props and backdrops by code | 4 |
| `contact_sheet.py`, `measure.py` | look at clips; movement and colour of clips | 4, 6 |
| `render.py` | the video: `--check`, `--first 3`, or all | 6 |
| `step_audit.py` | the audit of every step: PASS, FIX, LOOK; `--ok` records it in `audits.json` | all |
| `audit.py` | PASS or FIX of a video against the style's targets, used by `step_audit.py` | 7 |
| `youtube_data.js` | run in the browser on youtube.com: suggestions, strongest Shorts, tags | 9 |
| `make_srt.py`, `seo_check.py` | English subtitles; checks the SEO file | 9 |
| `dub.py` | `lines`, `build <code>`, then `upload` | 10 |
| `dub_voices.py` | Urdu dub with several voices: `split <code>`, `build <code>` | 10 |
| `upload_folder.py` | `Drive-Upload/` for the automatic upload, with checks | 11 |
| `split_video.py`, `JoinParts.gs` | big video into Drive in parts; the second one runs in the user's Apps Script and joins them | 12 |
| `names.py` | used by the others: the file name from the title | - |

When something new goes wrong or a measured value changes, correct the reference it belongs to, in one place only.

# Rules for this folder (AhtyshamAfzal style story Shorts)

This is a Shorts folder for the skill `story-shorts-maker`, which is included in `.claude/skills/`. Use that copy when it is run from here: it has fixes for Linux and cloud sessions. Reply in simple Roman Urdu.

## First time on a computer
1. `python3 _tools/check.py` (Windows: `python`): must report 0 missing.
2. `python3 _tools/setup.py`: makes `.venv` and downloads the Remotion packages.
3. Check that the ElevenLabs connector answers (`account_get_usage`). It is needed for sound only.

`<py>` is `../.venv/bin/python` from a video folder (Windows: `..\.venv\Scripts\python.exe`), `<skill>` is `../.claude/skills/story-shorts-maker`.

## The user's rules
- Platform `code` (Remotion, drawn by Claude, no AI images), style `ahtyshamafzal-old-paper-cartoon`, unless the user says otherwise.
- **Every new Short is an English video only**, with English lip sync, plus an Urdu audio track for YouTube's Languages: same length and timing, with music and effects, and Urdu title, description and subtitles. No separate Urdu video. In YouTube's Languages add Urdu **and Hindi**: both get the same audio file and the same Roman Urdu title, description and subtitles. Do the dubbing step without being asked. Made with the skill's `dub_voices.py` (`references/dubbing.md`, first section).
- Urdu text for viewers is in **Roman Urdu**, never in Urdu script. The voice prompts for ElevenLabs may use Urdu script.
- In the SEO file for the Chrome extension, the video check compares only the file name; it never plays the video.
- Upload times, Pakistan time, a random minute inside the window, different for each video: Pakistan/India/Bangladesh 16:30 to 17:30 (command `YouTube`), Tier 1 (America, UK, Canada) 22:00 to 23:30 (command `YouTube Tier 1`). Put both in every SEO file.
- With every finished video give the thumbnail **and its complete AI image prompt**, in `UPLOAD-PACK.md` and in the chat message, also when the thumbnail is drawn in code. Example: `Video-2-Muthu-Master/UPLOAD-PACK.md`.
- Every finished video also gets the upload folder `Drive-Upload/` (skill step 11, `upload_folder.py`), without being asked. The user uploads it, or says "is video ko upload kro" and Claude does all of it, putting the folder and the video into Drive too: never ask the user to drag files (step 12, `references/upload.md`). Never upload without being told to, and never twice.
- When a rule, the skill or a preference changes, ask the user at the end whether to update the GitHub repo. Push only after the yes.
- Main title and description: simple English. The audience is Pakistan, India and Bangladesh first.
- No captions on the picture. About one picture per phrase (0.8 to 2 s). Night scenes lit by lamps. Channel length is 41 to 80 s.
- Every story list starts with the research in the skill's `references/trends.md` (Studio Research, own channel, YouTube search, Google Trends, web; never the youtube.com/shorts feed): hot topics and latest events first, then stories. Of five stories at least 3 follow a hot topic, 1 a latest or coming event, 1 is true with two sources, 1 is a moral story (`references/moral-stories.md`); one story may fill two places.
- **Every step is audited before the user gets its result** (stories, script, voice, pictures, sounds, test, final video, pack, thumbnail, SEO, dubs, upload folder, upload): `step_audit.py <step>`, look, fix, audit again, record with `--ok`, then deliver with one audit line. Rules in the skill's `references/step-audits.md`.
- Our own stories and scripts only; a true event may be told from our own sources. Learn technique from the channel; never copy its stories, drawings or characters.
- Never change `AhtyshamAfzal-v3/`: it is the user's original kit.
- Claude cannot hear: ask the user to listen before upload.
- ElevenLabs generations cost credits: never repeat a call as a retry.

Read before a new video: `CHANNEL-ANALYSIS.md` (what works), the style file in the skill, `ELEVENLABS.md` (voices and prompts), and `Video-1-Kitchen-Lock-English/` as the finished example (`Art.tsx` has the people, `Shots.tsx` all 38 shots). `Video-2-Muthu-Master/` is the newest: 50 shots, more people and places, a true story. New videos go in `Video-N-Short-Name/` here.

`_work/` in the videos holds one-off helper scripts of that video. Of these, `final.sh <py> <skill>/scripts` makes the final render, the colour pass and the audit.

## Cloud session (Claude mobile app)
- Not tested yet. Make a 3-shot test first (`code_video.py render --first 3`).
- ElevenLabs files download from `elevenlabsusercontent.com`. If that is blocked (403), ask the user to add it to Allowed domains in the environment's settings.
- The browser is the installed Chrome (`CHROME_PATH`); `code_video.py` picks it by itself. Use `CONC=2` or `CONC=4` if memory is short.
- Linux has no Impact or Georgia font, so thumbnail letters look different there. Look at the thumbnail before giving it to the user.
- `.gitignore` leaves out finished MP4 files. To give the user a video through GitHub, make a copy under 95 MB and add it with `git add -f`, after the user's OK.

## Updating
- On the Mac with the originals: `python3 _tools/update.py "what changed"`. It copies the newest files and writes the date.
- This repo is public. A video is added only after it is public on YouTube: write each new video and its date in `PUBLIC_ON` in `_tools/update.py`. Unused story ideas stay out.
- Anywhere else, after changing this folder: put the date, time and what changed at the top of `LAST-UPDATED.txt` and in the "Last updated" line of `START-HERE.md`.

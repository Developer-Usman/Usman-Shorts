# Audit of the video: does it match the reference?

This is the part for test and final video of the audit that every step has (`step-audits.md`). `step_audit.py test` or `final` runs the numbers below and more, and records the pass.

Run this after **every** render, test or final, before sending the video. The user asked for it: a video that does not match the reference gets fixed, not delivered with excuses.

## 1. Numbers
`audit.py` (finished video) or `audit.py TEST.mp4`. Every line says PASS or FIX with the remedy, then each shot is listed; WEAK means it stands still. Bass hits are counted below 80 Hz; in a style since removed, our first video, which felt thin, scores about 15 and the reference should be a little higher.

## 2. Eyes
Read the video's style file, then every `_audit/sheetN.png`. The style file wins where a row below says something else. Numbers passed on video 3 while these were still visible, so look for each one:

The remedies below are for clips made by Claude. For clips from Flow or another tool, use `parts` to skip a bad stretch and `pull` or `zoom` for a timid camera; otherwise the user makes a new clip from a rewritten prompt.

| Check | Match | If not |
|---|---|---|
| **Faces** | a big face (a third of the frame height or more) in about half of the frames; eyes readable on a phone | `zoom` + `focus` + `zoom_from` into the face at the end of the shot (up to about 0.5); otherwise a separate close-up image |
| Figures | one or two clear subjects, not a mass of tiny people or objects | new image with fewer, larger subjects |
| Drawing | as "Drawing" in the style file | new image; add the style's correction at the front |
| Colour | as "Colour" in the style file; never muddy by accident | `grade`, else a new image |
| Speed lines | none, unless the style has them | draw the image again with "no speed lines" |
| Camera | travels and arrives somewhere in each shot | longer camera journey in `animation.json` |
| Acting | somebody turns, grabs, reacts in each shot | add a pose or a `move` in `animation.json` |
| Framing | heads and caps whole; vehicles and feet stand on the ground; no see-through windows, no green tint | the table "Framing mistakes" in `animation.md` |
| Continuity | same face, hair, age, clothes; nothing appears, doubles, melts or breaks without a reason | draw that image again with the earlier one as `refs` |
| Truth | the picture shows nothing the script and sources do not say | new image |
| Captions | readable, never over a face | change `focus` or `crop` |
| Picture and words | the thing named is on screen while it is named | `len` in `parts` |
| Opening | the shocking moment is clear in the first 2 seconds with the sound off | new first shot or title line |
| Ending | the last picture answers the first one | reorder or new shot |

For the side-by-side, the numbers and notes in the style file are enough. If the result still feels off, open one Short of the reference in the browser and look at about 30 frames of it next to ours. Viewing only: do not save or reuse its pictures.

## 3. Fix, render, audit again
1. Fix everything `project.json` and `animation.json` can fix (`grade`, `zoom`/`focus`, camera journey, poses timing, effects), then `animate.py <shots>`, render and audit again until no FIX is left. After two rounds without progress, stop and say what is left.
2. For what only a new picture or clip can fix, do this before the other shots are made if it is a test:
   - Claude animates: rewrite the image's prompt in `images.json`, draw it again on the video's platform (Codex: `codex_image.py --batch images.json --only <name> --force`; Gemini: make it again in the browser, then `gemini_image.py take`) and animate the shot again.
   - Flow or another tool: rewrite that shot's image and video prompts in the shot list and tell the user exactly which shots and why, worst first, at most 4 at a time.
3. Never change a target to make a video pass, and never say it matches when something is left.

A test without music and effects always fails the bass hits; judge that line on the final video. If only the number of shots is slightly over 14-20 while cuts per minute pass, leave it and say so in the report (video 2 had 21).

## 4. Report
Save `AUDIT.md` in the video folder: date, file, the number table, the table above with MATCH or NOT YET per row, what was fixed, what is left. In chat give the verdict in one line first (matches / matches except shots X, Y), then the fixes, then what the user has to do. Sound quality, voice acting and music taste cannot be measured: ask the user to listen.

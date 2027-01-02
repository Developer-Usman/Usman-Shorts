# Audit after every step

The user's rule (2027-01-02): **the result of every step is audited before the user gets it. If the audit finds a problem, it is fixed first and audited again. The user gets the checked result, not the list of mistakes to solve.** This holds for every step below, for every change made later, and also when the user asks for only one step.

## The round
1. **Finish** the step and save its files.
2. **Measure**: `<py> <skill>/scripts/step_audit.py <step>` in the video folder (`stories` in the Shorts folder). It prints PASS, FIX and LOOK.
3. **Look**: do every LOOK line and the step's row below, on the saved file itself, opened again, not from memory. Read or view it as a stranger who wants to find the mistake.
4. **Fix** everything found, also what the script cannot see. Cheapest way first: cut, level, place, reword; then a new picture or a new take of only the faulty part.
5. **Audit again** from point 2, because a fix can break something else.
6. **Record**: `step_audit.py <step> --ok "what was looked at, what was fixed"`. It refuses while a FIX is left. `steps.py` shows `AUDIT` until this is done, and again when the file changes afterwards.
7. **Deliver**, with one audit line (below).

Never use `--ok` for something that was not looked at, and never change a limit in the script to get a pass.

**When something cannot be fixed** after two rounds without progress: stop, do not present the step as finished, and say plainly what is wrong, what was tried and what would solve it. `--left "what and why"` exists only for these cases, and the user is told each time:
- bass hits in `TEST.mp4` while music and effects do not exist yet;
- a number that misses by a hair because the user wanted it so (a longer story, a slow voice);
- a kind of story missing in the list because nothing good was found.

**Credits**: a fix that costs nothing is done without asking. For the voice, music or an effect, one new take of the faulty part is allowed and its cost is named; a second one needs the user's yes. An unheard "maybe" is no reason for a new take.

## What each step is audited for
The script measures the middle column. The right column needs eyes and thought.

| Step | `step_audit.py` | Measured | To look at |
|---|---|---|---|
| 1 Research and stories | `stories` | sources named, data of today, numbers per topic, all fields, score, title length, not listed before, two sites for a true story, a moral and a true story in the list, script length | open each link and number again; crowd check of every story; logic; nothing taken from a hit; the shares in `trends.md` |
| 2 Script | `script` | words, titles, speakers, first sentence, last line, fact section, sources, "true" only when true | each fact against its source; holes in the story; but/so between beats; lines that can be drawn |
| 3 Voice | `voice` | every script word spoken, start, end not cut, speed, pauses, clipping, parts equally loud | right voice per character; tags not spoken; names and hard words listed with seconds for the user's ear |
| 4 Shot list and pictures | no script: `plan_cuts.py` without CHECK lines, then the sheet | | every picture large: faces, hands, frame edges, objects, same clothes, what the line says |
| 4 Test video | `test` | all of `audit.py`, black frames, silence, weak shots | frame sheets with the table in `audit.md` |
| 5 Music and effects | `sound` | files there, length, silence, effects used and on existing shots, late starts | each effect against its picture; mood; voice in front |
| 6 and 7 Final video | `final` | as the test, and the last word not cut | `audit.md` completely; write `AUDIT.md` |
| 8 Upload pack | `pack` | titles, best title is the file's title, prompt, question, sources | titles true, ending not given away |
| 8 Thumbnail | `thumbnail` | size, contrast, prompt in the pack; makes `_audit/thumbnail-check.png` | safe area, spelling, hands, face as in the video, readable small |
| 9 SEO | `seo` | all of `seo_check.py` for the sites in the file, subtitles equal the spoken words, invented never called true | facts; numbers from pages opened today; same title everywhere |
| 10 Dubs | `dubs` | three files per language, length, loudness, subtitle order | no CHECK line; meaning of the title |
| 11 Upload folder | `upload` | package complete, right video and title, public time to come, all earlier audits valid | day, time, playlist, thumbnail |
| 12 Upload | no script: the checks in `upload.md` | | every value read back after saving, then the public page |

Step 0 is a question to the user and has no audit. A late change (new title, shot, music) needs new audits of everything it touches: a new title means `script`, `pack`, `thumbnail`, `seo`, `dubs` and `upload`.

**Claude cannot hear.** Measured sound passes the audit of levels and timing only. Say this at the voice, the sounds, the test, the final video and the dubs, and ask the user to listen to named spots, not "to everything".

## What the user sees
One line in the message that hands over the step, in their language:

> **Audit:** pass. 2 cheezein theek kin: shot 7 mein haath chehre par tha, title 54 huroof ka tha.

or, when nothing was wrong, "**Audit:** pass, koi masla nahi mila" and what was checked in a few words. If something stays: "**Audit:** 1 cheez baqi: ...", before anything else. Never write "pass" without a recorded audit.

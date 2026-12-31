# Dubs in other languages (YouTube multi-language audio)

For a finished, audited video. The user wants **only audio and text, each file with its proper name: no dubbed video, no preview MP4**. Captions in the picture stay English. Dub when the user asks, not by yourself, because it costs credits. "Dub banao" without languages means the six below; a named language means only that one.

## Urdu, one audio for Urdu and Hindi (the normal dub of this user's Shorts)
The video stays English. One Urdu audio with **several voices** is used for both languages; `upload_folder.py` copies it to Hindi. All text in Roman Urdu. The steps below for the six languages do not apply; use these (Video 11: 587 credits):

1. `dub.py lines` for the English phrases and their times. Write `dubs/ur/_work/lines.tsv`: `start<TAB>latest end<TAB>voice part<TAB>Roman Urdu phrase`. Part 0 is the narrator, 1, 2 ... one character each. `|` starts the next subtitle. Say it as an Urdu storyteller would, short enough for its time.
2. Voices: the Urdu ones in the style file; search `creative_list_voices` for a missing age or gender. `eleven_v4`, generations_count 1, one node for each part on the video's flow. The narrator reads all of part 0 in one take. Save as `dubs/ur/_work/0.mp3`, `1.mp3` ...
3. `dub_voices.py split ur` finds the phrases in each part from its pauses, because the narrator's take came without word times. On a CHECK line look at the seconds: a neighbour phrase may have taken a pause that is not its own. Several CHECK lines in a row mean the phrases between them have shifted too (Video 12: 11 phrases), so do not trust the ones without a CHECK: run `creative_transcribe_audio` with `connect_from` = the speech node (0 credits, gives word times) and put the right borders into `cuts.json`.
4. `dub_voices.py build ur` places them, adds the video's music and effects, and writes audio (-14 LUFS) and subtitles. CHECK overlap or CHECK fast: give the phrase more time in `lines.tsv` (start it in the pause before, or a later end) and build again; that is free. Only then shorten the text and generate again.
5. Measure the loudness (about -14 LUFS) and the length (as the video). Measure each speaker too: a deep voice came out 3 LUFS too loud; correct it with `gain.json` and build again. Write `dubs/ur/<Video name> - Urdu Title and Description.md` as in step 7 below. Note voices and credits in `SCRIPT.md`.
6. Send the audio and ask the user to listen to all of it: a word cut at a phrase border can only be heard.

## Languages
Default six: **Spanish (es), German (de), French (fr), Portuguese Brazil (pt), Japanese (ja), Hindi (hi)**. YouTube's free auto dubbing (Studio > Settings > Channel > Advanced settings) can cover the rest, if the channel has it. The reference channel has English plus 20 auto dubs, and its own Spanish track on one video.

Cost, measured on a 75 s video: 250-650 credits for the voice plus up to 165 for the word times, so about 3,950 for all six. Check `account_get_usage` first, and tell the user if the credits are short.

## Steps
1. `dub.py lines` writes `dubs/lines-en.tsv`: start, seconds available, English phrase.
2. Translate into `dubs/<code>/_work/lines.tsv` as `start<TAB>phrase`: the same number of rows, the same starts, one phrase each. Write it as a narrator of that language would say it, not word for word, short enough for the seconds available. German, Hindi and Spanish run long, so cut filler words. Years and numbers as words (Japanese digits are fine). Keep the facts of `SCRIPT.md`; invent nothing.
3. Voice: `creative_list_voices` with the language code and gender, search "documentary narrator". If nothing fitting comes back, drop the search text and use `use_cases` `narrative_story` with sort `usage_character_count_1y`. Take a native speaker of the language; results often contain other languages. One narrator reads everything, character lines included. Used so far:

   | Language | Voice | voice_id |
   |---|---|---|
   | es | Damián - Deep, Rich & Resonant | `BPwS5yO6aXvwg8auqNwS` |
   | de | Helmut - Deep Warm Narrator | `JiW03c2Gt43XNUQAumRP` |
   | fr | Justin Doré - Documentary Narrator | `3BZLNrQEzQVYs6kPOW4S` |
   | pt | Lucas Z. - Warm & Credible (PT-BR) | `nu6uebl5s1lI4ALCM2AI` |
   | ja | Gunjo - Versatile Deep Narrator | `kQHIf8858RF2L3fTpeBB` |
   | hi | Jigar - Documentary narration | `ZTF9aKGgWB8D4uxqLRUi` |

4. `creative_generate_speech`: `eleven_v4`, **generations_count 1**, all languages on one flow, text = the phrases joined into paragraphs, with the tone tags of `elevenlabs.md` and nothing else added. The word times come with step 5; only if `words` is missing there, `creative_transcribe_audio` with `connect_from` = that speech node (paid).
5. `creative_get_flow_run_status` with the session_ids. The answer is long and may be saved to a file: read it with Python. Save the audio as `_work/voice.mp3` and the transcript's `words` as `_work/transcript.json` (`{"words": [...]}`). Match by generation_id, since the links expire and come in mixed order.
6. `dub.py build <code>` puts each phrase on its scene, speeds it up by 12% at most, adds the video's own music and effects, and writes the audio and the subtitles. Fix every CHECK line: shorten that phrase, or the ones before it, and generate again only if the delay is really disturbing (over 0.4 s), because that charges again.
7. Write `<Video name> - <Language> Title and Description.md`: the language as YouTube calls it, the title (max 100 characters, same curiosity, same emoji) and the description of the SEO file in that language with 3-5 hashtags, both in code blocks. If there is no SEO file yet, do step 9 (`seo.md`) first.

8. `dub.py upload` writes **`dubs/DUBS-<Video name>.md`**, always, without being asked: the one file the user attaches to the Claude Chrome extension. It holds every language's title, description and file names plus the instructions for the extension (`references/dub-upload-instructions.md`), and it stops with CHECK when a file is missing, a text is too long or the audio does not match the video. Run it again whenever a language is added or a text changes; never edit the result by hand. Asked only for this file ("dubs YouTube par lagani hain", "extension wali file banao")? Do just this step: it costs no credits.

```
dubs/DUBS-<Video name>.md                    for the Chrome extension, all languages
dubs/es/<Video name> - Spanish Audio.mp3
dubs/es/<Video name> - Spanish Subtitles.srt
dubs/es/<Video name> - Spanish Title and Description.md
dubs/es/_work/        lines.tsv, voice.mp3, transcript.json: not for upload
```

## Deliver
Send the audio files and a table with links to all three files per language. Say how many credits it cost. Claude cannot hear, and the transcript only repeats the text that was sent, so it proves the timing and not the pronunciation: ask the user to listen to the ones they understand, names above all, and to have a speaker check the others.

**With the extension:** the video is already on YouTube; in Chrome the user opens YouTube Studio, attaches `DUBS-<Video name>.md` and writes a language name, or `All`. Claude there fills in title and description. The user picks the audio and subtitle files, because they are on the user's disk, and says yes before each Publish. Not yet tried on the real page (December 2026): suggest one language first, and correct the instructions file if a step turns out different.

**By hand**, desktop only, needs the channel's advanced features: YouTube Studio > the video > **Languages** > **Add language** > next to **Dub**, **Add** > the audio file > title, description, subtitles > **Publish**. An automatic dub in the same language has to be deleted first. The file must be about as long as the video.

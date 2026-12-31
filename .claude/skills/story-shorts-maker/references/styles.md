# Styles: choosing one, adding one

Each visual style is **one file** in `styles/`, for example `styles/ahtyshamafzal-old-paper-cartoon.md`. Everything that differs between styles is in that file: style line, motion line, camera, drawing, colour, story tone, narrator, music, captions, thumbnail look, and the numbers the audit checks. A style with a `kit` in its settings can also be made on platform `code`, with the full recipe in `kits/<kit>/`. All other references hold for every style. A file starting with `_` is not a style.

## Names
Every style has one proper name that identifies it, 2-4 words: its **signature** (colours, light or texture) plus its **medium**, such as `AhtyshamAfzal Old Paper Cartoon`. Not `Style 2`, `New style` or `Cartoon`, and no channel's or artist's name unless the user asks for it, as with AhtyshamAfzal (2026-12-25). Such a name is a label for us only: never put it in an image, video or thumbnail prompt, a title, description, tag or any other public text. It must differ clearly from the names that exist. The same name is used everywhere: the question, the first heading, `name` in the settings, and the file (`ahtyshamafzal-old-paper-cartoon.md`). Say the full name whenever a style is mentioned to the user. `steps.py styles` checks this.

## The question
Ask it right after the platform answer, before the setup check and before stories (the user's rule, 2026-12-22):

1. `steps.py styles` lists the styles, with name, summary and whether each was tested. Never list them from memory, so new files appear by themselves. **Ask about all of them, every time, on every platform** (the user's rule, 2026-12-25): never a selection, and never leave one out because it does not fit the platform.
2. Ask in the user's language, also when there is only one style:

> Kaunsa style use karna hai?
> 1. **AhtyshamAfzal Old Paper Cartoon**: sabaq wali ghar ya gaon ki kahani, purane kaghaz ki garm roshni, tez close-ups.
> 2. **Naya style add karna**: aap reference ya tafseel dein, main us ki file bana dunga.

3. The question tool holds 4 options, so with more than 3 styles use a numbered list in the message, never the tool with a shortened list. The list above is only an example of the form: `steps.py styles` decides what is in it.
   - Behind each style say what does not fit the chosen platform: "sirf Claude code" or "Claude code par nahi" (from `platforms:`), and "AI images ke sath naya" where the status says so.
   - If the user picks one that cannot be made on the chosen platform, `steps.py style` refuses. Say so and ask: change the platform, or another style? Never change either yourself.
   - Name the kind of story each style suits: stories in step 1 follow "Story tone" of the chosen style.
4. If the user already named a style ("Afzal style me video banao"), do not ask; repeat it in one line.
5. Note it beside the platform at the top of `STORIES.md` (`Platform: codex · Style: ahtyshamafzal-old-paper-cartoon`). In the video folder: `steps.py style ahtyshamafzal-old-paper-cartoon`, which saves it in `platform.json`.

One style per video. Work on a video that has a style does not ask again. Videos made before styles existed are `ahtyshamafzal-old-paper-cartoon`. If the user wants another style after images were made, say that they have to be made again.

## Using it
Read the whole style file before step 2, and look again at the section a step needs. `<STYLE LINE>`, `<MOTION LINE>`, `<THUMBNAIL LOOK>` and `<LETTERING>` in other references mean the text from the chosen file, copied unchanged. `render.py` takes the captions from it, `audit.py` and `measure.py` the targets; `captions` in `project.json` still wins for one video.

## Adding a style ("naya style add karo", "is jaisa style banao")
1. Get what it should look like: a link, pictures, a video file or a description. If the user gave no name, suggest 2-3 proper names after looking at the reference and let them pick; if their name breaks the rules above, suggest the nearest one that fits.
2. Look at the reference. If the user gave a video file, `measure.py <file>` gives movement, cuts, colour and brightness for the targets. A link is for viewing only. For a video file, the skill `rea-video` (run as `.claude/tools/bin/rea-video` from the Shorts folder) also breaks down shots, captions and sound.
3. Copy `styles/_TEMPLATE.md` to `styles/<name-with-hyphens>.md` and fill in every section. Take techniques, never characters, logos, scripts or the name of a channel or artist in a prompt. Do not invent measurements: where nothing was measured, keep the template's numbers and say so under "Where it comes from".
4. Think about the pictures being cut out: when Claude animates, figures are drawn on green and cut out, so soft edges, glow or smoke around a figure need a note in the file.
5. `steps.py styles` must show it without a CHECK line.
6. Show the user a short summary: look, colours, narrator, captions. Correct what they want changed.
7. It has `"status": "new"`: the 3-shot test of its first video decides. When the user approves that test, correct the file with what was learned and set `"tested"`.

Save the file in this skill's `styles/`. If the user keeps another copy of the skill, such as a master folder or a `.skill` file, say that the new file has to go there too, and offer to copy it.

**Changing a style**: edit its file only. **Removing one**: only when the user asks; delete its file and its kit, and clear its name from the references and `DEFAULT` in `scripts/styles.py`. On 2026-12-31 the user removed every style except AhtyshamAfzal Old Paper Cartoon: do not offer or recreate the others.

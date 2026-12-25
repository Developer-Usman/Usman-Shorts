# Thumbnail prompt

With every finished video comes **one** thumbnail, made on the platform of the video; its prompt stays in the upload pack.

| Platform | How |
|---|---|
| `google` | give the complete prompt in the pack and in chat, with the character image to attach; the user makes it in Flow and saves it as `<Title> - thumbnail.png` |
| `codex` | `codex_image.py --out "<Title> - thumbnail.png" --ref images/C1.png --prompt-file _work/thumbnail.txt` |
| `gemini` | in the browser as in `animation.md`, sent under the name `thumbnail`, then copy `images/gem/thumbnail.png` to `<Title> - thumbnail.png` |
| `code` | `code_video.py still <frame>`, or `--comp Thumb` for a composition with lettering; the prompt is given as well |

**The prompt is always given to the user too** (user, 2026-12-26), on `code` as well, where the picture itself is drawn in code: describe the finished thumbnail in the format below, put it in the pack and in the chat message, and tell the user to attach the finished thumbnail as a reference.

The rules here hold for every style; the light, drawing and lettering come from "Thumbnail" in the video's style file. It should use the techniques that work for the reference and still be recognisably ours: different picture, words and lettering.

## What works in the reference (21 thumbnails looked at, 2026-12-20)
- **One main character**, chest up, centred, filling most of the width, face in the middle of the frame. Sometimes one small second figure behind or beside them.
- **One strong, simple emotion**: terror, cold anger, a sly smile, exhaustion. Usually looking at the lens.
- **One object or threat that asks the question**: a weapon, a sack of gold, fire, a masked man behind.
- **1-4 words at the top**, often a small line over a huge line, tall condensed capitals in one colour (cream, gold, dark red). The head slightly overlaps the letters, which gives depth.
- **The words do not repeat the title**; they add a threat, a secret or irony.
- Soft blurred background with a glow, and a thin rim of light around the character. Lighting is richer than in the video itself.

## What makes it ours
- Our character from the sheet (attach the C image as ref), in the colours of the video.
- Light and lettering as the style file says.
- **The secret behind the shoulder**: something from the story half hidden in the background that the viewer notices second (glowing eyes, a silhouette, a shadow with the wrong shape).
- Never: the channel's name or logo, its characters, its exact words, or a pose and prop combination copied from one of its thumbnails. If the idea matches one you have seen there, change the pose, the prop or the words. Do not name the channel in the prompt.

## Choosing the idea
1. Find the one moment that raises a question the title does not answer. Nothing the script does not support.
2. Write 5 word options, 1-4 words each, and keep the one that works with the sound off and the title hidden. A spoken line from the script is often best.
3. Test: can a stranger say who it is, what they feel and what is wrong within one second, at the size of a thumbnail on a phone?

## Safe area
The channel page cuts the picture to about 2:3, losing about 8% at the top and at the bottom; in the reference one first line is cut off by this. Keep words and face inside the middle 76% of the height, and nothing important in the bottom quarter, where the app puts text.

## Prompt format
````markdown
## Thumbnail
**Lafz:** <WORDS>   **Ref:** C1 + C6
```
Vertical 9:16 movie-poster thumbnail. <character from the sheet, full description>, chest up, centered, filling most of the width, face in the middle of the frame, <one emotion with eyes and mouth described>, looking straight at the viewer, <gesture with the one object>. Behind <him/her>, softly blurred, <place> and <the secret>. <THUMBNAIL LOOK> Palette: <2-3 colours>. Near the top, below an empty margin of one eighth of the height, the words "<SMALL LINE>" small and "<BIG LINE>" huge under it, spelled exactly, <LETTERING>, the top of the head slightly overlapping the big letters. No other text, no logos, no watermark.
```
````
One-line words: drop the small line. If letters come out misspelled, generate once more; if still wrong, make the picture without words and tell the user to add them in Canva.

If the first line sits too high for the safe area, move the picture down instead of drawing it again: stretch the top strip above the words (about 45 px of a 1344 px image) by about 75 px, crop the same amount at the bottom, and save it at 1080x1920. On `gemini`, make the thumbnail in the main character's own conversation, and write "with a full background, no green" in the prompt.

Look at the finished image: spelling, hands, same face as in the video, safe area, readable when shrunk to 120 pixels wide.

If YouTube does not offer a thumbnail upload for the Short, the cover can be picked from the video's frames in the mobile app. Offer to add the thumbnail as a very short last moment of the video for that.

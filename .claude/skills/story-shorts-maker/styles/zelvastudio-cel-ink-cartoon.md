# Zelvastudio Cel Ink Cartoon

```json
{
 "name": "Zelvastudio Cel Ink Cartoon",
 "summary": "Sachi tense kahani; two-tone cel cartoon, moti ink lines, neela-violet saaya, apricot roshni, 3D camera flights",
 "status": "tested with code, new with AI images",
 "kit": "zelvastudio",
 "targets": {
  "movement": [70, 999],
  "nearly_still": [0, 25],
  "cuts": [0, 20],
  "colour": [0.4, 0.62],
  "brightness": [0.5, 0.72],
  "words_per_minute": [130, 160],
  "bass_hits": [14, 40],
  "longest_still": 2.0,
  "shots": [12, 26]
 },
 "captions": {
  "y": 1580,
  "size": 100,
  "max_words": 3,
  "max_chars": 15,
  "color": [242, 197, 61],
  "active": null,
  "fade": 0.1,
  "stroke": 10,
  "stroke_color": [18, 10, 28]
 }
}
```

**On platform `code`** the full recipe is `kits/zelvastudio/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "The Missiles That Were Never There" (10 s) measured with `measure.py` on 2026-12-25: movement 156, nearly still 7%, cuts 60 a minute, colour 0.56, brightness 0.61, bass hits 36. 60 cuts a minute is too many; do not copy that. Targets not named there are the template's. Close relative of Zelva Indigo Apricot Cartoon, which is the look for AI images; this one is its code-drawn version with hard two-tone shading.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
2D cel cartoon illustration, flat colors in exactly two tones with a hard shadow edge, thick slightly uneven dark violet ink outlines, caricature long face, big nose, small mouth, very large eyes, a few scratch lines, simpler blurred background, indigo and violet shadows against apricot-orange light, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
2D cel cartoon illustration, flat colors in exactly two tones with a hard shadow edge, thick slightly uneven dark violet ink outlines, caricature long face, big nose, small mouth, very large eyes, a few scratch lines, indigo and violet shadows with apricot-orange light, vertical 9:16, no text, no logos
```
- Backgrounds: drop the face words, add "simple shapes"
- Objects: drop the face words, add "the object has no face"
- If images come out wrong, put at the front: `Flat two-tone cel cartoon, no gradients, no gloss.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Flat two-tone cel cartoon style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
Moves in every shot: push-in to a face, pull-back reveal, whip pan, pass-through, flight. Join scenes by movement or a matching shape. About half the video shows a large face. Small shake on danger, one flash at the twist.

## Drawing
Two tones only, one lit and one shadow. Thick uneven outline on everything, never pure black. Long face, big nose, very large eyes, a sweat drop. Backgrounds simpler than people. Vehicles and places can be outlined 3D shapes.

## Colour
Ink `#120a1c`; shadows `#1d1750` `#2a2470` `#3a3296` `#4d44b4`; violet and magenta `#7a2f7d` `#c04a78`; apricot `#ff8f5e` `#ffb87a` `#ffc27a`; accent red `#ff4a36`, sun `#ffe08a`. Night is bright blue, not black.

## Story tone
True and tense: war, escape, invention, a decision under pressure. Sentence one is the danger itself. A number or goal to follow, 2-3 short character lines, and a twist fact at the end.

## Voice and music
- Narrator: Adrian, `eQ3CIG9xw3bKocVQVkg2`.
- Tone tags: `[urgent, serious documentary tone]` at the start, `[quietly]` on the doubtful or sad line, `[softly]` on the twist.
- Music prompt, to adapt to the story:

```
Tense underscore, starts immediately at full tension with pulsing low strings and a ticking pulse, at the twist it drops away and opens into warm hopeful piano and soft strings, no vocals, no drums, 90 seconds
```

## Captions
Mustard phrase of 1-3 words with a very thick violet-black edge. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `Two-tone cel cartoon, thick violet ink outlines, large frightened eyes, apricot light against indigo shadow`
- **Lettering:** `heavy geometric capitals, mustard yellow, thick violet-black outline`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

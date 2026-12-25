# Leapy Dark Firelit Cartoon

```json
{
 "name": "Leapy Dark Firelit Cartoon",
 "summary": "Khatre mein pagalpan lagne wala faisla jo jaan bacha le; andheri cinematic 3D duniya, bare sar wale flat log",
 "status": "tested with code, new with AI images",
 "kit": "Leapy",
 "targets": {
  "movement": [70, 999],
  "nearly_still": [0, 25],
  "cuts": [0, 20],
  "colour": [0.4, 0.62],
  "brightness": [0.5, 0.72],
  "words_per_minute": [150, 180],
  "bass_hits": [14, 40],
  "longest_still": 2.0,
  "shots": [12, 26]
 },
 "captions": {
  "y": 1470,
  "size": 92,
  "max_words": 3,
  "max_chars": 15,
  "color": [255, 255, 255],
  "active": null,
  "fade": 0.1,
  "stroke": 9,
  "stroke_color": [11, 7, 14]
 }
}
```

**On platform `code`** the full recipe is `kits/Leapy/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "He Lit a Match in a Wildfire" (20 s) measured with `measure.py` on 2026-12-25: movement 185, nearly still 4%, cuts 6 a minute, colour 0.60, brightness 0.59, bass hits 36. The narration is fast, about 175 words a minute. Night stories without fire will measure darker than the target: keep faces and captions readable and tell the user the mark was missed on purpose. Targets not named there are the template's.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
flat 2D cartoon people with thick black outlines, near-white round head a third of the height, dot eyes, small mouth, thin black limbs, one clear hat, standing in a dark cinematic 3D world, one strong light source from the story, warm rim light on the people, smoke and sparks in the air, dark edges, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
flat 2D cartoon people with thick black outlines, near-white round head a third of the height, dot eyes, small mouth, thin black limbs, one clear hat, different coat colour for every person, vertical 9:16, no text, no logos
```
- Backgrounds: write "dark cinematic 3D scene, one strong light source, smoke in the air" and drop the people words
- Objects: drop the people words
- If images come out wrong, put at the front: `Flat outlined cartoon people in a dark cinematic scene, not realistic people.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Flat outlined people in a dark cinematic world style stays the same. No new characters or objects appear. No text, no dialogue.
```

Sparks, smoke and rim glow are added in the animation, not drawn around a figure: they would spoil the cut-out.

## Camera
One shot for each sentence, 1.2-3.8 s, hand-held drift, shake on impact. Push in on the crazy act; go up high once for the shot that explains why it works. One or two soft dissolves where time passes.

## Drawing
The main person stays calm with half-closed lids while everybody else screams: that contrast is the style. Soft dark shadow under the feet. No headlines, arrows or bubbles.

## Colour
Ink `#1b1420`, skin `#ffffff` to `#dcc3b4`; fire `#8c0a03` `#ff5405` `#ffb81f`; night `#09050d` to `#26241f`; morning sky `#4d80cc` to `#ffbd73`. Main person's coat `#c79a5a`, used for nobody else. The world changes after the climax, from burning night to pale morning.

## Story tone
One true survival, escape or clever-trick story where the right move looks crazy. The danger is there in the first sentence, without year, place or name; the name comes near the end. One other person doubts it out loud. Where people died: quiet, no jokes, no bodies.

## Voice and music
- Narrator: Arlo, `RckSZHfvva0yOVRPzRfv`. The doubter: Alex, `sCu4YJz4SIkvqnpzbD70`.
- Tone tags: `[fast, tense storyteller]`, `[quiet, serious]` for the cost; doubter `[shouting, panicked]`.
- Music prompt, to adapt to the story:

```
Dark cinematic survival underscore, starts immediately with urgent low strings and a racing pulse, tension peaks at the climax, then drops to a quiet, sad solo piano with soft strings to the end, no vocals, 90 seconds
```

## Captions
White rounded phrase of 1-3 words, sentence case, very thick black edge; spoken lines in quotation marks. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `The crazy act up close, calm face, danger filling the dark background, warm rim light`
- **Lettering:** `none; if words are needed, rounded heavy white letters with a black outline`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

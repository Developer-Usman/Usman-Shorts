# RicksClips Sunlit Paper Cartoon

```json
{
 "name": "RicksClips Sunlit Paper Cartoon",
 "summary": "Sachi hairat-angez kahani aur us ka chhupa raaz; asli dhoop wali 3D duniya mein safed kaghaz jaise log",
 "status": "tested with code, new with AI images",
 "kit": "RicksClips",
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
  "y": 1400,
  "size": 78,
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

**On platform `code`** the full recipe is `kits/RicksClips/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "He Cut His Own Rope" (48 s) measured with `measure.py` on 2026-12-25: movement 83, nearly still 20%, cuts 14 a minute, colour 0.44, brightness 0.72, bass hits 35. The narration is fast, about 170 words a minute. Targets not named there are the template's.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
flat paper-white cartoon people with black outlines, big off-white head, white eyes with black dots, pink cheeks, thin black arms and legs, standing in a realistically lit 3D world of wood, brick and metal, one strong warm sun with soft shadows, far background blurred like a camera lens, light shafts, no outlines on the 3D objects, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
flat paper-white cartoon people with black outlines, big off-white head, white eyes with black dots, pink cheeks, cloth body with a shaded side, thin black arms and legs, warm light from one side, vertical 9:16, no text, no logos
```
- Backgrounds: write "realistic 3D scene, wood grain, brick, metal, warm sun, soft shadows" and drop the people words
- Objects: realistic 3D material, no outline, no face
- If images come out wrong, put at the front: `Flat outlined cartoon people inside a realistic 3D scene.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Flat paper people in a sunlit 3D world style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
One shot for each sentence, 1.5-6 s, with a small hand-held drift. Alternate wide, close-up of the object, medium of the person. Push into the mechanism for the trick; slow the key moment down.

## Drawing
Head about a third of the height, one clear hat or hairstyle. People throw a real shadow. Faces: half-closed confident eyes, wide-eyed scream, grin. No headlines, arrows or bubbles. The mechanism must be physically right.

## Colour
Skin `#ffffff` to `#dcc3b4`, ink `#1b1420`; sun by day `#ffe0a8`, gloom `#ffc27a`, sunset `#ff9a52`; teal `#2c7f86`, gold `#f0bd4c`, red `#d8343c`; `#e2552f` only for the key object.

## Story tone
One true invention, trick or strange rule with a hidden reason. Opens on someone doing something reckless, shows the danger, then "here's the trick", then how it changed the world and the viewer's own life. One narrator tells it all; at most one short quote, although other styles have 2-3 character lines.

## Voice and music
- Narrator: Arlo, `RckSZHfvva0yOVRPzRfv`.
- Tone tags: `[fast, gripping storyteller]`, `[tense]`, `[fast, curious storyteller]` for the trick, `[warm, amused]` for the end.
- Music prompt, to adapt to the story:

```
Cinematic storytelling underscore for a true history story, starts immediately with ticking pizzicato strings and low pulsing cello, suspense builds, then a bright confident lift with warm strings, light piano and steady percussion to the end, no vocals, 90 seconds
```

## Captions
Small white phrase of 1-3 words in sentence case. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `The person large beside the key object, warm sunlight, blurred background`
- **Lettering:** `none; if words are needed, plain heavy white letters with a black outline`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

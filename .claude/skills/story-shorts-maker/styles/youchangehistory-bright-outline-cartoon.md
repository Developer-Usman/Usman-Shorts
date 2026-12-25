# YouChangeHistory Bright Outline Cartoon

```json
{
 "name": "YouChangeHistory Bright Outline Cartoon",
 "summary": "Roz ki cheez ajeeb kyun bani hai; chamakdar outlined 3D cheezein, stick-figure log, laal arrow aur speech bubbles",
 "status": "tested with code, new with AI images",
 "kit": "YouChangeHistory",
 "targets": {
  "movement": [70, 999],
  "nearly_still": [0, 25],
  "cuts": [0, 20],
  "colour": [0.4, 0.62],
  "brightness": [0.5, 0.72],
  "words_per_minute": [130, 160],
  "bass_hits": [14, 65],
  "longest_still": 2.0,
  "shots": [12, 26]
 },
 "captions": {
  "y": 1440,
  "size": 80,
  "max_words": 3,
  "max_chars": 15,
  "color": [255, 255, 255],
  "active": null,
  "fade": 0.1,
  "stroke": 8,
  "stroke_color": [18, 10, 28]
 }
}
```

**On platform `code`** the full recipe is `kits/YouChangeHistory/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "His Lid Fell Down Its Own Hole" (35 s) measured with `measure.py` on 2026-12-25: movement 106, nearly still 5%, cuts 14 a minute, colour 0.43, brightness 0.72, bass hits 60. The bass target is widened to fit it. Targets not named there are the template's.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
bright cartoon, objects and street as simple 3D shapes with two-tone shading and thin even black outlines, people as flat 2D stick figures with a big head, white round eyes with black dots, thin black arms and legs and one clear hat, sunny daytime, blue sky, white clouds, saturated colors, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
bright cartoon, two-tone shading, thin even black outlines, people as flat 2D stick figures with a big head, white round eyes with black dots, thin black arms and legs and one clear hat, saturated colors, vertical 9:16, no text, no logos
```
- Backgrounds: drop the people words
- Objects: drop the people words; the size and shape must be right, because the video explains how it works
- If images come out wrong, put at the front: `Bright simple cartoon with thin black outlines, not realistic.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Bright outlined cartoon style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
One shot for each sentence, 1.5-6 s, drifting, pushing in or circling. The mechanism large and from above, jokes at eye height. Shake for impacts.

## Drawing
The two rivals' shapes match their objects. Faces simple and strong: deadpan half-closed eyes, wide-eyed scream, closed-eye laugh. Curved red arrow with a white edge in the hook only; white speech bubbles for the mocking line. The mechanism must be physically right: work out the sizes first. With AI images, headlines, arrows and bubbles are left out, because prompts ask for no text.

## Colour
Sky `#3f9fe8`; road `#656cae`; pavement `#f7d486`; buildings `#58aef0` `#ff86a6` `#f2c14e`; rival A `#ff7a45`, rival B `#2fc4b2`; headline yellow `#ffd83d`, arrow red `#e8322f`.

## Story tone
One real object everybody has seen and nobody has explained. Two rivals: one does the odd thing, one mocks it, a side-by-side test shows why it is right, and the mocking line comes back at the end. The rivals are invented (say so); the engineering must be true.

## Voice and music
- Narrator: Perseus, `Rop9NaPffS0Pc9XGkEti`. Mocker: Alan Ace, `1riC9LCgsmhq4ZULTvAz`. Smart one: Laura, `FGY2WhTYpPnrIDTdsKH5`.
- Tone tags: `[amused, brisk storyteller]`, `[curious, clear explainer]` for the reason, `[mocking, laughing]`, `[dry, smug]`.
- Music prompt, to adapt to the story:

```
Quirky upbeat cartoon explainer underscore, bouncy upright bass, pizzicato strings, finger snaps, light brushed drums, curious and cheeky, starts immediately, steady, no vocals, 90 seconds
```

## Captions
White, 1-3 words, thick dark edge; hidden while a speech bubble shows. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `The mystery part very large, one red arrow, a small shocked stick figure, bright daylight`
- **Lettering:** `one or two heavy rounded words, white then yellow, thick black outline`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

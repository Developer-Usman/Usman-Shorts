# Musaad Golden Clay Cartoon

```json
{
 "name": "Musaad Golden Clay Cartoon",
 "summary": "Chalaki aur mazaq wali kahani; naram 3D cartoon, bare gol sar, purana mitti ka shehar, sunehri roshni",
 "status": "tested with code, new with AI images",
 "kit": "Musaad",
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
  "y": 1470,
  "size": 108,
  "max_words": 1,
  "max_chars": 15,
  "color": [255, 255, 255],
  "active": null,
  "fade": 0.1,
  "stroke": 9,
  "stroke_color": [28, 15, 8]
 }
}
```

**On platform `code`** the full recipe is `kits/Musaad/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "The Pot That Had a Baby" (28.5 s) measured with `measure.py` on 2026-12-25: movement 61, nearly still 18%, cuts 17 a minute, colour 0.44, brightness 0.65, bass hits 40. Movement missed its target, so give bodies and camera more to do. Targets not named there are the template's.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
soft 3D animated cartoon render, matte cloth and clay textures, round big-headed characters about 2.5 heads tall, big eyes with heavy lids, round nose and cheeks, tiny hands, bell-shaped robes, old mud-brick town with wooden beams and teal doors, warm golden light shaft from the upper left, soft shadows, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
soft 3D animated cartoon render, matte cloth and clay textures, round big-headed characters about 2.5 heads tall, big eyes with heavy lids, round nose and cheeks, tiny hands, bell-shaped robes, warm golden light from the upper left, vertical 9:16, no text, no logos
```
- Backgrounds: drop the character words; add "empty courtyard, no people"
- Objects: drop the character words; copper and pottery are shiny, cloth is matte
- If images come out wrong, put at the front: `Soft rounded 3D cartoon, not realistic, not flat 2D.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Soft 3D cartoon style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
One shot for each sentence, 2-4.5 s, with a slow push-in or drift in all of them. Two-shots for dialogue, close-ups for reactions. End on 1.5 s of silent reaction.

## Drawing
No outlines. Large turban, cap or hijab; beard or big moustache. Two main characters, told apart by shape and colour. Comedy acting: big brows, sideways eyes, red angry face, jaw drop, wink. Props carry the joke, large and shiny.

## Colour
Walls `#e0b67c` `#c99a62`; teal wood `#1f7f86`; rug `#8e2434` `#1d5a62`; copper `#d9743c`. Clever one in green `#2f6f68` and white, greedy one in orange `#cf6b2c` and dark red. Day `#ffdfae`, dusk `#ff9048`.

## Story tone
- A clever trick, a fair judgment, or a greedy person caught by their own logic. The strangest fact comes first; the last line pays it off with the same logic. 3-4 short character lines per 30 s.
- A folk tale (Nasruddin, Juha) is allowed here although other videos must be true: call it a folk tale in `SCRIPT.md`, the description and the reply.
- **Religious stories:** never show the face or body of a prophet, nor the faces of companions; prefer the same for revered imams. Never invent a hadith, verse or quote: use one only with a source found and checked (collection and number, or surah and ayah), and tell the user the grading if known. No music under Quran recitation. Weak or missing source: choose a folk tale.

## Voice and music
- Narrator: Majed, `INa5hehWF8ebPxi8m0bj`. Clever one: `8zix1abYKaEzO8roizqz`. Angry one: Grampa Werthers, `MKlLqCItoCkvdhrxgtLv`.
- Tone tags: `[amused, energetic storyteller]`; characters `[delighted]`, `[mock sad, sighing]`, `[sly, smiling]`, `[furious, shouting]`.
- Music prompt, to adapt to the story:

```
Playful light Middle Eastern folk comedy underscore, plucked oud, soft frame drum and pizzicato, mischievous, starts immediately, steady, no vocals, 90 seconds
```

## Captions
One white word at a time with a dark brown edge. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `Soft 3D cartoon, one funny face or shiny prop, golden light shaft from above`
- **Lettering:** `two lines of bold condensed capitals, first white, second gold, black outline`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

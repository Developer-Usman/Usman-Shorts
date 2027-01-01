# AhtyshamAfzal Old Paper Cartoon

```json
{
 "name": "AhtyshamAfzal Old Paper Cartoon",
 "summary": "Sanjeeda haath se bane log, lambi naak aur bhari palkein; khuli painted jaghein, mitti jaise halke rang, diye ki asli raat, pur-sukoon camera",
 "status": "tested with code, new with AI images",
 "kit": "AhtyshamAfzal",
 "targets": {
  "movement": [40, 80],
  "nearly_still": [0, 35],
  "cuts": [15, 45],
  "colour": [0.45, 0.65],
  "brightness": [0.45, 0.65],
  "words_per_minute": [130, 200],
  "bass_hits": [14, 40],
  "longest_still": 2.0,
  "shots": [30, 60]
 },
 "captions": {
  "y": 1550,
  "size": 78,
  "max_words": 3,
  "max_chars": 16,
  "color": [255, 233, 166],
  "active": null,
  "fade": 0.1,
  "stroke": 8,
  "stroke_color": [42, 21, 14]
 }
}
```

**On platform `code`** the full recipe is `kits/AhtyshamAfzal/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder and rebuilt the same day, after measuring the channel's Short "The Advice That Stopped His Dagger" (first 24 s: movement 45, about 24 cuts, colour 0.60, brightness 0.54, night opening 0.37). Our finished example (21.6 s): movement 49, nearly still 18%, colour 0.56, brightness 0.51, loudness -14.1 LUFS. The movement target is low on purpose: a livelier first version looked like a children's cartoon and was rejected. The cut counter misses cuts between shots of the same colours, hence 15-45. The number of shots for 60-105 s follows from one picture per phrase. Targets not named there are the template's.

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
serious hand-inked 2D illustration, thin dark brown ink lines, muted earth colours, people about three heads tall with a long drooping nose, heavy eyelids and both eyes visible, small fists, plain cloth in one muted colour, large almost empty hand-painted background with soft brush edges, old paper texture, dark corners, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
serious hand-inked 2D illustration, thin dark brown ink lines, muted earth colours, people about three heads tall with a long drooping nose, heavy eyelids and both eyes visible, small fists, plain cloth in one muted colour, vertical 9:16, no text, no logos
```
- Night scenes: add "dark room lit only by one small oil lamp, warm glow, deep brown shadows"
- Backgrounds: drop the people words; add "few objects, no people"
- Objects: drop the people words; one large object, seen close
- If images come out wrong, put at the front: `Flat hand-inked 2D drawing, serious and muted, not 3D, not cute, no big round eyes.`
- Not tried with AI images yet: the first video's 3-shot test decides.

## Motion line
At the end of every video prompt (Flow or another tool):

```
Slow, calm camera drift, small natural acting. The flat hand-inked 2D style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
One picture for each phrase, 0.8-2 s, plain cuts; a short cross-fade only where time or place jumps. The camera drifts in or out by 10-20% and never bounces. Sizes change at every cut: wide, face, hands, object. About a quarter of the shots show only hands or an object.

## Drawing
Serious people about three heads tall: long nose dropping over the lip, both eyes, heavy lids, small fists; line dark brown, never black. One muted cloth colour each. Faces act slowly with a glance, an eyelid or a brow, and the arms are in another position in every shot. Places are large and nearly empty, painted with soft brush edges. At least four different places in 20 s, one of them a real night with an oil lamp. Crowds are ten or more people.

## Colour
Outline `#2b1a12`; skin `#b57d57` `#a87149` `#94603c`; walls and ground `#c0895a` `#b57d4c` `#e0b06a` `#96643f`; wood `#8f5a38` `#6b4028` `#4b2b1b`; clothes cream `#d6cbb2`, maroon `#7d3440`, green `#4d6650`, teal `#4f6b62`, rust `#a8672f`, plum `#5d3a57`; gold `#c79a45`. Everything stays warm, sadness too; blue only in a night window.

## Story tone
- A family, trust or honesty story with a lesson. It opens on the wrong deed, turns on one object shown close, and shows that object again at the end. The channel's own last sentence speaks to the viewer's life, as a gentle thought.
- Here videos are true stories, originals or moral stories (`references/moral-stories.md`), as the user picks; never call a parable true, and say "author unknown" when it is.
- Never show the face or body of a prophet or the faces of companions, and never invent a hadith or a quotation. No blood; stop violence before it happens.

## Voice and music
- The channel speaks Urdu; the kit's example is in English. Use the language the user wants, and ask when it is not clear.
- New music for every story, never the example's.
- Urdu, model `eleven_v4`: narrator Nawaz, `kfFnVLe543TFiiqV24zy`; ordinary man Faraz, `fx4QJs7tfdhakRniHyes`; older or rich man Naqi, `VJLzaEMetiY2qW89X7GM`; a woman was not tried yet.
- English: choose with the user.
- Tone tags: `[gripping storyteller, quick pace]`; `[sad, quiet]` for regret; `[sincere, direct]` for the last sentence.
- Music prompt, to adapt to the story:

```
Emotional South Asian storytelling underscore, starts immediately with low sarangi drone and soft tense santoor pulse, turns warm and hopeful in the middle, ends with a sad solo bansuri flute and soft strings, intimate, no vocals, no heavy drums, 90 seconds
```

## Captions
The style has no text on the picture: on `code` the kit draws none, and an `.srt` goes with the upload. The values above are for `render.py` on the other platforms, or when the user asks for captions. For Urdu use Noto Nastaliq Urdu and check that the letters join.

## Thumbnail
- **Look:** `Serious hand-inked 2D drawing on old paper, muted earth colours, one worried or crying face, the story's object large beside it, dark sepia`
- **Lettering:** `2-3 words in huge condensed gold capitals, dark brown outline`

## What stays ours
Copy the technique, never the property: no characters, presenter, name mark, scripts or stories from the channel, and never its name in a prompt or public text.

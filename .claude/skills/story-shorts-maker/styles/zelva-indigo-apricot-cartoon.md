# Zelva Indigo Apricot Cartoon

```json
{
 "name": "Zelva Indigo Apricot Cartoon",
 "summary": "Flat 2D caricature, bold black outlines, indigo shadows and apricot light, fast flowing camera",
 "status": "tested",
 "targets": {
  "movement": [70, 999], "nearly_still": [0, 25], "cuts": [0, 20], "colour": [0.40, 0.62], "brightness": [0.50, 0.72],
  "words_per_minute": [130, 160], "bass_hits": [14, 40], "longest_still": 2.0
 },
 "captions": {"y": 1550, "size": 84, "max_words": 3, "max_chars": 15, "color": [226, 178, 58], "active": null, "fade": 0.1,
              "stroke": 8, "stroke_color": [20, 14, 10]}
}
```

## Where it comes from
Source: three Shorts by @ZelvaStudio (3.3M, 2.4M views and the newest) and our first video, measured with the same method on 2026-12-19. Our first video followed "cut every 2-3 seconds, small movements, semi-realistic comic style" and the user rightly said it did not look like the reference. These numbers show why:

| | Reference | Our first video |
|---|---|---|
| Movement on screen | 92-137 | 29 |
| Nearly still frames | 1-19% | 50% |
| Hard cuts per minute | about 12-18 | 21 |
| Colour strength / brightness | 0.42-0.54 / 0.56-0.66 | 0.34 / 0.45 |
| Words per minute (one video) | about 145 | 172 |
| Bass hits per minute (one video) | about 21 | about 13 |
| Frame rate | 24 | 30 |

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
2D cartoon illustration, flat solid color fills with almost no shading, bold uneven black ink outlines, exaggerated caricature proportions, simple face with large expressive eyes, sparse ink scratches for texture, softly blurred simple background, two-tone lighting with deep indigo-blue shadows and warm apricot-orange light, bright saturated colors, vertical 9:16, no text, no logos
```
For layers (Claude animates: backgrounds and cut-out figures are separate):

```
2D cartoon illustration, flat solid color fills with almost no shading, bold uneven black ink outlines, exaggerated caricature proportions, simple face with large expressive eyes, sparse ink scratches for texture, two-tone lighting with deep indigo-blue shadows and warm apricot-orange light, bright saturated colors, vertical 9:16, no text, no logos
```
- Backgrounds add "simple shapes" and drop the face words.
- Objects (a ledger, a stamp, a loom bar) also drop "exaggerated caricature proportions, simple face with large expressive eyes" and add "the object has no face, no eyes and no mouth": with the face words, Codex drew a smiling face on a loom bar (video 1).
- If images come out as detailed comic realism, put this at the **front**: `Simple flat cartoon, not realistic, not detailed comic book art.`

## Motion line
At the end of every video prompt (Flow or another tool):

```
Flat 2D cartoon style stays the same. No speed lines, no motion streaks, no new characters or objects appear. No text, no dialogue.
```

## Camera
The camera travels from one story beat to the next inside a continuous move: the gun changes hands, the camera rides up the arm to the old man's face; it flies over a body, up the stairs, to the boy in the doorway. Tools to use:
- **Push-in** to a face, ending in an extreme close-up on the emotional word.
- **Pull-back reveal**: start on a detail, end on the surprising whole.
- **Pass-through**: through a window, a doorway, between legs, past a foreground shoulder.
- **Crane or drone move** that changes height, and **orbits** around a person.
- **Foreground object sweeping past** the lens, or a **whip pan**, to change place or time.
- Big things very near the lens (a gun barrel, a hand, a hat brim) against a small far figure.
Real cuts are for a change of place, a joke, or a shock. A burst of 3-5 quick cuts works once, for a montage ("every day, for years").

Characters act in every shot: they turn, grab, flinch, point, speak. A person standing still with moving hair is a still image.

Faces carry the story: in two Shorts looked at frame by frame (2026-12-20), about half the frames show a face a third of the frame high or more. Wide views are short and hold one clear subject. There are no drawn speed lines; speed comes from blur and passing objects.

## Drawing
Simple cartoon, not detailed comic-book realism: flat fills, wobbly black outlines, caricature shapes (huge body and small head, long nose, tiny mouth), big readable eyes, a few ink scratches as texture. Backgrounds are simpler, soft and out of focus, so the figure pops. Each character is recognisable from the silhouette alone.

## Colour
Two or three colours per scene, strongly opposed: blue or violet shadows against orange, salmon or yellow light, with one accent on the main character. Large areas of a single colour. Night is bright blue, not black. Jungles, forests and storms need the same treatment: deep blue-violet leaves with apricot light, rather than natural green and brown.

## Story tone
- Sentence one is the event. Choosing and building the story itself: see `stories.md`.
- **2-3 short spoken lines by characters** ("Go home, kid.") in their own voices.
- A running count or goal keeps people watching ("Two down, four to go.").
- Dry humour where the story allows it.
- The ending is a **twist fact that changes how the beginning looks**, not a question. The question goes in the pinned comment.

## Voice and music
- Narrator: **Adrian - Cinematic History Storyteller** (`eQ3CIG9xw3bKocVQVkg2`), deep and calm.
- Tone tags: `[calm, serious documentary tone]` at the start, `[quietly]` on the saddest line, `[softly]` on the last line.
- Music prompt, to adapt to the story:

```
Dark emotional cinematic underscore, slow piano and low strings, soft drone, no vocals, no drums, 90 seconds
```
- Claude cannot hear either version; only levels were measured. Loudness was already similar. The reference has more low-frequency hits, so give every big camera arrival, impact and reveal its own sound. Ask the user to compare the narrator and music by ear.

## Captions
Whole phrase at once, 1-3 words, one mustard-yellow colour, heavy black outline, rounded geometric bold font, baseline around 80% of the height, quick fade-in. The values are in the settings at the top.

## Thumbnail
- **Look:** `Thin apricot rim light around the character, warm glow from behind, deep indigo-blue shadows. 2D cartoon illustration, flat color fills, bold uneven black ink outlines, exaggerated caricature proportions, large expressive eyes.`
- **Lettering:** `hand-cut paper capital letters with slightly uneven edges, mustard yellow with a thick dark indigo outline`. The reference uses clean, plain lettering.
- Indigo shadows against apricot light, with the character's accent colour.

## What stays ours
Use the techniques, not the property: no Zelva characters, designs, logo, scripts or retellings of their videos, and don't put the channel's name in an image prompt. Our own signature is the fixed style line, with indigo and apricot light.

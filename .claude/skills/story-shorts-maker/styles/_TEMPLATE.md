# <Style name>

```json
{
 "name": "<Style name>",
 "summary": "<one line the user sees in the style question>",
 "status": "new",
 "targets": {
  "movement": [70, 999], "nearly_still": [0, 25], "cuts": [0, 20], "colour": [0.40, 0.62], "brightness": [0.50, 0.72],
  "words_per_minute": [130, 160], "bass_hits": [14, 40], "longest_still": 2.0
 },
 "captions": {"y": 1550, "size": 84, "max_words": 3, "max_chars": 15, "color": [255, 255, 255], "active": null, "fade": 0.1,
              "stroke": 8, "stroke_color": [0, 0, 0]}
}
```

Optional settings: `"kit": "Name"` (a folder in `kits/`, for platform code), `"platforms": ["code"]` (only these), and the targets `length` [60, 105] and `shots` [14, 20]. Delete this line.

## Where it comes from
<reference the user gave, what was measured and when; or "described by the user, nothing measured">

## Style line
For whole pictures (Flow, or another video tool), at the end of every image prompt, unchanged:

```
<medium, outlines, shading, proportions, faces, background, light, colours>, vertical 9:16, no text, no logos
```
For layers (Claude animates; no background words):

```
<the same without the background words>, vertical 9:16, no text, no logos
```
- Backgrounds: <words to add or drop>
- Objects: <words to add or drop>
- If images come out wrong, put at the front: `<correction>`

## Motion line
At the end of every video prompt (Flow or another tool):

```
<Style> style stays the same. No new characters or objects appear. No text, no dialogue.
```

## Camera
<how the camera moves, how often it cuts, how large faces are>

## Drawing
<figures, faces, lines, textures, backgrounds>

## Colour
<palette per scene, shadows, light, night>

## Story tone
<mood, humour, how the narrator speaks; story rules themselves stay in stories.md>

## Voice and music
- Narrator: <name and voice_id from creative_list_voices, or "choose with the user">
- Tone tags: <start, saddest line, last line>
- Music prompt, to adapt to the story:

```
<mood, instruments>, no vocals, 90 seconds
```

## Captions
<why these values>

## Thumbnail
- **Look:** `<light and drawing words>`
- **Lettering:** `<letter style, colour, outline>`

## What stays ours
<what makes it different from the reference; never its characters, logo, scripts or name>

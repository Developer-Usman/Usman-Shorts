# GeoGlobeTales Satellite Map Cartoon

```json
{
 "name": "GeoGlobeTales Satellite Map Cartoon",
 "summary": "Naqshe ka ajeeb sawal; asli satellite naqsha jo chalta rehta hai, chehre wale mulk, stickers. Sirf code se banta hai",
 "status": "tested with code",
 "kit": "GeoGlobeTales",
 "platforms": ["code"],
 "targets": {
  "movement": [40, 999],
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
  "y": 1405,
  "size": 58,
  "max_words": 4,
  "max_chars": 20,
  "color": [255, 255, 255],
  "active": null,
  "fade": 0.1,
  "stroke": 3,
  "stroke_color": [11, 7, 14]
 }
}
```

**On platform `code`** the full recipe is `kits/GeoGlobeTales/STYLE.md`, with `reference.jpg` and a working example beside it; read `references/code-video.md` first. The sections below are for every platform.

## Where it comes from
Added 2026-12-25 from the user's `CreateNewStyles` folder. Our finished example "Why Namibia Has a Finger" (72 s) measured with `measure.py` on 2026-12-25: movement 40, nearly still 16%, cuts 7 a minute, colour 0.44, brightness 0.57, bass hits 29. A travelling map moves less than characters, so the movement target is 40. Targets not named there are the template's.

## Style line
None: this style is made only on platform `code`. The ground is a real satellite map with real borders, and an image generator would draw both wrong.

## Motion line
None; the camera list in `src/Composition.tsx` moves the map.

## Camera
The camera is the edit: fly, zoom and tilt between places in one take; hard cuts only for a jump in time or to a far place. Something new appears every 2-3 s: a tint, label, route, sticker or face.

## Drawing
Satellite map with thin white borders and sliding clouds; old times as brown parchment. Countries of the story in strong see-through colour with a bright edge and a face, two faced countries at a time at most. Flat stickers with a dark outline. One drawn place that is not a map for the big surprise.

## Colour
Sea `#08263f` to `#2b758a`; main country `#e0452f`; the odd part and key words `#ffc42e` `#ffd84a`; second country `#3b3f4d` with a yellow edge; river `#37b8ff`.

## Story tone
A "why is that like that?" question a person can see on a map: a border, shape, name, route or empty area. One narrator, light tone, one visual joke with the country early and a dry joke as the last line. Numbers checked in two sources, "about" where they differ. The map shows today's borders; say so if the story is older.

## Voice and music
- Narrator: Alex, `sCu4YJz4SIkvqnpzbD70`.
- Tone tags: `[upbeat, curious, slightly amused]`, `[excited]`, `[deadpan]`, `[amused, dry]` for the last line.
- Music prompt, to adapt to the story:

```
Light curious travel documentary underscore, soft marimba and plucked strings, gentle shaker and warm bass, playful but calm, starts immediately, steady and unobtrusive under a narrator, no vocals, 90 seconds
```

## Captions
Small white text with a soft shadow, 2-4 words, key words yellow. On `code` the kit's own `Captions` draws them; the values above are for `render.py`, which uses its own font.

## Thumbnail
- **Look:** `a frame of the video with the glowing country and its face`
- **Lettering:** `none`

## What stays ours
Copy the technique, never the property: no characters, designs, logo, scripts, topics or retellings from the channel, and never its name in a prompt or public text.

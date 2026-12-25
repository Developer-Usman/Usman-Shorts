# Style: RicksClips

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `RicksClips style me video banao`. Chahein to saath mein topic aur length bhi dein, maslan `RicksClips, 60 second, purani ghari`. Kuch na dein to Claude khud topic chunega.

**In one line:** a true curiosity story that opens on someone doing something reckless or strange, then reveals the trick behind it; flat paper-white stick people standing in a realistically lit 3D world, tiny white captions, no headlines.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 48 s, unless the user gives one (the two channel Shorts we opened are 65 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "He Cut His Own Rope" |

## 1. Story
- Topic: **one true invention, trick or strange rule with a hidden reason.** Biggest on the channel: a jar that warned an empire (37M), why perfect railroads fail (36M), why sailors carried storm oil (18M), the shape that saved roller coasters (16M). Its older comedy clips mostly did worse; do not copy those.
- Do not use a topic already on the channel. Check its Shorts list first.
- Check the facts in at least two sources. Avoid "every", "always" and "first ever" unless the source says so. Write down what sources disagree about.
- **One main person** with a clear goal and something to lose. The first sentence shows the person doing the odd thing: "He told them to cut the only rope holding him up."
- One narrator tells it all, in short present-tense sentences. About 135 words for 48 s, 180 for 65 s. At most one short quote.

| Part | Seconds in a 48 s video | Job |
|---|---|---|
| Hook | 0-4.5 | The reckless act is already happening, others react |
| Problem | 4.5-10 | Why it is dangerous, shown as a disaster |
| Set-up | 10-17.5 | Who, where, and the tension rising |
| Turn | 17.5-26 | It happens, and the result surprises everybody |
| Trick | 26-36.5 | "Here's the trick": the hidden mechanism, large and slow |
| Effect | 36.5-43.5 | How it changed the world |
| Today | 43.5-48 | Back to the viewer's own life, echoing the hook |

**The mechanism must be physically right in 3D.** In the example the spring really gets longer as it flattens, and its ends really land on a tooth of the rack.

## 2. Look
- **Places and objects: 3D with real light.** Standard materials, one strong warm sun with soft shadows, sky fill, studio reflections on metal, wood grain, bricks, marble. **No ink outlines on 3D things.**
- **Far background on its own layer, blurred 7 px**, like a camera lens. Light shafts across the picture, soft dark edge.
- **People: flat 2D with a black outline**, standing in the 3D place and **throwing a real shadow** (`Ghost`). Off-white head about a third of the height, white eyes with black dots, pink cheeks, cloth body with a shaded side, thin black arms and legs, one clear hat or hairstyle.
- Each scene has its own light: bright hall, gloomy brick warehouse, sunset city, clean modern cabin.
- Words in the picture appear only on real signs in the scene ("1854 / NO RIDERS").

| Use | Colours |
|---|---|
| Ink on people | `#1b1420` |
| Skin | `#ffffff` to `#dcc3b4` |
| Sun: day / gloom / sunset / cabin | `#ffe0a8` `#ffc27a` `#ff9a52` `#fff0d8` |
| Sky | `#3f8fe0` to `#fff0cc` |
| Accents | teal `#2c7f86`, gold `#f0bd4c`, red `#d8343c` |
| The key object | `#e2552f`, used for nothing else large |

The finished picture gets `saturate(1.28)` in `Shot`; without it the colour check failed (0.37).

## 3. Camera and acting
- One shot for each sentence, 1.5-6 s, **under 20 cuts a minute**. Every shot moves, and `Shot` adds a small hand-held drift.
- Move between wide, close-up of the object, and medium of the person. Push into the mechanism for the trick.
- Impact: camera shake, splinters or sparks, dust.
- **Slow the key moment down** and let the hat fly up, hands go up, rope curl.
- Keep faces above the captions (top 1330 px). People at x -1.6 to +1.6 with the camera about 9 units away; further out they are cut off.
- Faces: half-closed confident eyes, wide-eyed scream, grin. The narrator is not on screen, so mouths do not follow the voice.

## 4. Text on screen
| Text | Setting |
|---|---|
| Captions | Montserrat 900, 78 px, white, 18 px black stroke, top 1330 px. **1-3 words**, normal sentence case; separate with `\|` in `voice.json` |
| Headlines, arrows, bubbles | None |

Write years as numbers in the caption ("1854") but as words in the voice prompt. `voice.py` wants one start time for each caption word, so give "1854" only the start of its first spoken word.

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Arlo, `RckSZHfvva0yOVRPzRfv`, model `eleven_v4`, tags `[fast, gripping storyteller]`, `[tense]`, `[fast, curious storyteller]` for the trick, `[warm, amused]` for the end |
| Music | `eleven_music_v2_5`, instrumental, 2 s longer than the video: "Cinematic storytelling underscore for a true history story, starts immediately with ticking pizzicato strings and low pulsing cello, suspense builds until second 20, then a bright confident lift with warm strings, light piano and steady percussion to the end, no vocals" |
| Effects | `gasp`, `cheer`, `chop`, `crash`, `lock`, `workers`, `whoosh`, `pop`. All in `template/public/` |

Music volume 0.20, faded out over the last 1.5 s. Split the narration into 2-3 generations at the big turns. The voice is our own choice, not the channel's. The example cost about 840 credits.

## 6. Code parts to reuse
| File | What it gives |
|---|---|
| `src/World.tsx` | `go` timing, `project` (3D point to screen), `Layer` with light presets `DAY` `GLOOM` `SUNSET` `LIFT`, textures drawn in code, `Box`, `Tube` (ropes), `Fray`, `Sign`, `Barrel`, `Crate`, `Ghost`; places `HallFar`/`HallFloor`, `Warehouse`, `Store`, `City`, `Cabin` |
| `src/People.tsx` | `Person` with a `Look` (coat, hat, hair, beard, dress, back view) and a `Pose` (hands, eyes, mouth, lean, walk, hat, axe) |
| `src/Overlay.tsx` | `Captions` |
| `src/Shots.tsx` | `Shot`: blurred distance, 3D stage, people, 3D in front; fifteen example shots |

Things that must hide people go in `front`. **Make a new main person, new places and new objects for every video**; Otis, the hoist and the axe man belong to the example. The light, materials, `Shot` and `Person` stay.

## 7. Titles and thumbnail
3-7 words, no emoji: "Why/How X...", "The [Thing] That...", "He [Reckless Act]". Example: "He Cut His Own Rope". Thumbnail: a strong frame from the video, the person large beside the key object, no added text.

## 8. Pass marks
Movement 70+ (example 83), nearly still under 25% (20%), cuts under 20 a minute (13.75), colour 0.40-0.62 (0.44), brightness 0.50-0.72 (0.72, marked just over; keep new videos a little darker), loudness -14 LUFS (-14.4).

## 9. Limits
- Copy the technique, not the property: no characters, logo, scripts or topics from the channel.
- The channel's 3D is more detailed than ours, and our distant crowd is simple.
- Sources of this sheet: the channel's full Shorts list, 10 frames of its two biggest Shorts (their sound was not heard), and our finished video.

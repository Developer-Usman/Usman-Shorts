# Style: Leapy

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `Leapy style me video banao`. Chahein to saath mein topic aur length bhi dein, maslan `Leapy, 40 second, samandar mein phansa aadmi`. Kuch na dein to Claude khud topic chunega.

**In one line:** a true story of someone in danger who does something that looks insane, and it works; flat big-headed people with thick black outlines, lit by the scene, in a dark cinematic 3D world, with rounded white captions.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 20 s, unless the user gives one (the two channel Shorts we opened are 59 and 65 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "He Lit a Match in a Wildfire" |

## 1. Story
- Topic: **one true survival, escape or clever-trick story where the right move looks crazy.** Biggest on the channel: a prisoner everybody thought was mad (11M), a man who flooded his own submarine (7.1M), doctors who poured beer into a dying man (3M), a chimney dropped with one match (1.5M). Most of its other Shorts have 16-60K.
- Do not use a topic already on the channel. Check its Shorts list first.
- Check the facts in at least two sources. Leave out any line the sources do not clearly support.
- **The danger is already there in the first sentence.** No year, place or name at the start: "A wall of fire is seconds behind them." Give the name near the end.
- Present tense, sentences of 3-12 words. About 58 words for 20 s, 115 for 40 s, 175 for 60 s.
- **One other person doubts it out loud** in a short shouted or mocking line. If the line is invented, say so in `SCRIPT.md` and in the reply.
- When people died, turn quiet and respectful for that sentence: no jokes, no bodies, no gore.

| Part | Seconds in a 20 s video | Job |
|---|---|---|
| Danger | 0-2.4 | The threat is right behind them |
| Crazy act | 2.4-4.9 | He stops and does the opposite of sense |
| Doubt | 4.9-6.1 | "Are you crazy?!" |
| Doing it | 6.1-9.1 | The act, step by step |
| Test | 9.1-12.5 | The danger arrives at full strength |
| Why it works | 12.5-14.1 | One plain sentence with a picture that explains it |
| Cost and name | 14.1-17.8 | What it cost, who he was |
| Last line | 17.8-20 | What the trick is called or changed |

For 40-60 s, lengthen "Doing it" and "Test" and add a second doubt; do not add a slow introduction.

## 2. Look
- **World: 3D, dark and cinematic.** One strong light that belongs to the story (fire, lamp, moon, window) against dark blue, black or brown. Light flickers, and smoke, sparks, snow, dust or bubbles are always in the air.
- **People: flat 2D**, near-white round head about a third of the height, thick black outline, dot eyes or half-closed lids, small mouth, thin black limbs, one clear hat or hairstyle each. Different coat colour for every person.
- **People take the light of the scene**: a warm rim glow in the night filter of `Shot`, plain light in `day` shots, and a soft dark shadow under the feet.
- Dark edges (vignette) in every shot.
- **Change the world after the climax**: burning night to cold, pale morning. The change of colour tells the viewer it is over.

| Use | Colours |
|---|---|
| Ink on people | `#1b1420` |
| Skin | `#ffffff` to `#dcc3b4` |
| Fire, dark to bright | `#8c0a03` `#ff5405` `#ffb81f` `#fff7ad` |
| Night sky and burnt ground | `#09050d` to `#26241f` |
| Morning | sky `#4d80cc` to `#ffbd73`, hills `#9e859e` `#665c80` |
| Main person's coat | `#c79a5a`, used for nobody else |

## 3. Camera and acting
- One shot for each sentence, 1.2-3.8 s; the channel cuts about 8 times in 20 s. **One or two soft dissolves** (8-12 frames) where time passes; plain cuts everywhere else.
- Every shot moves: `Shot` adds a hand-held drift, and `shake` 0.03 (calm) to 0.15 (impact).
- Push in on the crazy act, so face and object fill the picture. Go up high once, for the shot that explains why it works.
- The main person stays calm with half-closed lids while everybody else screams. That contrast is the style.
- Keep people at x -1.3 to +1.3 with the camera 6-7 units away; further out they are cut off. A person lying down needs the feet at about x -1.2.
- `blink(t, offset)`: check that no blink lands on the key moment.

## 4. Text on screen
| Text | Setting |
|---|---|
| Captions | Nunito 900, 92 px, white, 19 px black stroke, top 1385 px. **1-3 words**, normal sentence case; separate with `\|` in `voice.json`. Spoken lines of people in quotation marks |
| Headlines, arrows, bubbles | None |

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Arlo, `RckSZHfvva0yOVRPzRfv`, model `eleven_v4`, tags `[fast, tense storyteller]`, then `[quiet, serious]` for the cost |
| The doubter | Alex, `sCu4YJz4SIkvqnpzbD70`, `[shouting, panicked]`. For a woman pick a voice with `creative_list_voices` |
| Music | `eleven_music_v2_5`, instrumental, 2 s longer than the video: "Dark cinematic survival underscore, starts immediately with urgent low strings and a racing pulse, tension peaks at 12 seconds, then drops to a quiet, sad solo piano with soft strings to the end, no vocals, 22 seconds" (move the peak to your own climax) |
| Effects | `wildfire`, `match`, `boom`, `steps`, `gasp`, `whoosh`. All in `template/public/` |

Music 0.26. One steady sound of the danger runs under the whole first part, swells at the climax (0.55) and dies away before the quiet part. Generated background effects can come out very soft; the fire needed +17 dB. Silences inside a recording can be cut by splitting it into files, as the example does. The voices are our own choice, not the channel's. The example cost about 390 credits.

## 6. Code parts to reuse
| File | What it gives |
|---|---|
| `src/World.tsx` | `go` timing, `project` (3D point to screen), `Layer`, `Shader`; `Sky` (smoky night or pale morning with hills), `Ground` with 15,000 moving grass blades and a burnt patch that grows (`burn`, `c`), `Flame`, `Front` (wall of fire), `Ring` (fire around a patch), `Trees`, `Crosses` |
| `src/People.tsx` | `Person` with a `Look` (coat, hat: felt, helmet, cap, top, bowler, bonnet; hair, beard, moustache, dress) and a `Pose` (hands, eyes, mouth, lean, walk, match, soot) |
| `src/Overlay.tsx` | `Captions` |
| `src/Shots.tsx` | `Shot`: 3D behind, shadows, people with rim light, 3D in front, sparks, dark edges; `run` pose; eight example shots |
| `src/Composition.tsx` | `SHOTS` with optional dissolve frames, `SFX` table |

- The hill falls away from the viewer: put everything on it with `at(x, z)`, which uses `hill(z)`. For a flat floor set `SLOPE` to 0.
- The materials here are unlit and coloured in the shader. **For rooms, metal, wood or machines** take `Layer` with its light presets, textures, `Box`, `Tube` and `Sign` from `styles/RicksClips/template/src/World.tsx`, and pass the lit room to `Shot` as `under`, with `rim` as the r,g,b of the light on people. `GLOOM` is too bright here; this moonlight was tested: `{ sun: "#9fc0ff", power: 1.5, from: [5, 8, 6], sky: "#3a5a9a", ground: "#141020", fill: 0.55, env: 0.08 }` with `rim="120,170,255"`. For brick and wood rooms this works as it is.
- In GLSL, `smoothstep(a, b, x)` needs a smaller than b.
- Shot times are written in seconds of the whole video; change them with the voice.

**Make a new main person, new places and new objects for every video.** Dodge, his crew, the fire and the crosses belong to the example; `Shot`, `Person`, captions and the light idea stay.

## 7. Titles and thumbnail
6-10 words, mostly no emoji: "Why He [Strange Act] To [Goal]", "He [Did Reckless Thing]...", "They thought he was crazy, but...". Example: "Why He Lit a Match in a Wildfire". Thumbnail: the crazy act up close, calm face, danger filling the background, no added text.

## 8. Pass marks
Movement 70+ (example 185, fire moves a lot), nearly still under 25% (4%), cuts under 20 a minute as measured (6; the tool misses cuts between two fire shots, the real number is 7 changes in 20 s), colour 0.40-0.62 (0.60), brightness 0.50-0.72 (0.59), loudness -14 LUFS (-14.3).

**Night stories without fire will measure too dark.** The channel's submarine Short measured about 0.30 with our browser script, which is not the same tool. Keep faces and captions clearly readable, and say in the reply that the mark was missed on purpose.

## 9. Limits
- Copy the technique, not the property: no characters, logo, scripts or topics from the channel.
- The channel's worlds look more realistic than ours; our fire and ground are a little cartoon-like.
- Our own places are a hillside at night and in the morning. Rooms can come from RicksClips; sea or city must be built.
- Sources of this sheet: the channel's full Shorts list, 10 frames of its two biggest Shorts and a 20 s measurement of one (their sound was not heard), and our finished video.

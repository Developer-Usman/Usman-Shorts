# Style: YouChangeHistory

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `YouChangeHistory style me video banao`. Chahein to saath mein topic aur length bhi dein, maslan `YouChangeHistory, 60 second, escalator ke brush`. Kuch na dein to Claude khud topic chunega.

**In one line:** an everyday thing is built in a strange way, someone laughs at it, a side-by-side test shows why it is right; bright outlined 3D objects, simple stick-figure people, red arrows, speech bubbles.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 35 s, unless the user gives one (the channel's two Shorts we opened are 58 and 65 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "His Lid Fell Down Its Own Hole" |

## 1. Story
- Topic: **one real object everybody has seen and nobody has explained**: roads, trucks, bridges, tools, houses, aircraft. Biggest on the channel: a bridge built six inches too short (15M), walls with doors inside a fuel tank (4.6M), cuts in a saw blade (2.1M), truck wheels up in the air (1.4M). History curiosities also work (the Pope paying someone to doubt saints, 3.9M).
- Do not use a topic already on the channel. Check its Shorts list first.
- Check the facts in at least two sources. The two rivals and their contest are invented; the engineering must be true. Avoid "every" and "always" unless the source says so.
- **Two rivals:** one does the odd thing, one mocks it. The mocking line comes back at the end from the other mouth ("Nice frisbee!" then "Need a frisbee?").
- About 85 words for 35 s, 145 for 60 s. Short sentences, present tense. Two or three character lines of 1-4 words.

| Part | Seconds in a 35 s video | Job |
|---|---|---|
| Hook | 0-4 | The strange thing already happening, headline and red arrow |
| Rivals | 4-8.5 | The two versions side by side |
| Mock | 8.5-11 | Speech bubble, the other one deadpan |
| Test | 11-18 | The normal version fails, big and funny |
| Why | 18-29 | The reason as a demonstration with arrows, wrong one first, right one second |
| Extra use | 29-33 | One more benefit, as a visual joke |
| Payback | 33-35 | The mocking line returned |

**The mechanism must be physically right in 3D.** Work out the sizes first. In the example the hole is 1.8 wide and the lid 2.0, so the square really passes along the 2.55 diagonal and the disc really jams.

## 2. Look
- **Objects and places: 3D** with two-tone shading, thin even black outline, lively textures (asphalt specks, bricks, windows).
- **People: flat 2D**, standing in the 3D street: big head (about a third of the height), white round eyes with black dots, thin black stick arms and legs, small body, one clear hat or hairstyle. The shape of each person can match their object (square man, round woman).
- Give the two rivals' objects two opposite colours and keep them all through the video.
- Bright daytime, blue sky, white clouds. Night or storm only if the story needs it.

| Use | Colours |
|---|---|
| Ink | `#120a1c` |
| Sky | `#3f9fe8` to `#d9f0fa` |
| Road / pavement | `#656cae` / `#f7d486` (greyer ones failed the colour check) |
| Buildings | `#58aef0` `#ff86a6` `#f2c14e` `#e4664f` |
| Rival A / rival B | `#ff7a45` / `#2fc4b2` |
| Headline yellow, arrow red | `#ffd83d` `#e8322f` |

## 3. Camera and acting
- One shot for each sentence, 1.5-6 s, **under 20 cuts a minute**. Every shot drifts, pushes in or circles.
- Show the mechanism large and from above; show jokes at eye height.
- Truck, crash or impact: camera shake. Fall: straight from high above.
- Two-shot: camera about 6-7 units away, people at x about -1 and +1.
- Faces are simple and strong: deadpan half-closed eyes, wide-eyed scream, closed-eye laugh. Mouth follows the loudness of the voice.

## 4. Text on screen
| Text | Setting |
|---|---|
| Captions | Poppins 800, 80 px, white, 17 px stroke, top 1370 px. **1-3 words**; separate with `\|` in `voice.json` |
| Headline | Poppins 900, 140-230 px, line one white, line two yellow, top about 190 px, 1-3 words, on the exact spoken word |
| Arrow | Curved red with white edge, its tip on the mystery part, small bounce. Only in the hook and where the eye may miss something |
| Speech bubble | White, thick black edge, Archivo Black. While it shows, the caption is hidden (`hide` in `Composition.tsx`) |

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Perseus, `Rop9NaPffS0Pc9XGkEti`, model `eleven_v4`, tag `[amused, brisk storyteller]`; `[curious, clear explainer]` for the reason |
| The mocker | Alan Ace, `1riC9LCgsmhq4ZULTvAz`, tags `[mocking, laughing]`, `[panicked, shouting]` |
| The smart one | Laura, `FGY2WhTYpPnrIDTdsKH5`, tag `[dry, smug]`, needs about +5.5 dB |
| Music | `eleven_music_v2_5`, instrumental, length of the video: "Quirky upbeat cartoon explainer underscore, bouncy upright bass, pizzicato strings, finger snaps, light brushed drums, curious and cheeky, starts immediately, steady, no vocals" |
| Effects | `pop` on headlines and bubbles, `whoosh` on camera moves, `clank`, `fall`, `roll`, `truck`. All in `template/public/` |

Music volume 0.22, faded out before the last line. The narrator voice is our own choice, not the channel's.

## 6. Code parts to reuse
| File | What it gives |
|---|---|
| `src/World.tsx` | `go` timing, `project` (3D point to screen), `Layer`, `Sky`, `Street` (with holes), `Truck`, `Ruler`, `Splash`, `Hulled` outline for hard-edged shapes, textures drawn in code |
| `src/People.tsx` | `Gus`, `Mira` with `Pose`: hands, eyes, mouth, lean, walk |
| `src/Overlay.tsx` | `Captions`, `Big`, `Arrow`, `Bubble` |
| `src/Shots.tsx` | `Shot`: 3D behind, people, 3D in front; ten example shots |
| `src/cel.tsx` | Two-tone shading and outlines |

Things that must hide people (a truck, a lid being carried) go in `front`. **Draw new people and new objects for every video**; Gus, Mira and the lids belong to the example.

## 7. Titles and thumbnail
"Why...?" or "He/Her [odd thing]... On Purpose", plus one emoji: "Why Do Round Lids Never Fall In? 🕳️", "His Lid Fell Down Its Own Hole 😳". Thumbnail: the mystery part very large, one or two words (white, then yellow), one red arrow, a small shocked person.

## 8. Pass marks
Movement 70+ (example 106), nearly still under 25%, cuts under 20 a minute (example 14), colour 0.40-0.62 (0.43), brightness 0.50-0.72 (0.72), loudness -14 LUFS.

## 9. Limits
- Copy the technique, not the property: no characters, logo, scripts or topics from the channel.
- The channel's backgrounds are more detailed than ours.
- Sources of this sheet: the channel's full Shorts list and thumbnails, 11 frames of two top Shorts (their sound was not heard), and our finished video.

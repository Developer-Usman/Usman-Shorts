# Style: AhtyshamAfzal

![Frames, people, poses and places of the kit](reference.jpg)

**Istemal:** likhein `AhtyshamAfzal style me video banao`. Chahein to saath mein kahani aur length bhi dein. Kuch na dein to Claude khud kahani chunega.

**In one line:** serious hand-inked people with long noses and heavy eyelids, standing in large, almost empty painted places; muted earth colours, real lamp-lit nights, a calm camera, and one picture for every phrase.

Rebuilt 2026-12-25 from the channel's Short "The Advice That Stopped His Dagger" (3.9M views) and frames of two others. The first version of this kit was too bouncy and too much like a children's cartoon; the user chose this one.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Voice language | Urdu or English, as the user wants. Title in English |
| Working example | [template/](template/), "He Fooled The Prison With A Ghost", 21.6 s |

## 1. Story
- The channel tells family, marriage, trust and honesty stories with a lesson; its biggest are advice that stopped a dagger, a mother's heart, a blind husband. Do not use a story already on the channel: check its Shorts list first. The look also carries true stories, as the example shows.
- Never call a parable a true story, and say "author unknown" in `SCRIPT.md` when it is.
- **Sentence one is the wrong, strange or shocking thing already happening**, with no place, year or greeting.
- **One object carries the story** (key, glass, dagger). Show it close at the start or the turn, and again near the end.
- One or two short lines by characters, each in its own voice. A lesson story ends on the viewer's own life, as a gentle thought.
- Never show the face or body of a prophet or the faces of companions, and never invent a hadith or a quotation. No blood; stop violence before it happens.

## 2. Look
- **People:** about three heads tall and serious. Long nose that drops over the lip, both eyes visible, heavy lids, small fists, thin dark brown line (`INK`, `#2b1a12`), never black. One muted cloth colour for each person. Never cute, never big round eyes; children get larger eyes and a short nose, nothing more.
- **Places:** large painted walls, sky and ground with few things in them, soft brush edges, blotchy paint. At least four different places in 20 s.
- **Nights are really dark.** `night={[x, y, radius]}` on `Shot` puts lamp light at that point; draw a `Lamp` there. The channel's 3.9M Short opens in one (brightness 0.37). Follow a night with a day scene.
- **Finish:** paper blotches, fine grain, dark corners, a few specks of dust. All in `Finish`.
- Sadness stays warm: evening or lamp light, not blue. Blue only in a night window.

| Use | Colours |
|---|---|
| Outline | `#2b1a12` |
| Skin | `#b57d57` `#a87149` `#94603c`, shade `#865638` |
| Walls and ground | `#c0895a` `#b57d4c` `#e0b06a` `#96643f` |
| Wood | `#8f5a38` `#6b4028` `#4b2b1b` |
| Clothes | cream `#d6cbb2`, maroon `#7d3440`, green `#4d6650`, teal `#4f6b62`, rust `#a8672f`, plum `#5d3a57` |
| Gold | `#c79a45` |

## 3. Camera and acting
- **One picture for each phrase, 0.8-2 s** (example: 17 shots in 21.6 s). Plain cuts; a cross-fade of 8-10 frames only where time or place jumps (fourth value in `SHOTS`).
- The camera drifts: `from` and `to` in `Shot`, about 10-20% of zoom in a shot. No bounce, no snap, no overshoot.
- Sizes change at every cut: table, face, hands, wide. A quarter of the shots show only hands or an object.
- **Faces act, slowly.** A glance (`look`), an eyelid (`lid`), a brow (`brow`), one hand. `mood="awe"` for someone who believes, `"smile"`, `"sad"` with `tear`. A thick moustache reads as a frown: use `awe` or `smile` when he is not angry.
- **Another arm position in every shot.** Use `arms` and never the same one twice in a row; both fists forward in shot after shot was a fault of the second version.
- A gesture that matters (salute, handing over) begins in the first 5 frames and is then held; shots are too short for a late one.
- Give the last shot something to do: people pass behind, two glance at each other, one sighs.
- Two people only standing and talking measure 15-27 in movement and look frozen. Give one of them a gesture, a step or a turn of the head within the shot, and a little more camera.
- A crowd is ten or more people in two rows, not three.

## 4. Text on screen
None. An `.srt` goes with the upload. If the user asks for Urdu captions in the picture, use Noto Nastaliq Urdu from `@remotion/google-fonts` and check the letters join.

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Urdu narrator | Nawaz, `kfFnVLe543TFiiqV24zy`, model `eleven_v4`, tags `[gripping storyteller, quick pace]`, `[sad, quiet]` for regret, `[sincere, direct]` for the last sentence |
| Ordinary man | Faraz, `fx4QJs7tfdhakRniHyes` |
| Older or rich man | Naqi, `VJLzaEMetiY2qW89X7GM` |
| Woman, child | Not tried yet: choose with `creative_list_voices` |
| English narrator | Choose with the user |
| Effects | `template/public/`: `brick` (digging), `clatter`, `crack`, `whoosh`, `stamp`, `cheer`, `garden`, `key`, `door`, `pop`, `boing` (too playful for this look) |

- **Every story gets its own music**, 2 s longer than the video. The example's `music.mp3` is not copied into a new video on purpose. Prompt to adapt, with the times of your own turns: "Emotional South Asian storytelling underscore, starts immediately with low sarangi drone and soft tense santoor pulse, at N seconds turns warm and hopeful, at N seconds a sad solo bansuri flute with soft strings to the end, intimate, no vocals, no heavy drums". For a story from elsewhere, change the instruments.
- Every speaker equally loud: measure each spoken line in the MP4; all within 2 LUFS. Urdu recordings came with long pauses: cut them and speed the voice up by about 13%.
- Give every close-up of an object its own sound.

## 6. Code parts
Look at all people, arms and poses with `code_video.py still 0 --comp Cast --out _work/cast.png` before planning shots.

| File | What it gives |
|---|---|
| `src/Art.tsx` | `Person`, `Head`, `Arm`, `Hand`, `BigArm` (close-up of a hand, with `finger`), `LOOK` (every person's colours, hat, hair, face), objects `Lamp`, `Board`, `Glass`, `GlassTop`, `Chest`, `Shovel`, `Case`, `Ghost` |
| `src/Shots.tsx` | `Shot` (place, camera, blur, lamp light), `Shade` (shadow on the wall), `lid()` blinking, `breathe()`, 17 example shots |
| `src/Places.tsx` | 15 painted places |
| `src/Overlay.tsx` | `Finish` |
| `src/Composition.tsx` | `SHOTS` with cross-fades, `Cast`, `Place` |

**People** (`who`):
| | |
|---|---|
| South Asian | `aurat` woman, `amma` old woman, `bacha` boy, `bachi` girl, `buzurg` elder with a white beard, `kisan` farmer in a turban, `tajir` merchant, `jawan` young man, `sipahi` policeman |
| Early 1900s | `jones`, `hill`, `c1` `c2` `c3` soldiers, `boss` officer, `talker` clerk in a fez, `doctor` |

- **New person for every main character:** copy a line of `LOOK` and change colours and face: `nose` 0.3-1.3, `jaw` 0-30, `chin` -8 to 14, `wide` 0.95-1.12, `size` (height against a man), `headK`, `hat` (`turban` `topi` `dupatta` `fez` `cap` `kalpak`), `tache`, `beard` (`goatee` `full` `long`), `old`, `bald`, `woman`, `skirt` (long kurta), `vest`. The two heroes of the example belong to it.
- **`pose`:** `stand`, `walk` and `run` (with `walk={frame * 0.34}`, run 0.5), `sit` (seat at height 240), `floor` (cross-legged), `kneel`, `lie`. Falling: rotate a standing person from 0 to -90 around the feet in 8-10 frames, then cut to `lie`. A lying person reaches 1050 to the left of its x (at scale 1): put it at x 900 or more, scale 0.8.
- **`arms`:** `rest`, `belt`, `chest`, `pray`, `think`, `weep`, `give`, `stop`, `point`, `hug`, `up`. Own positions: `near` and `far` hand as `[x, y]`, with `nearHand` `"fist" | "open" | "point" | "flat"`, `nearTurn`, `prop`. The prop is drawn behind the fingers: something as small as a key vanishes there, so make it at least 120 long or cut to a `BigArm` close-up.
- Hug: two people 260 apart (at scale 1), the right one `scale(-1 1)`, both `arms="hug"`, eyes closed.
- Everybody looks right. Left is `scale(-1 1)`; on a coat with writing or a badge look twice.

**Places** (`bg`): `hut` (night), `door` (night), `lane`, `hills`, `yard`, `ward`, `road`, `sea`, `table` (from above), `home`, `bazaar`, `village`, `mosque` (outside), `court`, `forest`. For a new one add a painting to `Places.tsx` (drawing area 1080x1920 with 210 more at the sides and 290 above and below) and to `PLACES`, then run `code_video.py places <name>`: it is painted once as a picture, because the brush filter is too slow for every frame. `bz`, `bx`, `by` on `Shot` enlarge or move the place, so one place serves several shots.

three.js is not used.

## 7. Titles and thumbnail
3-8 English words, a person and a deed: "He Trusted the Wrong Brother". Thumbnail: one worried or crying face, the object large beside it, 2-3 words in huge condensed gold capitals on dark sepia.

## 8. Pass marks
| | Channel's Short, first 24 s | Example | Aim |
|---|---|---|---|
| Movement | 45 | 49 | 40-75 |
| Nearly still | - | 18% | under 35% |
| Real cuts | about 24 in 24 s | 17 shots in 21.6 s | one per phrase |
| Colour | 0.60 | 0.56 | 0.45-0.65 |
| Brightness | 0.54 | 0.51 | 0.45-0.65 |
| Loudness | - | -14.1 LUFS | -14 |

The tool counts fewer cuts than there are (22 a minute in the example), because neighbouring shots share their colours. Do not add movement to reach the 70 of other styles: that is what made the first version look wrong.

## 9. Limits
- Copy the technique, not the property: no characters, presenter, name mark, scripts or stories from the channel.
- The channel's paintings have more detail, and its hands are finer. People are seen from the front three quarters only: no back view, no true profile. No animals, cart or rain yet; draw them when a story needs them.
- No writing in the places, and none on the mosque.
- The old kit ("He Built His Own Punishment", mason and key) is in the user's `CreateNewStyles/styles/AhtyshamAfzal`.

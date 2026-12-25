# Style: zelvastudio

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `zelvastudio style me video banao`. Chahein to saath mein kahani aur length bhi dein, maslan `zelvastudio, 30 second, Titanic ki kahani`. Kuch na dein to Claude khud sachi kahani chunega.

**In one line:** a true, tense story as a flat 2D cartoon with thick black outlines, blue-violet shadows, apricot-orange light, a camera that never stops, and an ending fact that changes how the beginning looks.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 30 s, unless the user gives one (our test was 10 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "The Missiles That Were Never There" |

## 1. Story
- A **true story**: war, escape, invention, crime, a decision under pressure. Check the facts in sources, and say which parts are dramatised.
- Sentence one is the danger or the strange event itself. No introduction, no "Did you know".
- A number or a goal to follow ("Two down, four to go").
- 1 line by a character in a 10 s video, 2-3 in a longer one, each in its own voice.
- The last line is a **twist fact**, not a question.
- 130-160 words a minute: about 25 words for 10 s, 70 for 30 s, 140 for 60 s.

| Part | Share of the video | Job |
|---|---|---|
| Hook | first 15% | The danger, already happening |
| Pressure | to 45% | Who must act, and how little time there is |
| Decision | to 60% | The character speaks |
| Doubt | to 75% | Push into the face or eye |
| Twist | the rest | Reveal, wide and bright |

## 2. Look
- Flat colour, **two tones only**: one lit, one shadow, with a hard edge. No gradients on people, no gloss, no soft shadows.
- Thick, slightly uneven black outline on everything. Ink colour `#120a1c`, never pure black.
- Caricature: long face, big nose, small mouth, very large eyes, a few scratch lines, a sweat drop.
- Backgrounds are simpler than people, and often blurred.
- The outline wobbles a little every 3 frames, like hand drawing (`Boil`).

| Use | Colours |
|---|---|
| Ink and black | `#120a1c` |
| Shadow blues | `#1d1750` `#2a2470` `#3a3296` `#4d44b4` |
| Violet and magenta | `#7a2f7d` `#c04a78` `#c8405a` |
| Apricot light | `#ff8f5e` `#ff9a6b` `#ffb87a` `#ffc27a` |
| Accent red, sun yellow | `#ff4a36` `#ffe08a` |
| Sky | `#4a3fc4` to `#b765b8` to `#ff9a6b` to `#ffc27a` |

Two or three strong colours in each scene, blue against orange. Night is bright blue, not black.

## 3. Camera and acting
- The camera moves in every shot: push-in to a face, pull-back reveal, whip pan, pass-through, flight.
- Join scenes by movement or a matching shape (red dots in the pupil become the missiles). Use hard cuts only for a shock or a new place, **under 20 a minute**. The 10 s test had 60 a minute, which is too many; do not copy that.
- About half the video shows a large face.
- People act all the time: eyes dart, brows lift, mouth speaks, body shakes.
- Small camera shake on danger; one flash at the twist.

## 4. Captions
Jost 800, 104 px, mustard `#f2c53d`, 20 px stroke `#120a1c`, top at 1485 px. **1-3 words as one phrase**, about 15 characters at most. In `voice.json`, separate phrases with `|`.

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Adrian, `eQ3CIG9xw3bKocVQVkg2`, model `eleven_v4` |
| Tags | `[urgent, serious documentary tone]` at the start, `[quietly]` on the sad or doubtful line, `[softly]` on the twist |
| Character | Choose to suit the person. The Soviet officer was Maxim, `IGRoDkfYV2Frq7Ly0PRu` |
| Music | `eleven_music_v2_5`, instrumental, video length plus 4 s: "[genre] underscore, starts immediately at full tension with pulsing low strings and a ticking pulse, at [twist second] it drops away and opens into warm hopeful piano and soft strings, no vocals, no drums" |
| Effects | Boom on each arrival or reveal, whoosh on each whip, heartbeat on doubt. `boom`, `whoosh` and `heart` are in `template/public/` |

Music volume 0.5 under the voice, falling to 0.1 at the end.

## 6. Code parts to reuse
| File | What it gives |
|---|---|
| `src/cel.tsx` | `Cel` two-tone shading, `Ink` outline, `Toon` and `ToonBox` outlined 3D shapes |
| `src/Scenes.tsx` | `Cam`, `Canvas3D`, `Boil`, `shake`; five example scenes |
| `src/Officer.tsx` | Pattern for an SVG face with mouth, eyes, lids, brows, sweat |
| `src/Props3D.tsx` | `CloudSea`, `Missile`, `Satellite` |

three.js makes places, vehicles and objects. SVG makes people. **Draw new characters and places for every story**; do not reuse the officer unless the story has a Soviet officer.

## 7. Titles
A contradiction in plain words plus one emoji: "The Missiles That Were Never There ☀️", "He Ignored Five Nuclear Missiles 😨".

## 8. Pass marks
Movement 70+, nearly still under 25%, cuts under 20 a minute, colour 0.40-0.62, brightness 0.50-0.72, loudness -14 LUFS.

## 9. Limits
- Copy the technique, not the property: no Zelva characters, logo, scripts, or stories retold from their videos.
- People drawn in code are simpler than the channel's artwork.
- Sources of this sheet: 3 frames of one top Short seen in this project, the user's own earlier measurements of three Zelva Shorts, and our finished video.

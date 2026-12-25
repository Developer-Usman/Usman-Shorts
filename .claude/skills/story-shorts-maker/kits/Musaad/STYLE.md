# Style: Musaad

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `Musaad style me video banao`. Chahein to saath mein kahani aur length bhi dein, maslan `Musaad, 60 second, Juha aur gadha`. Kuch na dein to Claude khud kahani chunega.

**In one line:** a short, clever and funny story from the Muslim world as a soft 3D cartoon, with round big-headed characters, an old mud-brick town, golden light, and one white word on screen at a time.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 30 s, unless the user gives one (the channel's top Short is 131 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "The Pot That Had a Baby" |

## 1. Story
- Best fit: a **clever trick, a fair judgment, or a greedy person caught by their own logic**. On the channel, the funny Abu Hanifa stories lead (1.5M and 1.3M views).
- First second: the strangest fact of the story ("This man thinks his pot just had a baby").
- Two main characters, easy to tell apart by shape and colour. One wants something, one is smarter.
- Set up the trick early and pay it off with the same logic in the last line. Then 1.5 s of silent reaction.
- 3-4 short lines by characters for 30 s. Narrator between them. About 65 words for 30 s, 140 for 60 s.

| Part | Seconds in a 30 s video | Job |
|---|---|---|
| Hook | 0-3 | The absurd claim, on a face |
| Set-up | 3-13 | The first event, and the greedy one accepts |
| Turn | 13-19 | Time passes (dusk light), the same thing goes wrong |
| Clash | 19-24.5 | Sad line, then the angry close-up |
| Payoff | 24.5-28.5 | The clever line, jaw drop, wink |

### Religious content rules
- **Never show the face or body of a prophet.** Do not show the faces of companions; use light, a view from behind, hands, or leave them out. Prefer the same for revered imams.
- Never invent a hadith, a verse, or a quote. Use religious stories only with a source found and checked (collection and number, or surah and ayah), and tell the user the grading if known.
- If the source is weak or missing, choose a folk tale (Nasruddin, Juha) and say it is a folk tale.
- No music under Quran recitation.

## 2. Look
- Real 3D with soft shadows, matte cloth, shiny copper and shiny eyes. No outlines.
- Characters about 2.5 heads tall: huge round head, big eyes with heavy lids, round nose and cheeks, tiny hands and feet, bell-shaped robe. Large turban, cap or hijab; beard or big moustache.
- Place: mud-brick wall with some bricks showing, wooden beams, teal arched door, striped awning, window with flowers, clay jars, palms, patterned rug, a chicken or two.
- Warm light shaft from upper left and a soft brown dark edge.

| Use | Colours |
|---|---|
| Walls and sand | `#e0b67c` `#d6a468` `#c99a62` |
| Teal wood | `#1f7f86` `#278f95` |
| Rug | `#8e2434` `#1d5a62` `#e9c27a` `#c94f38` |
| Copper | `#d9743c` |
| Clever one | robe `#2f6f68`, vest `#ead9b5`, sash `#b8452f`, white turban and beard |
| Greedy one | robe `#cf6b2c`, vest `#6b2340` with gold, cap `#a8283a`, black moustache |
| Day light / dusk light | `#ffdfae` / `#ff9048` |

## 3. Camera and acting
- One shot for each sentence, 2-4.5 s, **under 20 cuts a minute**. A slow push-in or drift in every shot (`Cam` adds a hand-held sway).
- Two-shots: camera 6-7.5 units away, characters at x about -0.74 and +0.76. Closer than 5.9 cuts them off. Single close-ups: 2.5-4.
- Comedy acting: big brows, sideways eyes, red face for anger, shrug, jaw drop, wink. Mouths follow the loudness of the voice.
- Props carry the joke; show them large and shiny.

## 4. Captions
Poppins 800, 112 px (96 px above 13 letters), white, 18 px stroke `#1c0f08`, soft shadow, top at 1370 px, small pop. **One word at a time**: no `|` in `voice.json`.

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Majed, `INa5hehWF8ebPxi8m0bj`, model `eleven_v4`, tag `[amused, energetic storyteller]` |
| Clever one | `8zix1abYKaEzO8roizqz`, tags such as `[delighted]`, `[mock sad, sighing]`, `[sly, smiling]` |
| Angry one | Grampa Werthers, `MKlLqCItoCkvdhrxgtLv`, tag `[furious, shouting]` |
| Music | `eleven_music_v2_5`, instrumental, video length plus 2 s: "Playful light Middle Eastern folk comedy underscore, plucked oud, soft frame drum and pizzicato, mischievous, starts immediately, steady, no vocals" |
| Effects | `pop` on reveals and winks, `whoosh` on time jumps, `steps`, `cluck`, `clatter`, `garden` as background. All in `template/public/` |

Music volume 0.2, down to 0.05 under the angry line. The quiet acted lines needed about +7 dB.

## 6. Code parts to reuse
| File | What it gives |
|---|---|
| `src/Characters.tsx` | `Nasruddin`, `Neighbor` (pose, face, hands, walk, `red` for anger), `Pot`, `Chicken`, `sweep` tapered tubes |
| `src/World.tsx` | The courtyard, with `dusk` and `chickens` switches |
| `src/textures.ts` | Mud wall, sand, rug, cloth patterns |
| `src/Shots.tsx` | `Cam`, `Set3D`, `go`, `talk`, `blink`; nine example shots |

Each story needs its own cast: change robe, headwear, beard, body width and props. Nasruddin may return in other Nasruddin stories. Add a new place when the story leaves the courtyard.

## 7. Titles and thumbnail
Curiosity or contradiction plus 😂 or 🤯: "His Pot Had a Baby... Then It Died 😂". Thumbnail: one funny face or prop, a light shaft from above, two lines of bold condensed capitals, first white, second gold, both with a black outline.

## 8. Pass marks
Movement 70+ (our test reached 61, so add more body and camera movement), nearly still under 25%, cuts under 20 a minute, colour 0.40-0.62, brightness 0.50-0.72, loudness -14 LUFS.

## 9. Limits
- Copy the technique, not the property: no Musaaid characters, logo, scripts, or their retellings.
- Hands and faces made in code are simpler than the channel's.
- Sources of this sheet: the channel's Shorts list and thumbnails, a few frames of one top Short (its sound was not heard), and our finished video.

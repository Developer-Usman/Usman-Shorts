# Style: GeoGlobeTales

![Reference frames from our own video](reference.jpg)

**Istemal:** likhein `GeoGlobeTales style me video banao`. Chahein to saath mein topic aur length bhi dein, maslan `GeoGlobeTales, 60 second, Chile`. Kuch na dein to Claude khud topic chunega.

**In one line:** one odd thing on the map, explained with a real satellite map that never stops moving, countries that light up and pull faces, stickers, and a dry joke at the end.

| Setting | Value |
|---|---|
| Size | 1080x1920, 24 fps |
| Default length | 72 s, unless the user gives one (the two channel Shorts we opened are 80 s and 100 s) |
| Voice and text language | English, unless asked otherwise |
| Working example | [template/](template/), "Why Namibia Has a Finger" |

## 1. Story
- Topic: **a "why is that like that?" question a person can see on a map**: a strange border, shape, name, route or empty area. Biggest on the channel: the longest walk (61M), the Darien Gap (48M), Spain's strangest borders (47M), 80% of Americans east of a line (38M), why Chile is so long (36M).
- Do not use a topic already on the channel. Check its Shorts list first (171 on 2026-12-25).
- Check every number in at least two sources, and say "about" where they differ. The map shows today's borders; say so in `SCRIPT.md` if the story is older.
- One narrator, present and past mixed, short sentences, light tone. About 165 words for 72 s.
- **One visual joke with the country itself** near the start, and one dry joke as the last line.

| Part | Seconds in a 72 s video | Job |
|---|---|---|
| Hook | 0-7.5 | Fly down to the place; "looks normal, except for this" |
| Size | 7.5-13 | Measure the odd thing on the map |
| Who | 13-15.5 | Fly to who caused it |
| Reason | 15.5-29 | The year, what they wanted, the plan drawn as a route |
| Deal | 29-38 | How they got it, one place for each part |
| Problem | 38-56 | It seems to work, rewind, the thing that ruins it |
| Today | 56-67 | What is left of it now, and the name |
| Last joke | 67-72 | Back to the best picture |

## 2. Look
- **Ground: real satellite map** with relief, teal to dark blue sea, thin white borders. Thin clouds slide across every map shot.
- **Old times: the same map as brown parchment** (`old` = 1). Go back to satellite for today.
- **Countries in the story: strong see-through colour, bright edge, dark shadow.** The odd part gets yellow and pulses.
- **Faces on countries:** big eyes, thick brows, thin arms. Moods `happy` `confused` `smug` `sad` `wow` `angry`. Two faced countries at a time at most.
- Stickers: flat cartoon with a dark outline (arrow, pin, flag, boat, animals, handshake, one person). Draw new ones for each story; no emoji and no downloaded pictures.
- One place that is not a map (the waterfall in the example), drawn in the same flat way, for the big surprise.

| Use | Colours |
|---|---|
| Sea, satellite | `#08263f` to `#2b758a` |
| Main country | `#e0452f`, white edge |
| The odd part, key words | `#ffc42e`, `#ffd84a`, measures `#ffe14a` |
| Second country | `#3b3f4d`, yellow edge |
| Third country | `#cf2f3a` |
| River | `#37b8ff` with moving white dashes |

## 3. Camera
- **The camera is the edit.** Fly, zoom and tilt between places in one take; hard cuts only for a jump in time or to a far place. Under 20 cuts a minute (example 6.7).
- Zoom levels, degrees across the screen: 90 continent, 45 region, 15-20 country, 6-8 detail, 3-5 closest.
- Tilt 0-10 for wide shots, 20-36 for close ones.
- `viewAt` already mixes steady and eased movement and adds a drift. **Do not remove it**; before it, 65% of the video counted as still.
- Something new appears at least every 2-3 s: a tint, label, route, sticker or face.
- Keep faces and labels above the captions (top 1352 px).

## 4. Text on screen
| Text | Setting |
|---|---|
| Captions | Rubik 500, 58 px, white, soft shadow, no outline, quick fade, top 1352 px. 2-4 words; separate with `\|` in `voice.json`. **Key word yellow**: list it in `KEY` in `Overlay.tsx` |
| Map labels | `Tag`, Rubik 700, white with a dark halo. Measures yellow with miles large and km small |

Spoken numbers are shown as digits through `SHOW` in `Overlay.tsx` ("two hundred and eighty miles" becomes "280 miles"). Replace both lists for a new story.

## 5. Sound (ElevenLabs, sound only)
| Part | Setting |
|---|---|
| Narrator | Alex, `sCu4YJz4SIkvqnpzbD70`, model `eleven_v4`, tags `[upbeat, curious, slightly amused]`, `[excited]`, `[deadpan]`, `[amused, dry]` for the last line |
| Music | `eleven_music_v2_5`, instrumental, as long as the video: "Light curious travel documentary underscore, soft marimba and plucked strings, gentle shaker and warm bass, playful but calm, starts immediately, steady and unobtrusive under a narrator, no vocals" |
| Effects | `whoosh` for flights, `pop` for stickers, `boing`, `stamp`, `boom`, `toot`, `elephant`, `waterfall`. All in `template/public/` |

Music volume 0.17, faded out over the last 1.5 s. Split the narration into 4 generations. The voice is our own choice, not the channel's. The example cost about 1,160 credits, 540 of them for the music.

## 6. Map data
Everything is public domain and already in `map-data/` in the NewShortWay folder.

| File | Use |
|---|---|
| `world_21600x10800.jpg` | NASA Blue Marble, whole world, 60 pixels per degree |
| `south_africa_tile_C2.jpg` | NASA, sharp, 240 pixels per degree, **only 0-90 east and south of the equator** |
| `ne_10m_admin_0_countries.geojson` | Natural Earth country borders |
| `ne_10m_rivers_lake_centerlines.geojson` | Natural Earth rivers |

1. Open `prep.py` in the new project and change only the settings at the top: areas, countries, border lines, river.
2. Run it from the project folder: `../.claude/tools/rea-venv/bin/python prep.py` (about 15 s).
3. **Choose `FAR` larger than the widest shot.** The screen shows 1.8 times as many map units top to bottom as side to side, and a tilted camera sees further still. If a flat blue area with a straight edge appears, `FAR` is too small.
4. Closer than about 14 degrees across needs a sharp tile. For a place outside tile C2, **ask the user first**, giving the file, source and size (about 40 MB): `https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography-bathymetry/december/world.topo.bathy.200412.3x21600x21600.<tile>.jpg`. Only the C2 address has been tried. Without a tile set `NEAR = None` and stay wider than 14 degrees.
5. The pictures are from December, so the north has snow. A place smaller than about 1 km cannot be shown; use a sticker or drawn scene.

## 7. Code parts to reuse
| File | What it gives |
|---|---|
| `prep.py` | Map pictures, clouds, borders and river for any country |
| `src/Map.tsx` | `ll(lon, lat)`, `go` `lin` `pop` timing, camera keys `[second, lon, lat, degrees across, tilt, turn]` (two keys at one second = a cut), `viewAt`, `Ground`, `Land`, `pathOf` |
| `src/Stickers.tsx` | `Put`, `Face`, `Arrow`, `Pin`, `Flag`, `Handshake`, `Boat`, `Elephant`, `Chancellor` |
| `src/Overlay.tsx` | `Captions`, `Tag` |
| `src/Falls.tsx` | The waterfall; an example of a scene that is not a map |
| `src/Composition.tsx` | The camera list, one block for each story part, sound effects |

`Ground` stays mounted for the whole video, because loading the map again for every shot is slow. Use `CONC=4` with `sheet.sh`, and `CONC=5 CRF=21` with `finish.sh`: the map pictures are large in memory, and the default quality made a 204 MB file instead of 98 MB.

**Belongs to the example, never reuse:** Namibia's finger, the boat trip, the falls, Caprivi.

## 8. Titles and thumbnail
"Why/How [Place] ..." + flag + 🤯 + a short second phrase, as the channel does. Example: "Why Namibia Has a Finger 🇳🇦🤯 The Shortcut Off a Waterfall". Thumbnail: a frame with the glowing country and its face, no added text.

## 9. Pass marks
Nearly still under 25% (example 16%), cuts under 20 a minute (6.7), colour 0.40-0.62 (0.44), brightness 0.50-0.72 (0.57), loudness -14 LUFS (-14.3). **Movement: 40 or more**; the tool prints OFF because its target of 70 comes from the character styles.

## 10. Limits
- Copy the technique, not the property: no artwork, characters, logo, scripts or topics from the channel.
- The channel also uses painted, photo-like backgrounds with cut-out figures; ours are simple drawings.
- Sources of this sheet: the channel's Shorts list, 13 frames from two of its Shorts (their sound was not heard), and our finished video.

# project.json

**Clips made by Claude** come from `animate.py` and `animation.json` (see `animation.md`): change camera moves, poses and picture effects there and make the clip again. **Clips from Flow or another tool** cost the user time, so repair them here first (`parts`, `crop`, `pull`, `zoom`). `project.json` holds the cuts, joins, sound and captions, and a few quick fixes on top of a finished clip.

`plan_cuts.py` creates it with `duration`, `shots[].n`, `start`, `join`, `end_frame` and `music.fade_out`. Add the rest by hand. Rerunning `plan_cuts.py` overwrites only those timing fields.

```json
{
 "duration": 75.28,
 "music": {"file": "music.mp3", "skip": 0.4, "under_voice_db": -10, "gap_db": -4, "fade_out": [72.0, 72.9]},
 "shots": [
  {"n": 1, "start": 0.0, "join": "cut", "end_frame": true},
  {"n": 2, "start": 3.25, "join": "flow", "end_frame": true},
  {"n": 3, "start": 7.16, "join": "whip", "in": 1.0},
  {"n": 6, "start": 12.18, "shake": true},
  {"n": 24, "start": 60.51, "crop": [0.18, 0.07, 0.58]}
 ],
 "sfx": [
  {"name": "boom", "at": ["s1", "s28"], "level": -18},
  {"name": "thunder", "at": "s6", "level": -14},
  {"name": "jungle", "at": "s8", "until": "s26", "level": -33, "fade_in": 0.8, "fade_out": 1.5},
  {"name": "plane", "at": "s12-0.3", "level": -23},
  {"name": "whoosh", "at": ["s2-0.06", "s5-0.06", "s10-0.06"], "level": -29}
 ],
 "captions": {"y": 1550}
}
```

## Shots
- `join`: how the shot begins: `cut`, `whip` (sideways blur across the cut) or `flow` (3-frame blend that hides the small jump between chained clips). It comes from the heading in the shot list (`FLOW-PROMPTS.md` or `SHOTS.md`).
- `end_frame`: the whole clip plays, faster or slower, so it ends exactly on the cut. Also automatic when the next shot joins by `flow`. `"fit": false` turns it off; `speed` sets a fixed speed. The render reports speeds outside 0.8-2.2x.
- `in`, `out`: first and last second of the clip to use. In a `flow` chain, trimming breaks the connection, so prefer a new clip. Without `end_frame` the shot runs at normal speed from `in`, and the last frame freezes if the clip is too short (reported).
- `crop`: `[left, top, size]` as fractions of the frame. Cropping below about 0.6 looks soft. Check afterwards that the subject is still centred.
- `pull`: `[left, top, size]`: starts on this part of the frame and pulls back to the full frame, arriving before the cut so a `flow` join still fits. Rescues a clip whose content is right but whose camera stands still (video 3, shot 3). Size 0.55 is about the limit for sharpness.
- `parts`: plays only the good stretches of a clip, e.g. `[{"in": 0, "out": 0.65}, {"in": 2.1, "out": 4.0}]`. Optional per part: `len` (seconds on screen), `zoom`, `join` (`whip` blur by default, or `cut`). Use it when a video tool invents something odd in the middle of a clip (an extra character, a duplicated object) and the first and last frames are fine; it saves the user a new clip. Clips from `animate.py` rarely need it.
- `shake`: a short camera jolt, for impacts only.
- `zoom`: push-in amount; the default is 0 for clips, which carry their own move, and 0.12 for stills. `focus`: `[x, y]`, the point that stays in place, usually the face. `zoom_from`: 0-1, wait until that part of the shot, then ease in. `"zoom": 0.5, "focus": [0.5, 0.27], "zoom_from": 0.6` ends a wide shot on the face. All three also work inside `parts`. Not before a `flow` join, which needs the full frame.
- `color`, `brightness`: for one shot, instead of the video-wide `"grade": {"color": 1.2, "brightness": 1.03}` at the top level of `project.json`.

## Effects
- `at`: seconds, `"s6"` (start of shot 6), `"s6-0.1"`, `"end-2"`, or a list of these. Prefer shot names, so effects move with the cuts.
- `until` or `length`: how long; the file loops if it is shorter. Leave both out to play it once.
- `level`: loudness of its loudest moment, in dB. `skip`, `fade_in`, `fade_out` are in seconds.

| Kind | Level |
|---|---|
| One big hit (lightning, gunshot, crash) | -14 to -17 |
| Boom on a reveal | -16 to -20 |
| Action sounds (pouring, steps, plane) | -21 to -27 |
| Ambience bed | -27 to -33 |
| Whoosh on an ordinary cut | -29 |

Bass hits are usually too few at first (video 2: 12.8 a minute in the test, 15.3 at the end, wanted 14-40): plan a `boom` or `heart` on nearly every camera arrival, pose snap and reveal, about one per shot.

Put a sound on most joins and every camera arrival, but not the same whoosh each time. Let each location have its own bed.

## Music
The track is levelled automatically, dips under the voice, and is gone before the last sentence so the last line stands alone. "Louder music" means raising `under_voice_db` (-10 to -7); `gap_db` is the level between sentences.

## Captions
`captions`: the values come from the video's style file. Write only what this one video needs differently, such as `{"y": 1500}`. Fields: `y` (text baseline out of 1920), `size`, `max_words`, `max_chars`, `color`, `active` (colour of the spoken word, or null), `fade`, `stroke`, `stroke_color`, `font` (a font file). To fix a misheard or misspelled word, edit its `text` in `words.json`.

## Targets printed by render.py
Voice about -20 dB, music -32, effects -28; loudness near -14 LUFS (-15.4 was fine). Then run the audit (`audit.md`).

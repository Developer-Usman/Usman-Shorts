# Shots, images and animation by Claude

For platform `codex` or `gemini` when **Claude animates**. Read the video's style file first (`styles.md`). The chosen service draws the images, and `scripts/animate.py` turns them into moving clips. If the user animates in another tool, use `other-tool.md`; for platform `google`, `flow-prompts.md`.

Three files in the video folder describe the pictures:

| File | Holds | Read by |
|---|---|---|
| `SHOTS.md` | the shot list: VO line, what is seen, how it moves | `plan_cuts.py`, people |
| `images.json` | every image to draw: file name, prompt, references | `codex_image.py`, `gemini_image.py` |
| `animation.json` | per shot: layers, camera, pose changes, effects | `animate.py` |

## How a shot moves
A shot is a small stage: a background picture, one or more cut-out figures in front of it, sometimes a near object, and a camera that travels. Movement comes from five things, and a good shot uses at least three:

1. **Camera journey**: starts on a detail or a face and arrives somewhere else. Layers at different depths slide at different speeds, which gives depth.
2. **Pose change**: the figure snaps from pose A to pose B on the important word (walks, then throws the lantern up). This is the acting. One or two changes per shot.
3. **Figure movement**: it walks in, drops, leans, shrinks into the distance (`move`), with a little `bob` and `sway` so it never freezes.
4. **Light**: a glow that pulses, a flash on a hit, flicker from fire.
5. **Weather and air**: rain, snow, dust, embers; a `shake` on impacts.

A camera drifting over one flat picture is a still image and fails the audit. Every shot with a person needs a second pose or a clear move.

Aim for 14-20 shots of 3-7 seconds in a 60-105 second video. At least half of the shots start or end on a big face: head and shoulders filling the frame. Keep wide views for reveals, with one clear subject.

## SHOTS.md (parsed by plan_cuts.py)

````markdown
### Shot 02 · He sees the ship · join: flow
**VO:** "Then he sees it. A ship, heading straight for the rocks."
**Seen:** cliff at night in rain; the keeper (C1) walks in from the left with his lantern low, stops, throws it high.
**Motion:** close on his worried face, he walks; on "ship" snap back wide, pose B, flash and shake.
**Images:** s02-bg, s02-man-a, s02-man-b
````

- Number shots 1..N with no gaps. Leave the time out: `plan_cuts.py` writes it into the heading.
- `**VO:**` is the exact spoken words on one line, dialogue included, without tone tags or speaker names. All VO lines together are the whole script, in order.
- `join:` how the shot begins. `cut` for shock, joke or a new chapter. `whip` when place or time jumps but the energy carries on (the render adds the blur). `flow` when the camera just carries on in the same place: reuse the same layers and start the camera where the previous shot's camera ended.

## images.json
```json
[
 {"out": "images/C1.png", "cutout": true, "prompt": "Full-body character sheet pose ... <STYLE LINE>"},
 {"out": "images/s02-bg.png", "prompt": "Wide empty scene with no people: ... <STYLE LINE>"},
 {"out": "images/s02-man-a.png", "cutout": true, "refs": ["images/C1.png"], "prompt": "The same man ... walking ... <STYLE LINE>"},
 {"out": "images/s02-man-b.png", "cutout": true, "refs": ["images/s02-man-a.png"], "prompt": "The same man, same size, same view ... lantern high ... <STYLE LINE>"}
]
```
**Codex:** run in the video folder `<py> <skill>/scripts/codex_image.py --batch images.json --jobs 3`. About one minute per image; finished files are skipped, so rerunning continues where it stopped. `--only s07` limits it to names containing that text, `--force` draws them again (delete or rename the file first if you want to keep the old one). **Gemini:** see "Images from Gemini" below; the same file is used.

- **Backgrounds**: say "empty scene with no people" and leave room where the figure will stand. Full 9:16 frame.
- **Figures** (`"cutout": true`): one figure alone, whole body or whole bust inside the frame. The script adds the green-screen wording and removes the green; do not mention a background yourself. Nothing green on the figure. The PNG is cropped tight to the figure.
- **Poses**: make pose B with pose A as `refs` and write "the same <person>, same clothes, same size, same view", then only what changed. Without the reference the face drifts.
- **Characters**: one `C1`, `C2` ... image per recurring person per age and look, made first, and used as `refs` for that person's first pose in every scene. Repeat the short description in every prompt as well.
- **Close-ups**: for a face filling the frame, draw a separate bust image. Camera zoom above about 1.8 on a full-body figure looks soft.
- Real people: hair, clothes and age from the sources, kindly drawn. Minors plainly and modestly dressed, never from a low angle.
- Look at every image after it is made (Read the file): right person, hands, no stray text, clean cut-out edge. Draw a bad one again before animating.

## Style line
At the end of every image prompt, unchanged: the style line **for layers** from the style file, with its changes for backgrounds and objects. Get C1 right before drawing anything else, because every later image inherits its style.

## animation.json
```json
{"shots": [
 {"n": 2,
  "layers": [
   {"img": "images/s02-bg.png", "scale": 1.25, "blur": 1.5},
   {"img": "images/s02-man-a.png", "height": 0.62, "at": [0.36, 0.98], "depth": 0.6, "bob": 0.006, "bob_hz": 2.2, "sway": 1.2,
    "move": [{"t": 0, "x": -0.22}, {"t": 0.5, "x": 0, "ease": "out"}],
    "poses": [{"t": 0.55, "img": "images/s02-man-b.png"}]},
   {"glow": [255, 200, 110], "radius": 0.55, "at": [0.3, 0.4], "depth": 0.6, "pulse": 0.08, "from": 0.55}
  ],
  "camera": [{"t": 0, "x": 0.36, "y": 0.52, "zoom": 1.75},
             {"t": 0.5, "x": 0.4, "y": 0.55, "zoom": 1.55, "ease": "linear"},
             {"t": 0.62, "x": 0.5, "y": 0.52, "zoom": 1.05, "ease": "snap"},
             {"t": 1, "x": 0.52, "y": 0.5, "zoom": 1.0, "ease": "linear"}],
  "fx": ["rain", "vignette", {"type": "flash", "t": 0.55, "color": [255, 220, 150]}, {"type": "shake", "t": 0.55}]}
]}
```
This example is the tested first shot (2026-12-21). All times `t` run from 0 (start of the shot) to 1 (its end). Positions are fractions of the frame: x 0 is the left edge, y 0 the top.

**Layers**, drawn in the order listed (background first):
- Full-frame picture: `img` and `scale` (1.2-1.4; it must be larger than the frame for the camera to travel). The script enlarges it if the camera would see past its edge and says so.
- Figure: `img`, `height` (its height as a fraction of the frame), `at` (where its feet stand; `"pivot": "center"` to place the middle instead), `flip` to mirror.
- `depth`: 0 far, 0.5 the main figure, 1 right at the lens. Far layers slide less than near ones.
- `poses`: `[{"t": 0.55, "img": ...}]` swaps the picture at that moment with a small stretch (`"pop": false` turns it off).
- `move`: keys with `x`, `y` (offset in frame fractions), `rot` (degrees), `s` (size), `opacity`. Each key eases in with `ease`: `inout` (default), `linear`, `in`, `out`, `snap`.
- Idle life: `bob` (up and down, about 0.005) with `bob_hz`, `sway` (degrees), `breathe` (0.01).
- `blur`: softens a background (1-3) so the figure pops. `from`, `to`: the layer is visible only between these times.
- `"blend": "screen"`: the layer adds light instead of covering, for beams and fire glow.
- Light without a picture: `{"glow": [r, g, b], "radius": 0.3, "at": [x, y], "pulse": 0.08}`.

**Camera** keys: `x`, `y` (the point of the scene held in the middle of the screen), `zoom`, `rot`. Useful journeys:
- Push-in to a face: zoom 1.0 to 1.6, `x`/`y` moving onto the face, `"ease": "out"`.
- Pull-back reveal: start at zoom 1.8 on a detail, end at 1.0.
- Snap: a key 0.07-0.12 after the previous one with `"ease": "snap"`, on the word that matters.
- Crane: `y` travelling over a tall background (`scale` 1.5 or more).
- After the main move, keep a slow `linear` drift to the end, so nothing stands still.

**fx**: `"rain"`, `"snow"`, `"dust"`, `"embers"` (each takes `"amount"`), `"flicker"`, `"vignette"`, `{"type": "flash", "t": 0.5}`, `{"type": "shake", "t": 0.5}`.

Run in the video folder: `<py> <skill>/scripts/animate.py` makes every missing clip as `clips/shotNN.mp4`; `animate.py 3 4` makes those again. About one minute per 4-second shot. For many shots run several at once, each with its own number (6 at a time worked on the user's Mac): `printf '%s\n' 5 6 7 8 | xargs -P 4 -I{} <py> <skill>/scripts/animate.py {}`. The clip is exactly as long as the shot in `project.json`, so run `plan_cuts.py` first, and make the clips again if the timing changes.

## Framing mistakes seen in video 2 (check these on the sheet)
| Seen | Fix |
|---|---|
| Vehicle floats above the road | it slides against the background because of its `depth`: use about 0.12, a background `scale` of about 1.2, and `at` y 0.93-0.98 |
| Head or cap cut off | camera `y` too low or zoom too high: raise `y` towards the face, or lower `height`. Look at the first, the middle and the last frame |
| Bust has a flat cut bottom edge | `at` y 1.02-1.15, so the edge lies below the frame |
| Object too large and cropped (jet, box) | start small: a jet about 0.17-0.22 high; then look and enlarge |
| Pose changes too late | take the word's start from `words.json`: `t = (word start - shot start) / shot length` |
| Captions over a mouth or moustache | move the face up in the frame with the camera `y` |
| Street visible through vehicle windows | `fix_cutout.py fill images/<name>.png` |
| Green tint in glasses or metal | `fix_cutout.py despill images/<name>.png` |
| Picture contradicts the moment (jet lands without wheels) | a second image of the same object with the first as `refs`: "same jet, same view, landing gear down" |
| Same object looks different in two shots | make it in the same conversation, or with the first image as `refs` |

## Check clips early
Make the first 3 shots only (images, then `animate.py 1 2 3`), run `measure.py clips` and `contact_sheet.py clips sheet.png --every 0.5`, and look at the sheet. Below about 70 movement a shot is too timid: lengthen the camera journey, add a pose or a move. Show the user `TEST.mp4` before drawing the other shots; it saves their image allowance and time if the look is wrong.

## What image tools refuse
Image generation refuses or softens injured minors, gore, weapons aimed at people and visible bodies. Show such moments indirectly from the start: the object in front and a distant silhouette, a reaction, shadows, the aftermath. The voice carries the detail. If an image fails twice, rewrite the prompt this way; do not repeat the same prompt.

## Images from Gemini (platform gemini only)
Worked on 2026-12-21 for video 1: 20 images in about 15 minutes, in the background, on the user's free Gemini account. In the flat cartoon style of that video (since removed) Gemini draws the same look from the same prompts (a little more shading than Codex).

- Use **gemini.google.com in the built-in browser pane**, not the Gemini desktop app: the app needs the whole screen, and the user said no to that. The user signs in to Google in the pane once themselves.
- Start `<py> <skill>/scripts/gemini_image.py receive` in the video folder in the background. Stop it when done.
- `gemini_image.py next --count 4` (with `--only C1 C2 s01 s02 s03` for the test) prints the next images whose references exist: name, references, and the full prompt, with the green-screen sentence for cut-outs.
- Afterwards `gemini_image.py take` moves what arrived from `images/gem/` to its place in `images/` and removes the green. A redrawn image replaces the old one. Run it before the next `next`, which lists everything that is not in `images/` yet.
- One image, in one `browser_batch`: navigate to `https://gemini.google.com/app`; wait 4 s; javascript: `document.querySelector('rich-textarea .ql-editor, div[contenteditable="true"]').focus(); window.__n = [...document.querySelectorAll('img')].filter(i => i.naturalWidth > 300).length`; `type` the prompt starting with "Generate an image."; `key` Return; three waits (each is capped at 10 s, an image takes 15-25 s); then javascript that takes the last large `img`, draws it on a canvas and sets `location.href = 'http://127.0.0.1:8765/#' + encodeURIComponent('SAVE|<name>|' + canvas.toDataURL('image/png'))`; wait 4 s; the tab then shows "saved <name> <bytes>".
- A second pose of the same figure: `navigate` "back" to the conversation and ask "Same character, same clothes, same drawing style, same size and framing, same flat pure green #00FF00 background: now ..." It keeps the face well.
- **Three tabs at once** are faster (video 2, 2026-12-23): in one `browser_batch`, navigate three tabs to Gemini, wait 5-8 s, type and send a prompt in each, wait 3 x 10 s, then save each tab's image. Pass `tabId` in every step. Different characters go in different tabs, both poses of one character in the same conversation. Send one batch per message, not several queued.
- Note each character's conversation address (`gemini.google.com/app/<id>`) in `SCRIPT.md`. Later poses and the thumbnail are made there, also after a limit reset, and the face stays the same.
- About four images fit in one batch (its time budget stops it after about 46 actions; continue in a new call).
- Images are 756x1344 (16:9 gives 1344x756). A detailed background can be too big for the address and the tab lands on "about:": send it as `toDataURL('image/jpeg', 0.93)` instead.
- What did not work, do not retry: `fetch` or a form post to 127.0.0.1 (blocked by the page's policy), `window.name` (cleared), `window.open` (navigates the same tab), a download link (opens a save dialog for the user every time).
- `<name>` is the image's file name without `.png`, exactly as `next` prints it.
- An image that has references but starts a new scene: stay in the conversation of that character, so Gemini has seen the face.
- The tab title "Usage Limit Reached" means the limit; `https://gemini.google.com/usage` shows when it resets. In video 2 it came after 28 images. Do not press "Upgrade". Meanwhile animate every shot whose images are complete, write the other shots in `animation.json`, and make music and effects.
- If Gemini says the daily limit is reached, stop and tell the user (`platforms.md`, "Never switch").

## derive_image.py: only when the user asks for it
Its colours and shapes were made for a removed indigo and apricot style; pass `--color` and `--rim`, or do without.

Makes simple pictures by code: `silhouette` and `paper` from an existing figure, `prop` (banknote, shutter, placard, name board, pen, scroll, cap, a sari woman) and `backdrop` (field, hall, election ground, counter, hut at dusk). Never use it by yourself to get round a limit. When the user asks to finish without new images:

- Stage shots around the images that exist: the shocked bust from one shot works in another, `"flip": true` mirrors it, and a full-body image cropped to the head and enlarged 3x with a sharpen gives a usable close-up.
- Replace a missing second pose with movement: a `rot` snap, a small jump (`y`), a size pop (`s`), a shake.
- Keep derived shapes small, far, blurred (`"blur": 2-6` on backdrops) or moving, never as the big face of a shot, and say which shots use them.

## Limits to tell the user
- **Allowance.** Codex counts against the ChatGPT plan: on 2026-12-21 the limit came after 23 images in about two hours and lifted roughly two and a half hours later, while that shot list needed 78 images. Gemini has a daily limit that depends on the account. So aim for 45 images or fewer per video (reuse a background for neighbouring shots, one pose change only where the acting needs it, glow and fx instead of extra object images), tell the user the number before starting, and expect several limit windows. `codex_image.py` stops at the first limit message and prints how many are left; run the same command again later.
- **A stopped Codex batch** may leave finished images in `~/.codex/generated_images` (newest files). Move them into the project, look at them, and run `codex_image.py --cut` on the figures.
- This is limited animation (poses and camera), not fluid AI video. Lips do not move and walking has no leg cycle: hide legs with the framing or keep walks short.

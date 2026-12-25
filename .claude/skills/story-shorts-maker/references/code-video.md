# Pictures made with code (platform code)

Claude draws the whole video in Remotion and three.js: no AI images, no image credits. Only styles with a kit can do this (`steps.py styles` lists the platforms of each). Added 2026-12-25 from the user's `CreateNewStyles` folder.

| Where | What |
|---|---|
| `<skill>/kits/<kit>/` | `STYLE.md` the full recipe, `reference.jpg`, `template/` a finished working example. Never edit a kit for one video |
| `<Shorts folder>/.claude/tools/remotion/` | installed Remotion 4.0.551 and three.js packages; `new` clones them |
| `<Shorts folder>/map-data/` | public-domain satellite pictures, borders and rivers, for GeoGlobeTales |
| `<Shorts folder>/.claude/tools/rea-venv/` | Python with cv2 and shapely for maps, and the `rea-video` tool |
| skills `threejs`, `remotion-best-practices` | read them when writing code; `remotion-markup/3d.md` for 3D |

## What differs from STYLE.md
`STYLE.md` was written for a separate folder. Its look, story, colours, camera, acting, text settings and code parts hold. Where the two differ, this file wins:

- **Folder:** the project is `remotion/` in the video folder, not `<name>-short`. Its scripts `new-video.sh`, `voice.py`, `sheet.sh`, `finish.sh` are replaced by `code_video.py`.
- **Length:** 60-105 s as in every video here, unless the user gives another one. The 20-72 s in `STYLE.md` are the lengths of the examples; stretch its story table in proportion.
- **Sound** is not made in Remotion. Voice as in step 3, music and effects in `project.json` with the levels of `render.md`. The volumes in `STYLE.md` show only what should be louder or softer.
- **Captions** come from `words.json` by themselves; the `|` marks and `voice.json` of `STYLE.md` are not used.
- **Map commands:** see "Maps" below.

## Steps
Steps 0-3 are the usual ones. Then, from the video folder:

1. Write `SHOTS.md` in the format of `animation.md` (heading, `**VO:**`, `**Seen:**`, `**Motion:**`; no `**Images:**`), one shot for each sentence, and run `plan_cuts.py`. A kit's shots are often shorter than 2 s; its "short" warning may then be ignored, but stay under 20 cuts a minute.
2. `code_video.py new`, then `code_video.py sync`. Run `sync` again after every change of voice or cuts.
3. Read `STYLE.md` whole, look at `reference.jpg`, read the template's `src/`. Then replace the example's people, places, objects, shots, headlines and word lists. **Nothing of the example's story may remain.**
   - Times come from `src/shots.json` (`frames`, and `from` and `frames` of each shot): `import shots from "./shots.json"`, and `durationInFrames={shots.frames}`. The composition stays `Short`, 1080x1920, 24 fps.
   - Take all `<Audio>` lines out of `Composition.tsx`. Leave the voice (`vo.wav`) in if the user wants to watch it in Remotion Studio; the render ignores it.
   - All movement comes from `useCurrentFrame()`, never `useFrame()`.
   - Numbers spoken as words are shown as digits by editing `src/captions.json` after the last `sync`, or through the kit's own list (`SHOW` in GeoGlobeTales).
4. Shots 1-3 first. `code_video.py sheet <frames>` with one or two frames of each shot, look at `_work/sheet.jpg`, and fix cropped people, hidden props, closed eyes, unreadable captions. Repeat until right.
5. `code_video.py render --first 3`, audit `TEST.mp4`, show the user, stop.
6. After the yes: the other shots, step 5 (music, effects; the kit's own effects are already in `sfx/`), sheets again, `code_video.py render` in the background, audit.
7. Kits with painted places (AhtyshamAfzal): after adding or changing a place in `src/Places.tsx`, run `code_video.py places <name>`; without a name it paints all of them. `code_video.py still 0 --comp Cast --out _work/cast.png` shows every person, pose and arm position.
8. Thumbnail: `code_video.py still <frame>`; with lettering, make a small second composition `Thumb` without captions and add `--comp Thumb`.

At the test, the later shots may still show the example: only the first shots are rendered.

## If a render stops
"Waiting for root component to load", with old projects too: on this Mac Chrome's separate graphics process got no display timer. `code_video.py` starts Chrome with `--in-process-gpu` through `_work/browser.sh` and so avoids it. Give the same `--browser-executable` to any `npx remotion` command run by hand.

## Maps (GeoGlobeTales)
1. Change the settings at the top of `remotion/prep.py`: areas, countries, borders, river. `new` has already set the path to `map-data/`.
2. From `remotion/`: `../../.claude/tools/rea-venv/bin/python prep.py`.
3. Close shots outside southern Africa need another NASA picture (about 40 MB): ask the user first, with file, source and size, as `STYLE.md` says, and save it in `map-data/`.
4. Render with `CONC=4 CRF=21` in front of the command: the map pictures need much memory and make large files.

## Fixing after the audit
`grade`, `zoom`, `focus`, `parts`, `crop`, `pull` and `shake` of `project.json` do nothing here: change the code. `sfx`, `music`, `title` and the cuts work as usual. Shot too still: more camera travel and more acting in `Shots.tsx`. Colour too weak or dark: the kit's light or its `saturate()`.

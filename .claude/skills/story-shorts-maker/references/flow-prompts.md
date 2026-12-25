# FLOW-PROMPTS.md: format and prompt rules

For platform `google`: the user makes images and clips in Google Flow. (`other-tool.md` also points here for prompt rules.) Read the video's style file first (`styles.md`). The user copies every prompt by hand, so each one must be complete and sit in its own code block.

## File layout
1. Title and how-to in the user's language: project name, settings, which shots need 6 s or 8 s.
2. Character sheet.
3. Shots.
4. Checklist: characters, key images, clips in `clips/`, `music.mp3` if the user makes it, the phrase to send.

## How shots connect
Aim for 14-20 shots of 3-7 seconds in a 60-105 second video. Each shot is one camera journey with a **start image** and an **end image**. Veo 3.1 Fast takes both, at 4, 6 and 8 s (Flow on the web: Video > Frames > "Add start frame" / "Add end frame").

The heading says how a shot joins the one before it:

| join | Use when | What to make |
|---|---|---|
| `flow` | same place, the camera just carries on | the previous shot's end image **is** this shot's start image |
| `whip` | place or time jumps but the energy carries on | new start image; the render adds the blur |
| `cut` | shock, joke, new chapter | new start image |

Most joins should be `flow` or `whip`. In a `flow` chain of N shots the user makes only N+1 images.

The two images of one shot must be reachable by a camera move: same place, same light, same clothes, with at least one thing visible in both. If they have nothing in common, Veo melts one into the other. In that case add a middle image or use `whip`. The same goes for viewpoint: the two images may not face opposite ways. Going from a girl's face to what she sees turned her head backwards and then melted into the second picture. For face to point of view, end the first shot on the face and start a new shot with `whip`, or cut on a lightning flash or passing cloud.

Both images must also show the same world. White towers in the start image and low white houses in the end image made Veo demolish the towers to get there, so the new city seemed to be destroyed instead of the village. Make the second image with the first one attached as `ref`, and when something breaks or changes, name what does and say that the rest stays whole.

**Faces.** At least half of the shots start or end on a big face: head and shoulders filling the frame, or closer. In the reference about every second frame is a face; video 3 had mostly small figures in wide views and that was its largest difference. Keep wide views for reveals, with one clear subject and few small figures, since crowds of tiny people turn to noise on a phone.

## Shot format (parsed by plan_cuts.py)

````markdown
### Shot 02 · Dive to the buckle · join: flow · ref: C1
**VO:** "Still strapped to her seat. Two miles above the Amazon."
**Start image:** Shot 01 ki End image (K2)
**End image (K3) prompt:**
```
<what the frame shows>. Palette: <2-3 colours>. <STYLE LINE>
```
**Video prompt:**
```
One continuous shot, no cuts. The camera ... Meanwhile she ... The move ends on ...
```
````

- Number shots 1..N with no gaps. Leave the clip length and the time out: `plan_cuts.py` adds both, in the heading and at `**Video prompt**`. Run it before showing the user the file.
- `**VO:**` is the exact spoken words on one line, dialogue included, without tone tags or speaker names.
- A shot with an end frame needs a line starting with `**End image`. The render then plays the whole clip and fits its speed to the shot, so the last frame lands exactly on the cut.
- Number key images K1, K2 ... and say in plain words where each is reused.

## Style line
At the end of every image prompt, unchanged: the style line **for whole pictures** from the style file. If images come out wrong, use that file's correction at the front of the prompt. Regenerate until the character sheet is right before making anything else, because every later image inherits its style.

## Characters
Give each recurring person a label (C1, C2 ...) and a portrait prompt on a plain background: one exaggerated shape idea, hair, clothes with colours, expression.
- Make a separate character for each look and each age.
- Repeat the short description in every image prompt; the reference image alone drifts.
- Real people: take hair, clothes and age from the sources, and draw them kindly. Draw minors plainly and modestly. Dress them in trousers or a dress that covers the knees, seated with knees together, and keep the camera above or beside them, never low in front of their legs. A test clip whose camera dropped from the face to the sandals passed under the dress on the way and had to be cut. Check the in-between frames of every clip (`contact_sheet.py clips sheet.png --every 0.2`), not just its start and end, and never use such frames.
- `ref: C1` means: attach that character image **when generating the image**. The video step takes only the start and end images. Say this in the how-to, because users ask.

## Video prompts
Describe the journey in order, as time passes: where the camera starts, what it passes, where it arrives, and what the character does on the way.
- Open with "One continuous shot, no cuts."
- One strong camera path and one clear character action. More than that breaks hands and faces.
- Use speed words: "fast", "rushes", "snaps to". Timid words ("slow", "slightly", "gently") gave nearly still clips last time. Save slow for the saddest one or two moments.
- End with the motion line of the style file. It must forbid new characters and objects, and speed lines unless the style has them: without that, words like "fast" gave white anime streaks in 10 of 19 clips, and Veo added a live monkey and a flying gavel of its own.

## Clip length
`plan_cuts.py` says 4, 6 or 8 s. A clip longer than its shot plays faster, up to about 2x, which adds energy. x1 is enough.

## Check clips early
Ask for the first 3 clips, then run `measure.py clips` before the user makes the rest. Below about 70 movement the prompt is too timid: rewrite it with a longer camera path.

## Shots that get blocked
Flow refuses an injured minor, fuel on a wound, weapons pointed at people, visible bodies and similar. The video step can refuse even when the image was accepted, and changing only the video prompt rarely helps, because the image itself shows the problem. Write new image and video prompts that show the moment indirectly: the object in front and a distant silhouette, a reaction, shadows, the aftermath. The voice carries the detail.

Example: "She pours it into the wound" became a dented can on a dock with a small silhouette at the river behind it.

Write risky shots this way from the start. If one still fails, save its image as `images/shotNN.png`; the render animates it with a slow zoom.

## If the user can't use Flow that day
Wait for Flow; do not make the images elsewhere (`platforms.md`, "Never switch"). Stills alone are not an acceptable final video; the user found them too static.

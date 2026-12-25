# Clips from another video tool (platform codex or gemini)

The user chose to animate the images in a tool of their own. Claude draws complete pictures on the chosen platform, the user turns them into clips, and the render works as usual. Not yet tried on a full video (December 2026), so the 3-shot test matters here. Read the video's style file first (`styles.md`).

## Images
Such tools take whole pictures, not layers: draw a **start image** and an **end image** per shot, full 9:16 frame with people and background together, no `cutout`. `images.json` has the format of `animation.md`; name them `images/k01.png`, `images/k02.png` ... after the character images. Do not name them `shotNN.png`: the render uses those as stand-ins for missing clips.

Read these parts of `flow-prompts.md`, which hold here too: "How shots connect", "Style line" (whole pictures), "Characters", "Video prompts" and "Shots that get blocked". Attach the character image, and for the end image also the start image, as `refs`. In a `flow` chain the end image of one shot is the start image of the next.

If the tool takes a start image only, leave out the `**End image` line, describe the arrival in the video prompt, and join with `whip` or `cut`, because `flow` needs the exact last frame.

## SHOTS.md
````markdown
### Shot 02 · Dive to the buckle · join: flow · ref: C1
**VO:** "Still strapped to her seat. Two miles above the Amazon."
**Start image:** images/k02.png
**End image:** images/k03.png
**Video prompt:**
```
One continuous shot, no cuts. The camera ... The move ends on ...
```
````
Numbering and VO lines follow the rules in `animation.md`. `plan_cuts.py` adds the times and which of the tool's clip lengths to pick.

## The user's part
Tell them: open the tool, 9:16, highest quality they have, sound off, one clip per shot with its start and end image, the prompt and the length from the heading, then save as `clips/shot01.mp4` and so on. Shots 1-3 first; send the rest of the list only after the test is approved. A clip longer than its shot is expected, the render fits it.

## Changing between Claude and a tool later
If `animation.json` and its layer images exist, `animate.py --frames` writes each shot's first and last picture to `images/frames/`, so nothing has to be drawn again. In the other direction, complete pictures cannot be split into layers: new images are needed, so say that before switching.

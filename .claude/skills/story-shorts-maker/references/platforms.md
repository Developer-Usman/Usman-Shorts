# Platforms: the choice, the setup, and staying on it

## The question
First this one, then the style question (`styles.md`), then the setup check.

Ask it before anything else when the user starts a new story or video. Use the question tool (`AskUserQuestion`) if there is one, otherwise a numbered list. In the user's language, for example:

> Ye video kis platform se banani hai?
> 1. **Google AI**: main prompts likhunga, images aur clips aap Google Flow (Veo) me banayenge.
> 2. **Codex / ChatGPT**: images main Codex se banaunga (aap ka ChatGPT plan istemal hoga).
> 3. **Gemini**: images main gemini.google.com par banaunga (aap ka Google account).
> 4. **Claude code**: poora video main khud code (Remotion, 3D) se banaunga; koi AI image nahi, image credits nahi lagte.

**Always show the steps with the question** (the user's rule, 2026-12-22), so the user sees what each choice leads to before choosing. In the user's language, in this order, for example:

> | Step | 1. Google AI | 2. Codex / ChatGPT | 3. Gemini |
> |---|---|---|---|
> | 0a. Style ka sawal | aap chunte hain | same | same |
> | 0b. Setup | Flow me login (aap) | Codex install aur login check | Gemini me login (aap) |
> | 1. Stories | Claude ideas deta hai, aap chunte hain | same | same |
> | 2. Script aur fact check | Claude likhta hai, aap OK karte hain | same | same |
> | 3. Awaz (ElevenLabs) | Claude banata hai, aap sunte hain | same | same |
> | 4a. Animation ka sawal | nahi, clips Flow me bante hain | Claude ya koi aur tool? | Claude ya koi aur tool? |
> | 4b. Shot list | Claude, Flow prompts ke sath | Claude | Claude |
> | 4c. Pehle 3 shots ka test | images aur clips aap banate hain | images Codex se, clips Claude ya aap ke tool se | images Gemini se, clips Claude ya aap ke tool se |
> | 4d. Baqi shots | aap Flow me | 4c ki tarah | 4c ki tarah |
> | 5. Music aur sound effects | Claude (ElevenLabs) | same | same |
> | 6. Final render | Claude | same | same |
> | 7. Audit | Claude | same | same |
> | 8. Upload pack aur thumbnail | thumbnail aap Flow me | thumbnail Codex se | thumbnail Gemini se |
> | 9. SEO | Claude, jab aap "SEO karo" likhein | same | same |
> | 10. Dubs | sirf agar aap kahein | same | same |

- `code` (4) is the same as `codex` with these differences, to be shown as its own column or as a short list under the table: 0b. Node.js check; 4a. no animation question; 4c and 4d. Claude writes every shot in code, no images; 8. thumbnail from a frame of the video.
- With the question tool, print the table in the message just before it, and also put each platform's own steps, one per line, in that option's `preview` (or shortened in its `description` if there is no preview), because the user may see only the question window.
- After the answer, repeat only the chosen platform's steps as a numbered list, mark the style question as the current step, and say which steps need the user. Then ask for the style, and after that start the setup check.
- If this table and `SKILL.md` ever differ, `SKILL.md` is right: correct the table.

- If the user's message already names the platform, do not ask again: show that platform's step list and go on to the style question.
- One choice per video. For the next new video, ask again.
- Do not ask for work on a video that has `platform.json`, nor for audit, changes to sound or captions, SEO or dubs. An older folder without that file: `FLOW-PROMPTS.md` means `google`; with `images.json`, ask whether the rest should come from Codex or Gemini.
- Until the video folder exists, write the choice at the top of `STORIES.md` (`Platform: codex · Style: ahtyshamafzal-old-paper-cartoon`). In the new video folder run `steps.py choose google|codex|gemini|code`, which saves `platform.json`. The scripts read it.

| | 1 `google` | 2 `codex` | 3 `gemini` | 4 `code` |
|---|---|---|---|---|
| Images | the user, in Flow | Claude, `codex_image.py` | Claude, built-in browser and `gemini_image.py` | none: Claude draws in code |
| Moving clips | the user, in Flow (Veo) | asked at step 4: Claude or another tool | same as 2 | Claude, `code_video.py` |
| Shot list | `FLOW-PROMPTS.md` | `SHOTS.md` | `SHOTS.md` | `SHOTS.md` |
| Thumbnail | prompt; the user makes it in Flow | Claude, Codex | Claude, Gemini | Claude, a frame |
| Read at step 4 | `flow-prompts.md` | `animation.md`, or `other-tool.md` | `animation.md`, or `other-tool.md` | `code-video.md` |

Voice, music, effects, render, audit, upload pack, SEO and dubs are the same for all four; only the render command differs on `code`.

## Never switch
Everything visual in a video comes from the platform the user picked (the user's rule, 2026-12-21). When its limit is reached, a login fails or an image is refused:

1. Stop that work. Finished files stay.
2. Tell the user what happened, how many images or clips are done and left, and when it continues (the time the service names, if it names one).
3. Do what does not need images meanwhile, such as music and effects.
4. Continue on the **same** platform later: the same command skips what exists.

Do not use, offer or suggest another platform, and do not fill gaps with `derive_image.py`. Only when the user asks for a change by themselves, run `steps.py choose` again, and say that faces drawn by the other service will look different.

## Setup, checked when it is needed
Check, then fix only what is missing. Before installing anything say what and why, and wait for a yes. Sign-ins, passwords and codes are typed by the user, never by Claude.

| When | What | How |
|---|---|---|
| After the platform and style are chosen | platform | the matching section below |
| Before step 3 | ElevenLabs connector | `account_get_usage` answers; tell the user plan and credits. Not connected: ask them to connect it in the app's connector settings. The restricted connector has no music: say so now, not at step 5 |
| Before step 3 | Python | `steps.py check <platform>` lists missing packages |
| Before step 9 | Browser | the SEO step reads public pages only |

**Python (`<py>`).** The scripts need numpy, pillow and imageio-ffmpeg (which brings ffmpeg). Use the Shorts folder's own environment if it is there: `../.venv/bin/python` on a Mac, `..\.venv\Scripts\python.exe` on Windows. Otherwise use a system Python that has all three. If none does, after the user's yes, from the video folder:

```bash
uv venv ../.venv --python 3.11 && uv pip install --python ../.venv numpy pillow imageio-ffmpeg
```
Without `uv`: `python3 -m venv ../.venv`, then that environment's `python -m pip install numpy pillow imageio-ffmpeg`. `steps.py` itself runs on any Python 3.8 or newer.

### 1 Google AI
Ask the user to open Flow in their own browser with the account that has the Google AI plan, and to confirm they see their credits. Claude does not drive Flow: an earlier attempt landed in the wrong Google account.

### 2 Codex / ChatGPT
`steps.py check codex` looks for the Codex CLI and its login.
- CLI missing: offer `npm install -g @openai/codex` (needs Node.js; if npm is missing too, say so and point to OpenAI's Codex page).
- Not signed in: the user runs `codex login` in the terminal and signs in with their ChatGPT account in the browser window that opens. Then check again.
- The user does not want the CLI: they can make the images on chatgpt.com by hand, which is still this platform. Give the prompts from `images.json` one by one, with the green-screen sentence from `codex_image.py` for cut-outs, and the file name for each. Then remove the green with `codex_image.py --cut images/<name>.png`.

### 3 Gemini
Open `https://gemini.google.com/app` in the built-in browser pane. If it shows a sign-in button, ask the user to sign in there once and to say when it is done. Use the website, not the Gemini desktop app, which would take over the screen. How to make images: `animation.md`, "Images from Gemini".

### 4 Claude code
`steps.py check code` looks for Node.js 20 or newer, the Remotion packages and, for a map style, the maps and map tools. Everything was set up in the Shorts folder on 2026-12-25 (`.claude/tools/`, `.claude/skills/`, `map-data/`). On another computer: Node.js from nodejs.org after the user's yes; the packages are then downloaded by `code_video.py new`; `map-data/` has to be copied over.

## The second question: who animates (only `codex` and `gemini`)
Ask at the start of step 4, **before the first image is drawn**, because the answer decides which images are needed:

> Images ke baad animation main khud (Claude) karoon, ya aap kisi aur tool se karwana chahte hain?
> 1. **Claude**: layers, camera aur poses; koi extra kharcha nahi. Hont nahi hilte, chalna saada hota hai.
> 2. **Koi aur tool** (Kling, Runway, Hailuo ...): main har shot ka prompt dunga, clips aap wahan banayenge.

- Claude: `steps.py animate claude`, then `animation.md`.
- Another tool: ask which one and which clip lengths it offers, then `steps.py animate "Kling" --clips 5,10`, then `other-tool.md`.
- Never start `animate.py` without this answer.

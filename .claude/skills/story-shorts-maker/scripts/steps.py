"""Keeps a video on its chosen platform and style and in the right order. Standard library only.

  python steps.py check google|codex|gemini|code   what this computer still needs for that platform
  python steps.py choose google|codex|gemini|code  run in the video folder: saves the choice in platform.json
  python steps.py styles                      every style in the styles folder, with a check of its file
  python steps.py style ahtyshamafzal-old-paper-cartoon          run in the video folder: saves the style in platform.json
  python steps.py animate claude              ... who moves the images (codex and gemini only): Claude's animate.py,
  python steps.py animate "Kling" --clips 5,10    or another tool, with the clip lengths it offers in seconds
  python steps.py                             run in the video folder: what is done, what is now, what comes next"""
import glob, importlib.util, json, os, re, shutil, subprocess, sys
import step_audit, styles

sys.stdout.reconfigure(encoding="utf-8")
NAMES = {"google": "Google AI (Flow / Veo)", "codex": "Codex / ChatGPT", "gemini": "Gemini", "code": "Claude code (Remotion 3D, no AI images)"}


def load(path, default=None):
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else default


def choice():
    return load("platform.json", {})


def require(name):
    """Called by the image scripts: images of one video come from the chosen platform only."""
    got = choice().get("images")
    if got != name:
        sys.exit(f"STOP: platform.json says {NAMES.get(got, 'nothing yet')}, this script is for {NAMES[name]}. "
                 "Never switch by yourself; only the user changes the platform (steps.py choose).")
    if not choice().get("style"):
        sys.exit("STOP: no style chosen. Ask the user, then steps.py style <name> (steps.py styles lists them).")


def save(**kw):
    c = {**choice(), **kw}
    if c.get("images") and c.get("style") in styles.names():
        s = styles.read(c["style"])[0]
        if c["images"] not in styles.platforms(s):
            sys.exit(f"STOP: {s['name']} cannot be made on platform {c['images']}, only on: {', '.join(styles.platforms(s))}. "
                     "Not saved. Ask the user: another style, or another platform.")
    if c.get("images") in ("google", "code"):    # Flow or Remotion makes the clips: no animation choice
        c.pop("animation", None), c.pop("clip_lengths", None)
    with open("platform.json", "w", encoding="utf-8") as f:
        json.dump(c, f, indent=1, ensure_ascii=False)
    print("saved platform.json:", json.dumps(c, ensure_ascii=False))


def check(name):
    miss = [p for m, p in (("numpy", "numpy"), ("PIL", "pillow"), ("imageio_ffmpeg", "imageio-ffmpeg"))
            if not importlib.util.find_spec(m)]
    print("MISSING Python packages: " + " ".join(miss) if miss else "OK      Python packages")
    if name == "codex":
        exe = shutil.which("codex")
        if not exe:
            print("MISSING Codex CLI: not installed, or not on the PATH")
            miss.append("codex")
        else:
            r = subprocess.run([exe, "login", "status"], stdin=subprocess.DEVNULL, capture_output=True, text=True, encoding="utf-8", errors="replace")
            says = (r.stdout + r.stderr).strip()[:200]
            print(("OK      " if r.returncode == 0 else "MISSING ") + f"Codex login: {says}")
            if r.returncode:
                miss.append("login")
    elif name == "code":
        node = shutil.which("node")
        v = subprocess.run([node, "-v"], capture_output=True, text=True).stdout.strip() if node else ""
        ok = bool(v) and int(v[1:].split(".")[0]) >= 20 and bool(shutil.which("npx"))
        print(f"OK      Node.js {v}" if ok else f"MISSING Node.js 20 or newer {v}")
        if not ok:
            miss.append("node")
        for p, what in ((".claude/tools/remotion/node_modules/remotion", "Remotion packages (else npm downloads them, about 650 MB)"),
                        ("map-data/world_21600x10800.jpg", "satellite maps, only for a map style"),
                        (".claude/tools/rea-venv/bin/python", "map tools (cv2, shapely), only for a map style")):
            here = any(os.path.exists(os.path.join(d, p)) for d in (".", ".."))
            print(("OK      " if here else "LOOK    not found: ") + what)
    elif name == "gemini":
        print("LOOK    gemini.google.com must be signed in, in the built-in browser pane: open it and look")
    else:
        print("ASK     the user makes images and clips in Google Flow: is the account signed in, with credits?")
    print("LOOK    ElevenLabs connector: account_get_usage must answer (needed from step 3)")
    sys.exit(1 if miss else 0)


def status():
    from names import video_file
    c, P = choice(), load("project.json", {})
    img, anim = c.get("images"), c.get("animation")
    n = len(P.get("shots", []))
    clips = {int(m.group(1)) for f in glob.glob("clips/*.m*") if (m := re.search(r"(\d+)", os.path.basename(f)))}
    have = len([s for s in P.get("shots", []) if s["n"] in clips])
    jobs = load("images.json", [])
    drawn = sum(os.path.exists(j["out"]) for j in jobs)
    final = video_file(P)
    base = os.path.splitext(final)[0]
    by_hand = img == "google" or anim not in (None, "claude")
    rows = [("0 Platform", img in NAMES, NAMES.get(img, "older folder with FLOW-PROMPTS.md: run steps.py choose google" if os.path.exists("FLOW-PROMPTS.md")
                                                     else "ask the user: Google AI, Codex/ChatGPT, Gemini or Claude code")),
            ("0 Style", c.get("style") in styles.names(), c.get("style") or "ask the user (steps.py styles); a video from before styles: ahtyshamafzal-old-paper-cartoon"),
            ("2 Script", os.path.exists("SCRIPT.md"), "the user approves it"),
            ("3 Voice", os.path.exists("voiceover.mp3") and os.path.exists("words.json"), "ElevenLabs; the user listens")]
    if img not in ("google", "code"):
        rows.append(("4 Who animates", bool(anim), anim or "ask the user: Claude, or another tool"))
    rows.append(("4 Shot list", n > 0, f"{n} shots"))
    if img == "code":
        done = os.path.exists(final) or os.path.exists("TEST.mp4")
        rows += [("4 Remotion", os.path.isdir("remotion/src"), "code_video.py new, then sync"),
                 ("4 Test, 3 shots", done, "code_video.py render --first 3; the user looks at it")]
    elif img != "google":
        rows.append(("4 Images", (bool(jobs) and drawn == len(jobs)) or (n > 0 and have == n), f"{drawn} of {len(jobs)}, first only shots 1-3"))
    rows += [] if img == "code" else [("4 Test, 3 shots", os.path.exists("TEST.mp4") or (n > 0 and have == n), "TEST.mp4; the user looks at it"),
             ("4 Clips", n > 0 and have == n, f"{have} of {n}, made by " +
              (("the user in " + ("Flow" if img == "google" else str(anim))) if by_hand else "animate.py")),
             ]
    rows += [("5 Music, effects", os.path.exists("music.mp3") and bool(glob.glob("sfx/*.mp3")), "ElevenLabs"),
             ("6 Final video", os.path.exists(final), final),
             ("7 Audit", os.path.exists(final) and os.path.exists("AUDIT.md") and
              os.path.getmtime("AUDIT.md") >= os.path.getmtime(final), "AUDIT.md, newer than the video"),
             ("8 Upload pack", os.path.exists("UPLOAD-PACK.md"), "UPLOAD-PACK.md"),
             ("8 Thumbnail", bool(glob.glob(glob.escape(base) + " - thumbnail.*")), "made on the chosen platform"),
             ("9 SEO", bool(glob.glob("SEO-*.md")), "the user says: SEO karo"),
             ("11 Upload folder", os.path.exists("Drive-Upload/READY.txt"), "Drive-Upload/, after the dubs (upload_folder.py)")]
    # Every step needs its audit (references/step-audits.md). Videos finished before this rule, without audits.json, are left alone.
    keys = {"2 Script": "script", "3 Voice": "voice", "4 Test, 3 shots": "test", "5 Music, effects": "sound", "6 Final video": "final",
            "8 Upload pack": "pack", "8 Thumbnail": "thumbnail", "9 SEO": "seo", "11 Upload folder": "upload"}
    before = not os.path.exists("audits.json") and os.path.exists("Drive-Upload/READY.txt")
    need = {}
    for r in rows:
        k = keys.get(r[0])
        if k and r[1] and not before and not (k == "test" and (os.path.exists(final) or not os.path.exists("TEST.mp4"))):
            if (s := step_audit.state(k)) != "ok":
                need[r[0]] = f"step_audit.py {k}" + (" again, the file changed after its audit" if s == "old" else "")
    if not before and glob.glob("dubs/*/* Audio.mp3") and (s := step_audit.state("dubs")) != "ok":
        rows.insert(-1, ("10 Dubs", True, "dubs/"))
        need["10 Dubs"] = "step_audit.py dubs" + (" again, a file changed after its audit" if s == "old" else "")
    todo = [r for r in rows if not r[1] or r[0] in need]
    for r in rows:
        mark = "AUDIT" if r[0] in need else "DONE" if r[1] else "NOW" if r is todo[0] else "NEXT" if len(todo) > 1 and r is todo[1] else ""
        print(f"{mark:5s} {r[0]:18s} {need.get(r[0], r[2])}")
    if need:
        print("AUDIT = made, but not checked: audit and fix it before the user gets it or the next step starts.")
    if not todo:
        print("All steps are done. Only when asked: 10 Dubs, 12 Upload (references/upload.md).")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        status()
    elif len(a) == 2 and a[0] in ("check", "choose") and a[1] in NAMES:
        check(a[1]) if a[0] == "check" else save(images=a[1])
    elif a == ["styles"]:
        for n in styles.names():
            s, bad = styles.read(n)
            print(f"{n}  [{s.get('status', '?')}]  {s.get('name', '?')}: {s.get('summary', '?')}  (platforms: {', '.join(styles.platforms(s))})")
            for b in bad:
                print("   CHECK", b)
    elif len(a) == 2 and a[0] == "style":
        if a[1] not in styles.names():
            sys.exit(f"no styles/{a[1]}.md. There are: {', '.join(styles.names())}")
        save(style=a[1])
    elif len(a) >= 2 and a[0] == "animate":
        if choice().get("images") not in ("codex", "gemini"):
            sys.exit("animate is only for codex and gemini: choose the platform first")
        lengths = [int(x) for x in a[a.index("--clips") + 1].split(",")] if "--clips" in a else []
        save(animation="claude" if a[1].lower() == "claude" else a[1], clip_lengths=lengths)
    else:
        sys.exit(__doc__)

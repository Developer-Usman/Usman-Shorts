"""Platform code: pictures drawn by Claude in Remotion and three.js, no AI images. Run in the video folder:
  code_video.py new               copies the working example of the chosen style to remotion/, with its packages
  code_video.py sync              after step 3 and after plan_cuts.py: writes remotion/src/captions.json, mouth.json and
                                  shots.json and public/vo.wav from words.json, voiceover.mp3 and project.json
  code_video.py sheet 12 60 ...   draws these frames side by side: _work/sheet.jpg
  code_video.py render            the finished video, named after its title;  --first 3 = TEST.mp4 with the first 3 shots
  code_video.py still 120         one frame as "<Title> - thumbnail.png"; --comp Thumb for another composition, --out <file>
  code_video.py places home ...   kits with painted places: paints src/Places.tsx to public/bg-<name>.webp; no name = all
Remotion makes the pictures with captions; music, effects and voice are mixed by render.py from project.json, as on every
platform, so sound changes and dubs work the same. See references/code-video.md."""
import glob, json, os, re, shlex, shutil, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np
import imageio_ffmpeg
import styles
from names import video_file, video_title

FF, FPS, R = imageio_ffmpeg.get_ffmpeg_exe(), 24, "remotion"
GL = "--gl=swangle" if sys.platform.startswith("linux") else "--gl=angle"      # Linux: no graphics card
HERE = os.path.dirname(os.path.abspath(__file__))
NPX, NPM = (shutil.which(x) or x for x in ("npx", "npm"))
load = lambda p: json.load(open(p, encoding="utf-8"))


def write(path, data):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)


def copy(a, b):
    """A clone on a Mac: at once and without using space twice."""
    if sys.platform != "darwin" or subprocess.run(["cp", "-Rc", a, b], stderr=subprocess.DEVNULL).returncode:
        shutil.copytree(a, b, symlinks=True, dirs_exist_ok=True)


def deps(folder):
    p = load(f"{folder}/package.json")
    return p.get("dependencies"), p.get("devDependencies")


def new():
    c = load("platform.json") if os.path.exists("platform.json") else {}
    if c.get("images") != "code":
        sys.exit("STOP: platform.json does not say code. Only the user chooses the platform (steps.py choose code).")
    kit = styles.read(styles.current()["id"])[0].get("kit")
    src = os.path.join(HERE, "..", "kits", kit or "-", "template")
    if not os.path.isdir(src):
        sys.exit("this style has no kit for platform code")
    if os.path.exists(R):
        sys.exit("remotion/ exists already: go on with it")
    copy(src, R)
    shutil.rmtree(f"{R}/audio-src", ignore_errors=True)          # the example's voice; ours is made in step 3
    if os.path.exists(f"{R}/SCRIPT.md"):
        os.remove(f"{R}/SCRIPT.md")
    maps = os.path.abspath("../map-data")
    if os.path.exists(f"{R}/prep.py"):
        t = open(f"{R}/prep.py", encoding="utf-8").read()
        t = t.replace('D = "../map-data/"', f"D = {maps + os.sep!r}")
        open(f"{R}/prep.py", "w", encoding="utf-8").write(t)
        print("maps:", maps if os.path.isdir(maps) else f"MISSING {maps}")
    os.makedirs("sfx", exist_ok=True)
    for f in glob.glob(f"{R}/public/*.mp3"):                     # effects may be used again, the example's music not
        if os.path.basename(f) != "music.mp3" and not os.path.exists(f"sfx/{os.path.basename(f)}"):
            shutil.copy(f, "sfx/")
    for p in ["../.claude/tools/remotion", *glob.glob("../*/remotion")]:
        if os.path.abspath(p) != os.path.abspath(R) and os.path.isdir(f"{p}/node_modules/remotion") and deps(p) == deps(R):
            copy(f"{p}/node_modules", f"{R}/node_modules")
            break
    else:
        print("no matching packages in this folder: downloading them with npm ci")
        subprocess.run([NPM, "ci", "--no-audit", "--no-fund"], cwd=R, check=True)
    print(f"ready: {R}/ (example of {kit}); effects copied to sfx/. Replace the example's story, people, places and sounds.")


def sync():
    words, C = load("words.json")["words"], styles.current()["captions"]
    P = load("project.json") if os.path.exists("project.json") else {}
    dur = P.get("duration") or round(words[-1]["end"] + 1.2, 2)
    n, chars = C.get("max_words", 3), C.get("max_chars", 15)
    rows, cur = [], []
    for w in words:
        if cur and len(" ".join(x["text"] for x in cur) + " " + w["text"]) > chars + 4:
            rows.append(cur)
            cur = []
        cur.append(w)
        if len(cur) == n or w["text"].rstrip("\"'”’")[-1:] in tuple(".?!,…:;"):
            rows.append(cur)
            cur = []
    if cur:
        rows.append(cur)
    caps = [[" ".join(x["text"] for x in r), round(r[0]["start"], 3), round(r[-1]["end"] + 0.45, 3)] for r in rows]
    for a, b in zip(caps, caps[1:]):
        a[2] = min(a[2], b[1])
    caps[-1][2] = min(caps[-1][2], dur)
    write(f"{R}/src/captions.json", caps)
    subprocess.run([FF, "-v", "error", "-y", "-i", "voiceover.mp3", "-af", "loudnorm=I=-16:TP=-1.5,apad", "-t", str(dur), "-ar", "48000",
                    "-ac", "1", f"{R}/public/vo.wav"], check=True)
    with wave.open(f"{R}/public/vo.wav") as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
        k = w.getframerate() // FPS
    rms = [float(np.sqrt((a[i * k:(i + 1) * k] ** 2).mean())) for i in range(len(a) // k)]
    write(f"{R}/src/mouth.json", [round(min(1, (x / 0.16) ** 0.8), 2) if x > 0.012 else 0 for x in rms])
    cut = [round(s["start"] * FPS) for s in P.get("shots", [])] + [round(dur * FPS)]
    write(f"{R}/src/shots.json", {"frames": cut[-1], "shots": [{"n": i + 1, "from": f, "frames": g - f} for i, (f, g) in enumerate(zip(cut, cut[1:]))]})
    print(f"{len(caps)} captions, {len(cut) - 1} shots, {cut[-1]} frames ({dur} s)" + ("" if P else "   no project.json yet: run plan_cuts.py, then sync again"))


def browser():
    """Mac: Chrome's separate graphics process sometimes gets no display timer; then no page ever draws and every render ends with
    "Waiting for root component to load". A small starter file keeps the graphics inside the main process."""
    found = sorted(glob.glob(f"{R}/node_modules/.remotion/chrome-headless-shell/*/*/*/chrome-headless-shell"))
    if sys.platform.startswith("linux") and not found and os.path.exists(os.environ.get("CHROME_PATH", "")):
        return [f"--browser-executable={os.environ['CHROME_PATH']}", "--chrome-mode=chrome-for-testing"]   # Claude cloud session
    if sys.platform != "darwin" or not found:
        return []
    os.makedirs("_work", exist_ok=True)
    path = os.path.abspath("_work/browser.sh")
    with open(path, "w", encoding="utf-8") as f:
        f.write(f'#!/bin/zsh\nexec {shlex.quote(os.path.abspath(found[-1]))} --in-process-gpu "$@"\n')
    os.chmod(path, 0o755)
    return [f"--browser-executable={path}"]


def remotion(*args):
    if subprocess.run([NPX, "remotion", *args, GL, f"--concurrency={os.environ.get('CONC', 6)}", "--bundle-cache=false",
                       "--log=error", *browser()], cwd=R).returncode:
        sys.exit("Remotion stopped: read the message above. On a busy computer try again with CONC=4 before the command.")


def places(names):
    src = f"{R}/src/Places.tsx"
    if not os.path.exists(src):
        sys.exit("this kit has no painted places")
    known = re.findall(r"(\w+):", re.search(r"PLACES[^=]*=\s*\{(.*?)\}", open(src, encoding="utf-8").read(), re.S).group(1))
    wrong = [n for n in names if n not in known]
    if wrong:
        sys.exit(f"not in PLACES: {', '.join(wrong)}. There are: {', '.join(known)}")
    b, web = os.path.abspath("_work/_bundle"), browser()
    shutil.rmtree(b, ignore_errors=True)
    if subprocess.run([NPX, "remotion", "bundle", "--log=error", "--bundle-cache=false", "--out-dir", b], cwd=R, stdout=subprocess.DEVNULL).returncode:
        sys.exit("Remotion stopped")

    def paint(n):
        return subprocess.run([NPX, "remotion", "still", b, "Place", f"public/bg-{n}.webp", "--props=" + json.dumps({"name": n}), "--image-format=webp",
                               GL, "--log=error", *web], cwd=R).returncode
    with ThreadPoolExecutor(4) as ex:
        bad = [n for n, code in zip(names or known, ex.map(paint, names or known)) if code]
    shutil.rmtree(b)
    print("not painted: " + ", ".join(bad) if bad else f"painted: {', '.join(names or known)}")


def sheet(frames):
    d = os.path.abspath("_work/_frames")
    shutil.rmtree(d, ignore_errors=True)
    os.makedirs(d)
    remotion("render", "Short", d, "--sequence", "--frames=" + ",".join(frames), "--image-format=jpeg", "--scale=0.4")
    from PIL import Image
    ims = [Image.open(f) for f in sorted(glob.glob(f"{d}/*.jpeg"), key=lambda f: int(re.findall(r"\d+", os.path.basename(f))[-1]))]
    w, h = ims[0].size
    out = Image.new("RGB", (min(6, len(ims)) * (w + 6), -(-len(ims) // 6) * (h + 6)))
    for i, im in enumerate(ims):
        out.paste(im, (i % 6 * (w + 6), i // 6 * (h + 6)))
    out.save("_work/sheet.jpg", quality=88)
    shutil.rmtree(d)
    print("_work/sheet.jpg, left to right")


def mixer(first):
    """render.py without its last line main(): its sound mix, without its pictures."""
    path = os.path.join(HERE, "render.py")
    src = open(path, encoding="utf-8").read().rstrip()
    if not src.endswith("\nmain()"):
        sys.exit("render.py must end with main()")
    argv, sys.argv = sys.argv, ["render.py", *(["--first", str(first)] if first else [])]
    ns = {"__name__": "mix"}
    exec(compile(src[:-len("main()")], path, "exec"), ns)
    sys.argv = argv
    return ns


def render(first):
    P = load("project.json")
    M = mixer(first)
    miss = [f for f in ["voiceover.mp3"] + ([M["P"]["music"]["file"]] if M["P"].get("music") else []) +
            [f"sfx/{x['name']}.mp3" for x in M["P"].get("sfx", [])] if not os.path.exists(f)]
    if miss:
        sys.exit("missing: " + ", ".join(miss))
    for cmd in (["tsc", "--noEmit"], ["eslint", "src"]):
        if subprocess.run([NPX, *cmd], cwd=R).returncode:
            sys.exit(f"{cmd[0]} found mistakes: fix them first")
    total, nf = round(P["duration"] * FPS), M["NF"]
    os.makedirs("_work", exist_ok=True)
    raw = os.path.abspath("_work/raw.mp4")
    remotion("render", "Short", raw, "--muted", f"--crf={os.environ.get('CRF', 18)}", *([f"--frames=0-{nf - 1}"] if nf < total else []))
    n = int(re.findall(r"frame=\s*(\d+)", subprocess.run([FF, "-hide_banner", "-i", raw, "-map", "0:v", "-c", "copy", "-f", "null", "-"],
                                                        capture_output=True, text=True).stderr)[-1])
    if n != nf:
        sys.exit(f"the composition has {n} frames, project.json wants {nf}: set durationInFrames from src/shots.json")
    M["mix_audio"]()
    out = M["OUT"]
    subprocess.run([FF, "-y", "-v", "error", "-i", raw, "-f", "f32le", "-ar", str(M["SR"]), "-ac", "2", "-i", "_mix.f32", "-map", "0:v", "-map", "1:a",
                    "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-t", str(M["DUR"]),
                    "-metadata", f"title={video_title(P)}", "-movflags", "+faststart", out], check=True)
    os.remove("_mix.f32")
    os.remove(raw)
    print(f"OK {out}  {M['DUR']}s  {os.path.getsize(out) / 1e6:.0f} MB. Now audit.py" + (" TEST.mp4" if first else ""))


def still(frame, comp, out=None):
    out = out or os.path.splitext(video_file(load("project.json")))[0] + " - thumbnail.png"
    if subprocess.run([NPX, "remotion", "still", comp, os.path.abspath(out), f"--frame={frame}", GL, "--bundle-cache=false", "--log=error", *browser()], cwd=R).returncode:
        sys.exit("Remotion stopped")
    print(out)


if __name__ == "__main__":
    a = sys.argv[1:]
    opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
    if not a or a[0] not in ("new", "sync", "sheet", "render", "still", "places"):
        sys.exit(__doc__)
    if a[0] != "new" and not os.path.isdir(R):
        sys.exit("no remotion/ here: run code_video.py new first")
    if a[0] == "new":
        new()
    elif a[0] == "sync":
        sync()
    elif a[0] == "sheet" and a[1:]:
        sheet(a[1:])
    elif a[0] == "render":
        render(int(opt("--first", 0)))
    elif a[0] == "still":
        still(a[1] if a[1:] else "0", opt("--comp", "Short"), opt("--out"))
    elif a[0] == "places":
        places(a[1:])
    else:
        sys.exit(__doc__)

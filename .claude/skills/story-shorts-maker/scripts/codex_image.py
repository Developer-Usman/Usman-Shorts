"""Make images with the Codex CLI's built-in image tool (the user's ChatGPT login, no API key).

One image:   python codex_image.py --out images/K1.png --prompt "..." [--ref images/C1.png ...] [--cutout]
A whole list: python codex_image.py --batch images.json [--jobs 3] [--only s03 s04] [--force]
Remove green only: python codex_image.py --cut images/s01-man-a.png
Only for videos whose platform.json says "codex".

images.json is a list of {"out": "images/s01-bg.png", "prompt": "...", "refs": ["images/C1.png"], "cutout": false}.
Files that exist are skipped unless --force. An entry whose refs are not made yet waits for them.
"cutout": the figure is drawn on flat green and the green is removed, so the PNG has a transparent background.
One image takes about 3 minutes; --jobs runs several at once."""
import argparse, glob, hashlib, json, os, re, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from steps import require

GREEN = ("The subject stands alone on a perfectly flat, uniform, pure chroma-key green background (#00FF00) that fills "
         "the whole frame: no scenery, no ground, no floor shadow, no gradient, no green anywhere on the subject, and "
         "the whole subject is inside the frame with a margin of green on every side.")
ASK = ("Use your built-in image generation tool (image_gen) to make exactly ONE image. Do not write code to draw it "
       "and do not use any API key or script. {refs}Image description:\n\n{prompt}\n\n"
       "Then copy the generated PNG to this exact path: {out}\nReply with only that path.")


def cut_out(path):
    """Remove the flat background colour (taken from the corners) and save an RGBA PNG."""
    import numpy as np
    from PIL import Image
    a = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    k = 12
    key = np.median(np.concatenate([a[:k, :k], a[:k, -k:], a[-k:, :k], a[-k:, -k:]]).reshape(-1, 3), axis=0)
    d = np.sqrt(((a - key) ** 2).sum(-1))
    alpha = np.clip((d - 70) / 90, 0, 1)                      # 0 at the key colour, 1 from distance 160
    alpha = alpha * alpha * (3 - 2 * alpha)
    ch = int(key.argmax())                                    # the key channel: pull its spill out of the edges
    other = np.delete(a, ch, axis=2).max(-1)
    a[..., ch] = np.where(alpha < 1, np.minimum(a[..., ch], other), a[..., ch])
    out = np.dstack([a, alpha * 255]).astype(np.uint8)
    im = Image.fromarray(out, "RGBA")
    box = im.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox()
    if box:
        im = im.crop(box)                                     # tight box, so "height" in animation.json is the figure
    im.save(path)
    gone = float((alpha < 0.5).mean())
    if not 0.15 < gone < 0.93:
        print(f"CHECK {path}: {gone:.0%} of the picture was removed as background, look at it")


def drop_codex_copy(out, t0):
    """Codex keeps its own copy under ~/.codex/generated_images. The user wants the image in the project only,
    so remove the copy that is byte-for-byte this image (made during this call) and its folder if that is now empty."""
    digest = lambda p: hashlib.sha256(open(p, "rb").read()).hexdigest()
    home = os.path.join(os.path.expanduser("~"), ".codex", "generated_images")
    size, mine = os.path.getsize(out), None
    for p in glob.glob(os.path.join(home, "*", "*.png")):
        if os.path.getmtime(p) >= t0 - 2 and os.path.getsize(p) == size:
            mine = mine or digest(out)
            if digest(p) == mine:
                os.remove(p)
                if not os.listdir(os.path.dirname(p)):
                    os.rmdir(os.path.dirname(p))


def make(job, force=False):
    out = os.path.abspath(job["out"])
    if os.path.exists(out) and not force:
        return f"skip  {job['out']} (exists)"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    refs = [os.path.abspath(r) for r in job.get("refs", [])]
    for r in refs:
        if not os.path.exists(r):
            return f"FAIL  {job['out']}: reference {r} is missing"
    prompt = job["prompt"].strip() + ("\n\n" + GREEN if job.get("cutout") else "")
    note = ("The attached image(s) are references: keep the same character design, proportions, clothes, colours and "
            "drawing style exactly. " if refs else "")
    codex = shutil.which("codex") or sys.exit("codex CLI not found: install it and run `codex login`")
    cmd = [codex, "exec", "--skip-git-repo-check", "-s", "workspace-write", "-C", os.path.dirname(out)]
    for r in refs:
        cmd += ["-i", r]
    t0 = time.time()
    if os.path.exists(out):
        os.remove(out)
    r = subprocess.run(cmd, input=ASK.format(refs=note, prompt=prompt, out=out), capture_output=True, text=True,
                       encoding="utf-8", errors="replace", timeout=900)
    if not os.path.exists(out):                               # Codex made it but did not copy it: fetch it ourselves
        home = os.path.join(os.path.expanduser("~"), ".codex", "generated_images")
        named = [p for p in re.findall(r"(?:[A-Za-z]:\\|/)[^\s'\"]+?\.png", r.stdout + r.stderr) if "generated_images" in p]
        new = [p for p in glob.glob(os.path.join(home, "*", "*.png")) if os.path.getmtime(p) > t0]
        src = next((p.replace("\\\\", "\\") for p in named if os.path.exists(p.replace("\\\\", "\\"))), None)
        if not src and len(new) == 1:
            src = new[0]
        if not src:
            limit = re.search(r"hit your usage limit[^\n]*", r.stdout + r.stderr)
            if limit:                                         # the ChatGPT plan's allowance is used up: stop, do not retry
                return f"LIMIT {job['out']}: Codex says: {limit.group(0)[:160]}"
            tail = (r.stdout + r.stderr).strip()[-600:]
            return f"FAIL  {job['out']}: no image came back ({time.time() - t0:.0f}s)\n{tail}"
        shutil.copy(src, out)
    drop_codex_copy(out, t0)
    if job.get("cutout"):
        cut_out(out)
    return f"OK    {job['out']} ({time.time() - t0:.0f}s)"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out"), ap.add_argument("--prompt"), ap.add_argument("--prompt-file")
    ap.add_argument("--ref", nargs="*", default=[]), ap.add_argument("--cutout", action="store_true")
    ap.add_argument("--batch"), ap.add_argument("--jobs", type=int, default=3)
    ap.add_argument("--cut", nargs="+", help="remove the green from pictures that exist")
    ap.add_argument("--only", nargs="*"), ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    require("codex")
    if a.cut:
        for p in a.cut:
            cut_out(p)
            print("OK   ", p)
        return
    if not a.batch:
        text = a.prompt or open(a.prompt_file, encoding="utf-8").read()
        print(make({"out": a.out, "prompt": text, "refs": a.ref, "cutout": a.cutout}, a.force))
        return
    jobs = json.load(open(a.batch, encoding="utf-8"))
    if a.only:
        jobs = [j for j in jobs if any(k in j["out"] for k in a.only)]
    outs = {os.path.abspath(j["out"]) for j in jobs}
    left = [j for j in jobs if a.force or not os.path.exists(j["out"])]
    print(f"{len(jobs) - len(left)} exist, {len(left)} to make, about {len(left) * 3 / max(1, a.jobs):.0f} min")
    failed = 0
    while left:                                               # in waves: an image waits for the references it needs
        done = {os.path.abspath(j["out"]) for j in jobs if os.path.exists(j["out"])} if not a.force else \
            outs - {os.path.abspath(j["out"]) for j in left}
        wave = [j for j in left if all(os.path.abspath(r) not in outs or os.path.abspath(r) in done
                                       for r in j.get("refs", []))]
        if not wave:
            print("FAIL  the rest wait for references that could not be made:", [j["out"] for j in left])
            failed += len(left)
            break
        stop = []
        def one(j):
            return f"LIMIT {j['out']}: not tried" if stop else make(j, a.force)
        with ThreadPoolExecutor(a.jobs) as ex:
            for msg in ex.map(one, wave):
                if msg.startswith("LIMIT") and not stop:
                    stop.append(msg)
                    print(msg, flush=True)
                elif not msg.startswith("LIMIT"):
                    print(msg, flush=True)
                failed += msg.startswith(("FAIL", "LIMIT"))
        if stop:
            todo = sum(1 for j in jobs if not os.path.exists(j["out"]))
            print(f"STOPPED: Codex usage limit. {todo} images are still to make; run the same command again after the time Codex names.")
            sys.exit(2)
        left = [j for j in left if j not in wave]
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()

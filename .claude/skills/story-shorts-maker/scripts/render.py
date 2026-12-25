"""Render the finished video, named after its title. Run in the video folder:  python render.py   (--check only lists problems,
--first 3 renders just the first 3 shots to TEST.mp4)
Needs project.json, words.json, voiceover.mp3, music.mp3, clips/, sfx/. Clip audio is never read,
so a clip's own sound is never heard. project.json is described in the skill's references/render.md."""
import glob, json, os, re, subprocess, sys
import numpy as np
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageEnhance, ImageFont
from names import video_file, video_title
import styles

FF = imageio_ffmpeg.get_ffmpeg_exe()
FPS, W, H, SR = 24, 1080, 1920, 44100        # clips are 24 fps: 30 would make pans stutter
P = json.load(open("project.json", encoding="utf-8"))
OUT = video_file(P)
DUR = P["duration"]
NF = round(DUR * FPS)
SHOTS = P["shots"]
START = {s["n"]: s["start"] for s in SHOTS}
if "--first" in sys.argv:                        # quick test of the first N shots
    k = int(sys.argv[sys.argv.index("--first") + 1])
    if k < len(SHOTS):
        DUR, SHOTS = SHOTS[k]["start"], SHOTS[:k]
        NF = round(DUR * FPS)
    OUT = "TEST.mp4"
    lost = [x["name"] for x in P.get("sfx", []) if not os.path.exists(f"sfx/{x['name']}.mp3")]
    P["sfx"] = [x for x in P.get("sfx", []) if x["name"] not in lost]
    if P.get("music") and not os.path.exists(P["music"]["file"]):
        lost.append(P.pop("music")["file"])
    if lost:                                     # a test of the pictures may run before step 5
        print("NOTE: test without " + ", ".join(sorted(set(lost))))
CUT = [round(s["start"] * FPS) for s in SHOTS] + [NF]


def numbered(pattern):
    found = {}
    for p in sorted(sum((glob.glob(x) for x in pattern), [])):
        m = re.search(r"(\d+)", os.path.basename(p))
        if m:
            if int(m.group(1)) in found:
                print(f"NOTE: two files for shot {int(m.group(1))}: using {p}")
            found[int(m.group(1))] = p
    return found


CLIPS = numbered(["clips/*.mp4", "clips/*.mov"])
STILLS = numbered(["images/shot*.png", "images/shot*.jpg"])   # only shotNN stills; other images are layers for animate.py


def when(x):
    """12.5, "s6" (start of shot 6), "s6-0.1", or "end"."""
    if isinstance(x, (int, float)):
        return float(x)
    m = re.fullmatch(r"(?:s(\d+)|(end))([+-][\d.]+)?", x.replace(" ", ""))
    if not m:
        sys.exit(f"cannot read time {x!r} in project.json")
    return (DUR if m.group(2) else START[int(m.group(1))]) + float(m.group(3) or 0)


def problems():
    bad = []
    for n in (s["n"] for s in SHOTS):
        if n not in CLIPS:
            bad.append(f"shot {n}: no clip" + (f", will use still {STILLS[n]}" if n in STILLS else " and no still"))
    for x in P.get("sfx", []):
        if not os.path.exists(f"sfx/{x['name']}.mp3"):
            bad.append(f"sfx/{x['name']}.mp3 missing")
    for f in ["voiceover.mp3", "words.json"] + ([P["music"]["file"]] if P.get("music") else []):
        if not os.path.exists(f):
            bad.append(f"{f} missing")
    return bad


# ---------- captions ----------
C = {"y": 1550, "size": 84, "max_words": 3, "max_chars": 15, "color": [226, 178, 58], "active": None, "fade": 0.1,
     "stroke": 8, "stroke_color": [20, 14, 10], **styles.current()["captions"],     # the video's style file, then project.json
     **P.get("captions", {})}                    # y = text baseline; "active" colours the spoken word if set
FONTS = [C.get("font"), "/System/Library/Fonts/Supplemental/Futura.ttc",
         "/System/Library/Fonts/Supplemental/Arial Black.ttf", "C:/Windows/Fonts/ariblk.ttf",
         "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
FONT = next((f for f in FONTS if f and os.path.exists(f)), None) or sys.exit("no font: set captions.font")
FACE = 0
if FONT.endswith(".ttc"):
    for i in range(12):
        try:
            if ImageFont.truetype(FONT, 40, index=i).getname()[1] == "Bold":
                FACE = i
                break
        except OSError:
            break
fonts, spans = {}, []


def font(sz):
    return fonts.setdefault(sz, ImageFont.truetype(FONT, sz, index=FACE))


def build_captions():
    chunks, cur = [], []
    for w in json.load(open("words.json", encoding="utf-8"))["words"]:
        cur.append(w)
        if len(cur) == C["max_words"] or w["text"][-1] in ".?!,…:" or \
                len(" ".join(x["text"] for x in cur)) > C["max_chars"]:
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    for k, c in enumerate(chunks):
        nxt = chunks[k + 1][0]["start"] if k + 1 < len(chunks) else DUR
        spans.append((c[0]["start"] - 0.03, min(nxt - 0.03, c[-1]["end"] + 0.45), c))


def caption(im, t):
    for s, e, c in spans:
        if s <= t < e:
            toks = [w["text"].replace("…", "").rstrip(":") for w in c]
            f, full = font(C["size"]), " ".join(toks)
            if f.getlength(full) > W - 150:
                f = font(int(C["size"] * (W - 150) / f.getlength(full)))
            x = (W - f.getlength(full)) / 2
            spoken = max([i for i, w in enumerate(c) if w["start"] - 0.03 <= t], default=0)
            alpha = int(255 * min(1.0, 0.35 + (t - s) / max(C["fade"], 1e-6)))
            top = int(C["y"] - C["size"] * 1.4)
            strip = im.crop((0, top, W, min(H, top + C["size"] * 2)))
            text = strip.copy()
            d = ImageDraw.Draw(text)
            for i, tok in enumerate(toks):
                col = C["active"] if C["active"] and i == spoken else C["color"]
                d.text((x, C["y"] - top), tok, font=f, fill=tuple(col), stroke_width=C["stroke"], stroke_fill=tuple(C["stroke_color"]),
                       anchor="ls")
                x += f.getlength(tok + " ")
            im.paste(Image.blend(strip, text, alpha / 255), (0, top))
            return


# ---------- audio ----------
def load(path):
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def db(x):
    return 10 ** (x / 20)


def env(x, win):
    k = int(win * SR)
    c = np.cumsum(np.concatenate([[0], (x ** 2).mean(1)]))
    i = np.arange(len(x))
    a, b = np.clip(i - k // 2, 0, len(x)), np.clip(i + k // 2, 0, len(x))
    return np.sqrt((c[b] - c[a]) / np.maximum(b - a, 1) + 1e-12)


def looped(s, n):
    """Repeat s with short crossfades until it is at least n samples long."""
    if n <= len(s):
        return s
    x = min(int(0.5 * SR), len(s) // 3)
    ramp = np.linspace(0, 1, x)[:, None]
    out = s.copy()
    while len(out) < n:
        out = np.concatenate([out[:-x], out[-x:] * (1 - ramp) + s[:x] * ramp, s[x:]])
    return out


def mix_audio():
    N = int(DUR * SR)
    tt = np.arange(N) / SR
    vo = np.zeros((N, 2), np.float32)
    v = load("voiceover.mp3")[:N]
    vo[:len(v)] = v
    vo *= db(-19) / np.sqrt((vo[env(vo, 0.25) > db(-40)] ** 2).mean())

    bed = np.zeros((N, 2), np.float32)
    M = P.get("music")
    if M:
        mu = looped(load(M["file"])[int(M.get("skip", 0) * SR):], N)[:N]
        mu = mu * np.clip((db(-24) / env(mu, 2.5)) ** 0.7, 0.1, 6)[:, None]      # even out quiet and loud parts
        duck = np.clip(env(vo, 0.5) / db(-24), 0, 1)
        g = db(M.get("gap_db", -4)) * (1 - duck) + db(M.get("under_voice_db", -10)) * duck
        a, b = M.get("fade_out", [DUR - 1, DUR])
        bed = mu * (g * np.interp(tt, [0, 0.6, a, b], [0, 1, 1, 0]))[:, None]

    fx = np.zeros((N, 2), np.float32)
    for x in P.get("sfx", []):
        src = load(f"sfx/{x['name']}.mp3")
        src = (src * db(x["level"]) / env(src, 0.25).max())[int(x.get("skip", 0) * SR):]
        for at in (when(a) for a in (x["at"] if isinstance(x["at"], list) else [x["at"]])):
            if at >= DUR:                        # belongs to a later shot (--first N)
                continue
            sec = when(x["until"]) - at if "until" in x else x.get("length", len(src) / SR)
            n = int(sec * SR)
            s = looped(src, n)[:n].copy()
            a, b = min(int(x.get("fade_in", 0.02) * SR), n), min(int(x.get("fade_out", 0.3) * SR), n)
            if a:
                s[:a] *= np.linspace(0, 1, a)[:, None]
            if b:
                s[-b:] *= np.linspace(1, 0, b)[:, None]
            i = max(int(at * SR), 0)
            m = max(min(len(s), N - i), 0)
            fx[i:i + m] += s[:m]

    total = (vo + bed + fx) * np.interp(tt, [DUR - 0.5, DUR], [1, 0])[:, None]
    total.astype(np.float32).tofile("_mix.f32")
    lv = lambda y: round(float(20 * np.log10(np.sqrt((y[2 * SR:-5 * SR] ** 2).mean()) + 1e-9)), 1)
    print("levels dB  voice", lv(vo), " music", lv(bed), " sfx", lv(fx), " (good: about -20 / -32 / -28)")


# ---------- video ----------
def clip_length(path):
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", subprocess.run([FF, "-hide_banner", "-i", path],
                                                                  capture_output=True, text=True, encoding="utf-8", errors="replace").stderr)
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))


def speed_for(i, n):
    """Whole-clip playback: the clip must reach its end frame exactly at the cut, or the next shot won't connect."""
    s = SHOTS[i]
    if s["n"] not in CLIPS:
        return None
    if "speed" in s:
        return float(s["speed"])
    nxt = SHOTS[i + 1].get("join", "cut") if i + 1 < len(SHOTS) else "cut"
    if not s.get("fit", s.get("end_frame", False) or nxt == "flow"):
        return 1.0
    return (s.get("out", clip_length(CLIPS[s["n"]])) - s.get("in", 0)) / (n / FPS)


def smear(im, k):
    """Sideways motion blur for whip pans."""
    return im if k < 2 else im.resize((max(2, W // k), H), Image.BOX).resize((W, H), Image.BICUBIC)


def shot_frames(s, n, speed):
    k = s["n"]
    if k not in CLIPS:
        im = Image.open(STILLS[k]).convert("RGB")
        r = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
        x, y = (im.width - W) // 2, (im.height - H) // 2
        im = im.crop((x, y, x + W, y + H))
        for _ in range(n):
            yield im
        return
    p = subprocess.Popen([FF, "-v", "error", "-ss", str(s.get("in", 0)), "-i", CLIPS[k], "-an", "-vf",
                          f"setpts=(PTS-STARTPTS)/{speed or 1:.5f},fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}",
                          "-frames:v", str(n), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    last, got = None, 0
    for _ in range(n):
        b = p.stdout.read(W * H * 3)
        if len(b) == W * H * 3:
            last = Image.frombytes("RGB", (W, H), b)
            got += 1
        if last is None:
            sys.exit(f"shot {k}: no frames after {s.get('in', 0)}s in {CLIPS[k]}")
        yield last
    p.stdout.close()
    p.wait()
    if got < n - 1:
        print(f"  shot {k}: clip too short, last frame frozen for {(n - got) / FPS:.1f}s")


def push_in(x, j, n, default=0.0):
    """Zoom factor and focus point of frame j: "zoom" amount, "focus" [x, y], "zoom_from" 0-1 (wait, then ease in)."""
    t = j / max(1, n)
    if "zoom_from" in x:
        t = max(0, t - x["zoom_from"]) / (1 - x["zoom_from"])
        t = t * t * (3 - 2 * t)
    return 1 + x.get("zoom", default) * t, *x.get("focus", (0.5, 0.5))


def part_frames(s, n):
    """Play only the good parts of a clip. The parts without "len" share the time that is left."""
    parts = s["parts"]
    free = n / FPS - sum(p.get("len", 0) for p in parts)
    open_len = sum(p["out"] - p["in"] for p in parts if "len" not in p)
    if open_len and free <= 0:
        sys.exit(f"shot {s['n']}: the part lengths are longer than the shot")
    t, done = 0.0, 0
    for k, p in enumerate(parts):
        src = p["out"] - p["in"]
        t += p["len"] if "len" in p else free * src / open_len
        m = (n if k == len(parts) - 1 else round(t * FPS)) - done
        done += m
        print(f"  shot {s['n']} part {k + 1}: {m / FPS:.2f}s on screen at {src / (m / FPS):.2f}x speed")
        for j, im in enumerate(shot_frames({"n": s["n"], "in": p["in"]}, m, src / (m / FPS))):
            z, fx, fy = push_in(p, j, m)
            if z > 1:
                cw, ch = W / z, H / z
                im = im.resize((W, H), Image.BICUBIC, box=((W - cw) * fx, (H - ch) * fy, (W - cw) * fx + cw, (H - ch) * fy + ch))
            if k and j < 4 and p.get("join", "whip") == "whip":
                im = smear(im, (60, 36, 18, 7)[j])
            yield im


def main():
    bad = problems()
    print("\n".join(bad) or "all files present")
    if "--check" in sys.argv:
        return
    if any("missing" in b or "no still" in b for b in bad):
        sys.exit("stopped: fix the files above first")
    build_captions()
    mix_audio()
    enc = subprocess.Popen(
        [FF, "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
         "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "_mix.f32",
         "-af", "loudnorm=I=-14:TP=-1.2:LRA=9", "-ar", "48000",
         "-vf", "scale=out_color_matrix=bt709:out_range=tv",
         "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p",
         "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
         "-c:a", "aac", "-b:a", "256k", "-t", str(DUR), "-metadata", f"title={video_title(P)}", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
    tail = None                                     # last picture of the previous shot, without its caption
    for i, s in enumerate(SHOTS):
        a, b = CUT[i], CUT[i + 1]
        speed = speed_for(i, b - a)
        if speed and "parts" not in s and not 0.8 <= speed <= 2.2:
            print(f"  shot {s['n']}: plays at {speed:.2f}x speed, check that it looks natural")
        join = s.get("join", "cut") if i else "cut"
        leaving = SHOTS[i + 1].get("join", "cut") if i + 1 < len(SHOTS) else "cut"
        x0, y0, sz = s.get("crop", (0, 0, 1.0))
        for j, im in enumerate(part_frames(s, b - a) if "parts" in s else shot_frames(s, b - a, speed)):
            z, ox, oy = push_in(s, j, b - a, 0.0 if s["n"] in CLIPS else 0.12)   # clips carry their own camera move
            if s.get("shake"):
                z += 0.03
                amp = 0.35 * max(0, 1 - j / 24)
                ox += amp * np.sin(j * 2.3)
                oy += amp * np.cos(j * 1.9)
            cw, ch = W * sz / z, H * sz / z
            x, y = x0 * W + (W * sz - cw) * ox, y0 * H + (H * sz - ch) * oy
            if "pull" in s:                                         # start on this part, end on the full frame
                px, py, ps = s["pull"]
                e = min(1, j / max(1, (b - a - 1) * 0.85))
                e = e * e * (3 - 2 * e)
                cw, ch = W * (ps + (1 - ps) * e), H * (ps + (1 - ps) * e)
                x, y = px * W * (1 - e), py * H * (1 - e)
            im = im.resize((W, H), Image.BICUBIC, box=(x, y, x + cw, y + ch))
            if join == "flow" and tail and j < 3:                   # hide the small jump between chained clips
                im = Image.blend(tail, im, (j + 1) / 4)
            if join == "whip" and j < 4:
                im = smear(im, (60, 36, 18, 7)[j])
            if leaving == "whip" and b - a - j <= 4:
                im = smear(im, (60, 36, 18, 7)[b - a - j - 1])
            if j == b - a - 1:
                tail = im.copy()
            for k, tool in (("color", ImageEnhance.Color), ("brightness", ImageEnhance.Brightness)):
                g = s.get(k, P.get("grade", {}).get(k, 1))
                if g != 1:
                    im = tool(im).enhance(g)
            caption(im, (a + j) / FPS)
            enc.stdin.write(im.tobytes())
    enc.stdin.close()
    if enc.wait():
        sys.exit("encoder failed")
    os.remove("_mix.f32")
    subprocess.run([FF, "-v", "error", "-i", OUT, "-f", "null", "-"], check=True)
    r = subprocess.run([FF, "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    loud = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]
    print(f"OK {OUT}  {DUR}s  {os.path.getsize(OUT) / 1e6:.0f} MB  loudness {loud} LUFS (target about -14)")


main()

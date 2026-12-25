"""Turn still images into moving clips: layers at different depths, a travelling camera, pose changes and effects.
Run in the video folder:   python animate.py            (every shot in animation.json whose clip is missing)
                           python animate.py 3 4         (only these shots, again)
                           python animate.py 3 4 --frames (first and last picture as images/frames/shotNN-start.png and
                                                           -end.png, for a video tool that takes a start and end image)
Reads animation.json (described in the skill's references/animation.md) and project.json for the shot lengths.
Writes clips/shotNN.mp4, 1080x1920 at 24 fps, exactly as long as the shot, so render.py plays it at normal speed."""
import json, math, os, subprocess, sys
import numpy as np
import imageio_ffmpeg
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

FF = imageio_ffmpeg.get_ffmpeg_exe()
FPS, W, H = 24, 1080, 1920
C = np.array([W / 2, H / 2])
EASE = {"linear": lambda u: u, "in": lambda u: u * u, "out": lambda u: 1 - (1 - u) ** 2,
        "inout": lambda u: u * u * (3 - 2 * u), "snap": lambda u: 1 - (1 - u) ** 4}


def track(keys, t, defaults):
    """Value of every field at time t (0-1). Each key eases in with its own "ease" (default inout)."""
    out = dict(defaults)
    if not keys:
        return out
    keys = sorted(keys, key=lambda k: k.get("t", 0))
    for f in defaults:
        pts = [(k.get("t", 0), k[f], k.get("ease", "inout")) for k in keys if f in k]
        if not pts:
            continue
        if t <= pts[0][0]:
            out[f] = pts[0][1]
        elif t >= pts[-1][0]:
            out[f] = pts[-1][1]
        else:
            for (t0, v0, _), (t1, v1, e) in zip(pts, pts[1:]):
                if t0 <= t <= t1:
                    out[f] = v0 + (v1 - v0) * EASE[e]((t - t0) / max(t1 - t0, 1e-9))
                    break
    return out


def T(x, y):
    return np.array([[1, 0, x], [0, 1, y], [0, 0, 1.0]])


def S(x, y=None):
    return np.array([[x, 0, 0], [0, x if y is None else y, 0], [0, 0, 1.0]])


def R(deg):
    c, s = math.cos(math.radians(deg)), math.sin(math.radians(deg))
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.0]])


def glow_image(color, size=512):
    y, x = np.mgrid[:size, :size]
    d = np.sqrt((x - size / 2) ** 2 + (y - size / 2) ** 2) / (size / 2)
    a = np.clip(1 - d, 0, 1) ** 2 * 255
    return Image.fromarray(np.dstack([np.full((size, size, 3), color, np.float32), a]).astype(np.uint8), "RGBA")


class Layer:
    def __init__(self, spec):
        self.s = spec
        self.cover = "height" not in spec and "glow" not in spec
        self.depth = spec.get("depth", 0.0 if self.cover else 0.5)
        self.images = {}
        if "glow" in spec:
            self.poses = [(0.0, "__glow")]
            self.images["__glow"] = glow_image(spec["glow"]).convert("RGBa")
            spec.setdefault("height", 2 * spec.get("radius", 0.3) * W / H)
            spec.setdefault("pivot", "center")
            spec.setdefault("blend", "screen")
        else:
            self.poses = [(0.0, spec["img"])] + sorted((p["t"], p["img"]) for p in spec.get("poses", []))
            for _, f in self.poses:
                if f not in self.images:
                    im = Image.open(f).convert("RGBA")
                    if spec.get("flip"):
                        im = im.transpose(Image.FLIP_LEFT_RIGHT)
                    if spec.get("blur"):
                        im = im.filter(ImageFilter.GaussianBlur(spec["blur"]))
                    self.images[f] = im.convert("RGBa")              # premultiplied: no dark halo when resized
        self.extra = 1.0                                              # set by the cover pass

    def pose(self, t):
        i = max(k for k, (pt, _) in enumerate(self.poses) if pt <= t + 1e-9)
        return self.images[self.poses[i][1]], self.poses[i][0], i

    def matrix(self, t, sec, cam, n):
        s = self.s
        im, since, idx = self.pose(t)
        w, h = im.size
        mv = track(s.get("move"), t, {"x": 0, "y": 0, "rot": 0, "s": 1, "opacity": 1})
        if self.cover:
            base = max(W / w, H / h) * s.get("scale", 1.2)
            at = s.get("at", (0.5, 0.5))
            pivot = (w / 2, h / 2)
        else:
            base = s["height"] * H / h
            at = s.get("at", (0.5, 0.9))
            pivot = (w / 2, h / 2) if s.get("pivot", "bottom") == "center" else (w / 2, h)
        sx = sy = base * mv["s"]
        if idx and s.get("pop", True):                               # a pose change lands with a small stretch
            k = (t - since) * (n - 1)
            if k < 4:
                sy *= 1 + 0.07 * (1 - k / 4)
                sx *= 1 - 0.03 * (1 - k / 4)
        if s.get("breathe"):
            sy *= 1 + s["breathe"] * math.sin(sec * 2 * math.pi * s.get("breathe_hz", 0.3))
        if s.get("pulse"):
            sx = sy = sx * (1 + s["pulse"] * math.sin(sec * 2 * math.pi * s.get("pulse_hz", 1.7)) *
                            (0.6 + 0.4 * math.sin(sec * 7.3)))
        rot = mv["rot"] + s.get("sway", 0) * math.sin(sec * 2 * math.pi * s.get("sway_hz", 0.45))
        bob = s.get("bob", 0) * H * math.sin(sec * 2 * math.pi * s.get("bob_hz", 1.3))
        q = 0.7 + 0.6 * self.depth                                   # near layers slide more than far ones
        zl = cam["zoom"] ** (0.85 + 0.3 * self.depth) * self.extra
        off = ((0.5 - cam["x"]) * W * q, (0.5 - cam["y"]) * H * q)
        place = (at[0] * W + mv["x"] * W, at[1] * H + mv["y"] * H + bob)
        m = T(*C) @ S(zl) @ R(cam["rot"]) @ T(*-C) @ T(*off) @ T(*place) @ R(rot) @ S(sx, sy) @ T(-pivot[0], -pivot[1])
        return m, im, mv["opacity"]


def particles(kind, j, n, rng_seed, amount=1.0):
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    rng = np.random.default_rng(rng_seed)
    sec = j / FPS
    if kind == "rain":
        m = int(170 * amount)
        x0, y0, sp, ln = rng.uniform(-200, W + 200, m), rng.uniform(0, H + 300, m), rng.uniform(1900, 2900, m), rng.uniform(50, 120, m)
        for i in range(m):
            y = (y0[i] + sec * sp[i]) % (H + 300) - 150
            x = x0[i] + (y / H) * -160
            d.line([(x, y), (x - ln[i] * 0.09, y + ln[i])], fill=(200, 215, 255, 110), width=3)
    else:
        m = int({"snow": 110, "dust": 60, "embers": 55}[kind] * amount)
        x0, y0, sp, ph, sz = rng.uniform(0, W, m), rng.uniform(0, H, m), rng.uniform(0.5, 1.5, m), rng.uniform(0, 6.3, m), rng.uniform(0.5, 1.5, m)
        for i in range(m):
            if kind == "snow":
                y, x, r, col = (y0[i] + sec * 230 * sp[i]) % H, x0[i] + 40 * math.sin(sec * 1.1 + ph[i]), 5 * sz[i], (255, 255, 255, 200)
            elif kind == "dust":
                y, x, r = (y0[i] - sec * 26 * sp[i]) % H, x0[i] + 30 * math.sin(sec * 0.5 + ph[i]), 4 * sz[i]
                col = (255, 236, 200, int(70 + 50 * math.sin(sec * 1.3 + ph[i])))
            else:
                y, x, r = (y0[i] - sec * 310 * sp[i]) % H, x0[i] + 55 * math.sin(sec * 1.9 + ph[i]), 4.5 * sz[i]
                col = (255, int(150 + 70 * math.sin(sec * 9 + ph[i])), 60, 230)
            d.ellipse([x - r, y - r, x + r, y + r], fill=col)
    return ov


def render_shot(spec, n, out, frames=False):
    layers = [Layer(x) for x in spec["layers"]]
    fx = [x if isinstance(x, dict) else {"type": x} for x in spec.get("fx", [])]
    cams = [track(spec.get("camera"), j / max(1, n - 1), {"x": 0.5, "y": 0.5, "zoom": 1.0, "rot": 0}) for j in range(n)]
    for L in (x for x in layers if x.cover):                         # full-frame layers must always fill the frame
        need = 1.0
        for j in range(n):
            m, im, _ = L.matrix(j / max(1, n - 1), j / FPS, cams[j], n)
            p = (m @ np.array([[0, 0, 1], [im.width, im.height, 1]]).T).T
            (x0, y0), (x1, y1) = p[0, :2], p[1, :2]
            need = max(need, C[0] / max(C[0] - x0, 1), C[0] / max(x1 - C[0], 1), C[1] / max(C[1] - y0, 1), C[1] / max(y1 - C[1], 1))
        if need > 1.001:
            L.extra = need * 1.005
            if need > 1.12:
                print(f"  shot {spec['n']}: {L.s['img']} enlarged {need:.2f}x to fill the frame; "
                      "raise its \"scale\" or shorten the camera move if it looks soft")
    vig = None
    if any(f["type"] == "vignette" for f in fx):
        y, x = np.mgrid[:H, :W]
        d = np.sqrt(((x - W / 2) / (W / 2)) ** 2 + ((y - H / 2) / (H / 2)) ** 2) / 1.42
        vig = Image.fromarray((255 * (1 - 0.55 * np.clip(d - 0.45, 0, 1) ** 1.5)).astype(np.uint8), "L").convert("RGB")
    enc = None if frames else subprocess.Popen([FF, "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                            "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "14", "-pix_fmt", "yuv420p",
                            "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    for j in ((0, n - 1) if frames else range(n)):
        t, sec = j / max(1, n - 1), j / FPS
        frame = Image.new("RGBA", (W, H), tuple(spec.get("background", (20, 18, 40))) + (255,))
        for L in layers:
            a, b = L.s.get("from", 0), L.s.get("to", 1)
            if not a <= t <= b:
                continue
            m, im, op = L.matrix(t, sec, cams[j], n)
            inv = np.linalg.inv(m)
            lay = im.transform((W, H), Image.AFFINE, tuple(inv[:2].flatten()), resample=Image.BICUBIC)
            if op < 1:
                lay = Image.eval(lay, lambda v: int(v * op))            # premultiplied, so all four bands scale
            if L.s.get("blend") == "screen":
                frame = ImageChops.screen(frame.convert("RGB"), Image.merge("RGB", lay.split()[:3])).convert("RGBA")
            else:
                frame = Image.alpha_composite(frame, lay.convert("RGBA"))
        for k, f in enumerate(fx):
            if f["type"] in ("rain", "snow", "dust", "embers"):
                frame = Image.alpha_composite(frame, particles(f["type"], j, n, spec["n"] * 100 + k, f.get("amount", 1.0)))
        frame = frame.convert("RGB")
        for f in fx:
            if f["type"] == "flicker":
                g = 1 + f.get("amount", 0.07) * (math.sin(sec * 11) * 0.5 + math.sin(sec * 23.7) * 0.3 + math.sin(sec * 5.1) * 0.2)
                frame = ImageEnhance.Brightness(frame).enhance(g)
            elif f["type"] == "flash":
                k = j - round(f.get("t", 0.5) * (n - 1))
                if 0 <= k < 7:
                    frame = Image.blend(frame, Image.new("RGB", (W, H), tuple(f.get("color", (255, 255, 255)))), (0.95, 0.7, 0.45, 0.28, 0.16, 0.08, 0.03)[k])
            elif f["type"] == "shake":
                k = j - round(f.get("t", 0.5) * (n - 1))
                if 0 <= k < 14:
                    amp = f.get("amount", 22) * (1 - k / 14)
                    dx, dy = amp * math.sin(k * 2.3), amp * math.cos(k * 1.9)
                    frame = frame.transform((W, H), Image.AFFINE, (1 / 1.04, 0, W * 0.02 + dx, 0, 1 / 1.04, H * 0.02 + dy), resample=Image.BICUBIC)
        if vig:
            frame = ImageChops.multiply(frame, vig)
        if frames:
            frame.save(f"images/frames/shot{spec['n']:02d}-{'end' if j else 'start'}.png")
        else:
            enc.stdin.write(frame.tobytes())
    if frames:
        return
    enc.stdin.close()
    if enc.wait():
        sys.exit(f"shot {spec['n']}: encoder failed")


def main():
    A = json.load(open("animation.json", encoding="utf-8"))
    P = json.load(open("project.json", encoding="utf-8")) if os.path.exists("project.json") else None
    frames = {}
    if P:
        cut = [round(s["start"] * FPS) for s in P["shots"]] + [round(P["duration"] * FPS)]
        frames = {s["n"]: cut[i + 1] - cut[i] for i, s in enumerate(P["shots"])}
    want = [int(x) for x in sys.argv[1:] if x.isdigit()]
    force = "--force" in sys.argv or bool(want)
    still = "--frames" in sys.argv
    os.makedirs("images/frames" if still else "clips", exist_ok=True)
    made = 0
    for spec in A["shots"]:
        k = spec["n"]
        out = f"clips/shot{k:02d}.mp4"
        if (want and k not in want) or (os.path.exists(out) and not force and not still):
            continue
        n = frames.get(k) or round(spec.get("seconds", 0) * FPS)
        if not n:
            sys.exit(f"shot {k}: not in project.json and no \"seconds\" in animation.json")
        missing = [f for L in spec["layers"] if "img" in L for f in [L["img"]] + [p["img"] for p in L.get("poses", [])]
                   if not os.path.exists(f)]
        if missing:
            print(f"shot {k}: skipped, images missing: {', '.join(missing)}")
            continue
        render_shot(spec, n, out, still)
        made += 1
        print(f"OK {f'images/frames/shot{k:02d}-start.png, -end.png' if still else out}  {n / FPS:.2f}s  {len(spec['layers'])} layers")
    print(f"{made} {'shots exported' if still else 'clips made'}")


if __name__ == "__main__":
    main()

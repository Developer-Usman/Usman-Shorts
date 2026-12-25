"""Compare a finished video (or a folder of clips) with the target look.
  python measure.py FINAL.mp4          python measure.py clips
Targets come from measuring three popular Shorts of the reference channel and one earlier video of ours with
one method in a browser. This script's numbers are close to that method, not identical: read them as a guide."""
import glob, json, os, re, subprocess, sys
import numpy as np
import imageio_ffmpeg
import styles

FF = imageio_ffmpeg.get_ffmpeg_exe()


def look(path):
    info = subprocess.run([FF, "-hide_banner", "-i", path], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    fps = float(re.search(r"([\d.]+) fps", info).group(1))
    raw = subprocess.run([FF, "-v", "error", "-i", path, "-vf", "scale=36:64:flags=area", "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, 64, 36, 3)
    d = np.abs(np.diff(F.astype(np.int16), axis=0)).mean((1, 2, 3))
    q = (F[..., 0] >> 5).astype(int) * 64 + (F[..., 1] >> 5) * 8 + (F[..., 2] >> 5)
    h = np.array([np.bincount(x.ravel(), minlength=512) for x in q]) / 2304
    hd = np.abs(np.diff(h, axis=0)).sum(1) / 2
    cuts = [i for i in range(len(d)) if hd[i] > .3 and d[i] > 10 and hd[i] == hd[max(0, i - 5):i + 6].max()
            and hd[i] > 3 * np.median(hd[max(0, i - 5):i + 6])]
    px = F.astype(float) / 255
    mx, mn = px.max(-1), px.min(-1)
    return {"motion": float(np.median(d) * fps), "slow": float((d * fps < 30).mean() * 100),
            "cuts": len(cuts) / (len(F) / fps) * 60, "sat": float(((mx - mn) / (mx + 1e-6)).mean()),
            "bright": float(mx.mean()), "fps": fps, "sec": len(F) / fps,
            "diff": d * fps}


S = styles.current()["targets"]
T = {"motion": S["movement"], "slow": S["nearly_still"], "cuts": S["cuts"], "sat": S["colour"], "bright": S["brightness"], "fps": (23.9, 24.1)}
WPM = S["words_per_minute"]
NAME = {"motion": "movement", "slow": "% nearly still", "cuts": "hard cuts/min", "sat": "colour strength",
        "bright": "brightness", "fps": "frame rate"}
if __name__ != "__main__":
    pass
elif os.path.isdir(src := sys.argv[1]):
    print(f"{'clip':18s} movement  %still  colour  bright      (want {T['motion'][0]:g}+, under {T['slow'][1]:g}, "
          f"{T['sat'][0]:g}-{T['sat'][1]:g}, {T['bright'][0]:g}-{T['bright'][1]:g})")
    for p in sorted(glob.glob(f"{src}/*.mp4"), key=lambda p: int((re.findall(r"\d+", os.path.basename(p)) or [0])[0])):
        m = look(p)
        weak = [NAME[k] for k in ("motion", "slow", "sat", "bright") if not T[k][0] <= m[k] <= T[k][1]]
        print(f"{os.path.basename(p):18s} {m['motion']:7.0f} {m['slow']:7.0f} {m['sat']:7.2f} {m['bright']:7.2f}   "
              + (", ".join(weak) or "ok"))
else:
    m = look(src)
    for k, (a, b) in T.items():
        want = f"{a:g}+" if b == 999 else (f"under {b:g}" if a == 0 else f"{a:g}-{b:g}")
        print(f"{'OK  ' if a <= m[k] <= b else 'OFF '} {NAME[k]:16s} {m[k]:7.2f}   target {want}")
    if os.path.exists("words.json"):
        w = json.load(open("words.json", encoding="utf-8"))["words"]
        wpm = len(w) / w[-1]["end"] * 60
        print(f"{'OK  ' if WPM[0] <= wpm <= WPM[1] else 'OFF '} {'words per minute':16s} {wpm:7.0f}   target {WPM[0]}-{WPM[1]}")
    print("Dark or quiet scenes may miss a target on purpose; the video as a whole should not.")

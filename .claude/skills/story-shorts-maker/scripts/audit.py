"""Measure a rendered video against the targets of its style and list what to fix. Run in the video folder, after EVERY render:
  python audit.py                 the finished video (named after its title)
  python audit.py TEST.mp4        a test of the first shots
Prints the numbers with PASS or FIX, then every shot on its own, and saves frame sheets to look at in _audit/.
The numbers are half of the audit: the other half is looking at the sheets with references/audit.md."""
import json, os, re, subprocess, sys
import numpy as np
import imageio_ffmpeg
from measure import look
from names import video_file
import styles

FF = imageio_ffmpeg.get_ffmpeg_exe()
STYLE = styles.current()
T = STYLE["targets"]
P = json.load(open("project.json", encoding="utf-8"))
src = sys.argv[1] if len(sys.argv) > 1 else video_file(P)
if not os.path.exists(src):
    sys.exit(f"{src} not found: render first")
words = json.load(open("words.json", encoding="utf-8"))["words"]
m = look(src)
sec, fps = m["sec"], m["fps"]
test = sec < P["duration"] - 1                          # only the first shots
shots = [s for s in P["shots"] if s["start"] < sec - 0.1]
ends = [s["start"] for s in shots[1:]] + [sec]

info = subprocess.run([FF, "-hide_banner", "-i", src, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"],
                      capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
size = re.search(r"Video:.*?(\d{3,4}x\d{3,4})", info).group(1)
loud = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", info)[-1])
peak = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", info)[-1])


def bass_hits():
    """Sudden rises in the low end (under 80 Hz, below most of the narrator)."""
    raw = subprocess.run([FF, "-v", "error", "-i", src, "-vn", "-af", "lowpass=f=80,lowpass=f=80", "-ac", "1", "-ar", "2000",
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    hop = 100                                           # 50 ms
    e = 20 * np.log10(np.sqrt((a[:len(a) // hop * hop].reshape(-1, hop) ** 2).mean(1)) + 1e-6)
    top, hits, last = np.percentile(e, 99), 0, -99
    for i in range(4, len(e)):
        if e[i] > top - 8 and e[i] - e[i - 4:i].min() > 9 and i - last > 10:
            hits, last = hits + 1, i
    return hits / (len(a) / 2000) * 60


spoken = [w for w in words if w["start"] < sec]
wpm = len(spoken) / min(spoken[-1]["end"], sec) * 60
rows = [                                                # name, value, low, high, must it match?, what to do
    ("movement", m["motion"], *T["movement"], "pull/parts/zoom on the weak shots below, or a new clip"),
    ("% nearly still", m["slow"], *T["nearly_still"], "same as movement"),
    ("hard cuts/min", m["cuts"], *T["cuts"], "turn cuts into whip or flow"),
    ("colour strength", m["sat"], *T["colour"], 'project.json "grade": {"color": 1.1 to 1.3}'),
    ("brightness", m["bright"], *T["brightness"], 'project.json "grade": {"brightness": 1.05 to 1.2}'),
    ("frame rate", fps, 23.9, 24.1, "render at 24"),
    ("words per minute", wpm, *T["words_per_minute"], "new voice take at another speed"),
    ("loudness LUFS", loud, -16, -13, "check the mix levels in render.py"),
    ("true peak dB", peak, -60, -0.1, "lower the loudest effect"),
    ("bass hits/min", bass_hits(), *T["bass_hits"], "add boom/heart/impact on camera arrivals"),
    ("first word at", words[0]["start"], 0, 0.6, "trim the silence before the first word"),
]
if not test:
    rows += [("length s", sec, *T["length"], "cut or extend the script"),
             ("shots", len(shots), *T["shots"], "merge or split shots")]
print(f"AUDIT {src}  {size}  {sec:.1f}s  style {STYLE['id']}" + ("  (test: first shots only)" if test else ""))
bad = 0
if size != "1080x1920":
    print("FIX   size must be 1080x1920")
    bad += 1
for name, v, lo, hi, todo in rows:
    ok = lo <= round(v, 2) <= hi
    bad += not ok
    want = f"{lo:g}+" if hi == 999 else (f"under {hi:g}" if lo in (0, -60) else f"{lo:g} to {hi:g}")
    print(f"{'PASS ' if ok else 'FIX  '} {name:17s} {v:7.2f}   want {want}" + ("" if ok else f"   -> {todo}"))

print("\nshot  length  movement  %still  longest still")
for s, e in zip(shots, ends):
    d = m["diff"][round(s["start"] * fps) + 4:max(round(e * fps) - 2, round(s["start"] * fps) + 6)]
    run = best = 0
    for x in d:
        run = run + 1 if x < 30 else 0
        best = max(best, run)
    med, still = float(np.median(d)), float((d < 30).mean() * 100)
    flag = "WEAK  " if med < T["movement"][0] * 0.57 or best / fps > T["longest_still"] else ""
    print(f"{s['n']:4d} {e - s['start']:6.1f}s {med:9.0f} {still:7.0f} {best / fps:9.1f}s     {flag}")

os.makedirs("_audit", exist_ok=True)
for f in os.listdir("_audit"):
    os.remove(f"_audit/{f}")
t, k = 0.0, 1
while t < sec:                                          # 2 frames a second, 48 to a sheet
    subprocess.run([FF, "-nostdin", "-y", "-v", "error", "-ss", f"{t}", "-t", "24", "-i", src, "-vf",
                    "fps=2,scale=190:-1,tile=12x4", "-frames:v", "1", f"_audit/sheet{k}.png"], check=True)
    t, k = t + 24, k + 1
print(f"\n{bad} number(s) to fix. Now look at _audit/sheet1..{k - 1}.png (left to right, half a second per frame) with references/audit.md")

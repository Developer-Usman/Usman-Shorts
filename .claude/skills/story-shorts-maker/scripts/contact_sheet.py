"""Look at many frames at once.
  python contact_sheet.py clips OUT.png          first / middle / last frame of every clip in clips/, numbered
  python contact_sheet.py FINAL.mp4 OUT.png      one frame every 2 s (--every 1 for denser)
Big sets are split into OUT.png, OUT-2.png ..."""
import glob, io, os, re, subprocess, sys
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

FF = imageio_ffmpeg.get_ffmpeg_exe()
args = [a for a in sys.argv[1:] if not a.startswith("--")]
src, out = args[0], args[1]
every = float(sys.argv[sys.argv.index("--every") + 1]) if "--every" in sys.argv else 2.0
TW, TH = 150, 267
font = ImageFont.load_default(26)


def length(p):
    s = subprocess.run([FF, "-hide_banner", "-i", p], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    h, m, sec = re.search(r"Duration: (\d+):(\d+):([\d.]+)", s).groups()
    return int(h) * 3600 + int(m) * 60 + float(sec)


def frame(p, t):
    b = subprocess.run([FF, "-v", "error", "-ss", f"{t:.2f}", "-i", p, "-frames:v", "1", "-vf",
                        f"scale={TW}:{TH}:force_original_aspect_ratio=decrease,pad={TW}:{TH}:-1:-1",
                        "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True).stdout
    return Image.open(io.BytesIO(b)) if b else Image.new("RGB", (TW, TH), "red")


cells = []                                              # (label, [frames])
if os.path.isdir(src):
    num = lambda p: int((re.findall(r"\d+", os.path.basename(p)) or [0])[0])
    for p in sorted(glob.glob(f"{src}/*.mp4"), key=num):
        L = length(p)
        print(f"{os.path.basename(p):24s} {L:.1f}s")
        cells.append((str(num(p)), [frame(p, t) for t in (0.1, L / 2, max(L - 0.3, 0))]))
    cols, rows = 4, 4
else:
    L, t = length(src), every / 2
    while t < L:
        cells.append((f"{t:.0f}s", [frame(src, t)]))
        t += every
    cols, rows = 10, 4
if not cells:
    sys.exit("nothing to show")
cw = TW * len(cells[0][1]) + 8
for page in range(0, len(cells), cols * rows):
    part = cells[page:page + cols * rows]
    sheet = Image.new("RGB", (cw * cols, (TH + 8) * (-(-len(part) // cols))), "black")
    d = ImageDraw.Draw(sheet)
    for i, (label, ims) in enumerate(part):
        x, y = i % cols * cw, i // cols * (TH + 8)
        for j, im in enumerate(ims):
            sheet.paste(im, (x + j * TW, y))
        d.text((x + 6, y + 4), label, font=font, fill="yellow", stroke_width=3, stroke_fill="black")
    k = page // (cols * rows)
    name = out if k == 0 else re.sub(r"(\.\w+)$", rf"-{k + 1}\1", out)
    sheet.save(name)
    print("saved", name)

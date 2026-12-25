"""Make extra pictures without Codex, from the ones that exist or from plain shapes. Used only when
the user asks for it, never as a silent replacement. Results are simpler than Codex art: use them for background figures,
props and far views, and keep Codex images for faces.

  python derive_image.py silhouette SRC OUT [--color 38,30,90] [--rim 255,170,90] [--flip]
        a cut-out figure filled with one flat colour and a thin rim of light: crowds, strangers, far figures
  python derive_image.py paper SRC OUT [--fill 245,240,225]
        the same shape as a flat cardboard cut-out with a black outline (election cut-out, poster figure)
  python derive_image.py prop KIND OUT
        KIND: banknote, shutter, placard, board, board_old, pen, scroll, cap, woman, bars
  python derive_image.py backdrop KIND OUT
        KIND: field_sunrise, field_day, hall, election, corridor, station, counter, hut_dusk, wall_day
All output is PNG; figures and props have a transparent background, backdrops are 1080x1920."""
import math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

INDIGO, VIOLET, APRICOT, INK = (38, 30, 90), (96, 60, 160), (255, 170, 90), (22, 16, 30)
W, H = 1080, 1920


def opt(name, default):
    if name in sys.argv:
        return tuple(int(v) for v in sys.argv[sys.argv.index(name) + 1].split(","))
    return default


def alpha_of(path):
    im = Image.open(path).convert("RGBA")
    if "--flip" in sys.argv:
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im.getchannel("A")


def silhouette(src, out):
    a = alpha_of(src)
    col, rim = opt("--color", INDIGO), opt("--rim", APRICOT)
    base = Image.new("RGBA", a.size, col + (0,))
    base.putalpha(a)
    k = max(4, a.width // 70)                                   # light from the upper left edge only
    edge = ImageChops.subtract(a, ImageChops.offset(a, k, k // 2))
    light = Image.new("RGBA", a.size, rim + (0,))
    light.putalpha(edge.point(lambda v: 255 if v > 90 else 0).filter(ImageFilter.GaussianBlur(0.8)))
    Image.alpha_composite(base, light).save(out)


def paper(src, out):
    a = alpha_of(src)
    fill = opt("--fill", (245, 240, 225))
    k = max(5, a.width // 60) | 1
    grown = a.filter(ImageFilter.MaxFilter(k))
    im = Image.new("RGBA", a.size, INK + (0,))
    im.putalpha(grown)
    inner = Image.new("RGBA", a.size, fill + (0,))
    inner.putalpha(a)
    Image.alpha_composite(im, inner).save(out)


def wobble(pts, r, rng):
    return [(x + rng.uniform(-r, r), y + rng.uniform(-r, r)) for x, y in pts]


def box(d, xy, fill, rng, width=9, r=4):
    x0, y0, x1, y1 = xy
    d.polygon(wobble([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], r, rng), fill=fill, outline=INK)
    d.line(wobble([(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)], r, rng), fill=INK, width=width, joint="curve")


def scribble(d, x0, x1, y, rng, width=9, col=INK):
    pts, x = [], x0
    while x < x1:
        pts.append((x, y + rng.uniform(-14, 14)))
        x += rng.uniform(14, 30)
    d.line(pts, fill=col, width=width, joint="curve")


def prop(kind, out):
    rng = random.Random(hash(kind) % 1000)
    im = Image.new("RGBA", (900, 900), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if kind == "banknote":
        box(d, (120, 300, 780, 600), (150, 200, 140), rng)
        box(d, (160, 340, 740, 560), (185, 225, 170), rng, width=5)
        d.ellipse((370, 370, 530, 530), fill=(150, 200, 140), outline=INK, width=6)
    elif kind == "shutter":
        box(d, (60, 120, 840, 780), (150, 155, 170), rng, width=12)
        for y in range(170, 760, 46):
            d.line([(70, y), (830, y + rng.uniform(-4, 4))], fill=(95, 98, 120), width=8)
        box(d, (380, 700, 520, 750), (90, 92, 110), rng, width=6)
    elif kind == "placard":
        d.line([(450, 420), (455, 880)], fill=INK, width=34)
        d.line([(450, 420), (455, 880)], fill=(170, 110, 60), width=20)
        box(d, (150, 60, 750, 460), (250, 246, 235), rng, width=12)
    elif kind in ("board", "board_old"):
        wood = (200, 150, 90) if kind == "board" else (150, 120, 95)
        face = (250, 246, 235) if kind == "board" else (205, 196, 180)
        d.line([(250, 150), (450, 40), (650, 150)], fill=INK, width=8)
        box(d, (90, 150, 810, 560), wood, rng, width=12)
        box(d, (130, 190, 770, 520), face, rng, width=6)
        scribble(d, 180, 720, 290, rng, 16)
        scribble(d, 180, 560 if kind == "board" else 720, 420, rng, 16)
        if kind == "board_old":
            for i in range(9):
                x = 150 + i * 75
                d.ellipse((x, 110, x + 80, 190), fill=(255, 150, 40), outline=INK, width=5)
    elif kind == "pen":
        d.polygon([(700, 120), (780, 200), (300, 690), (215, 610)], fill=(30, 28, 50), outline=INK)
        d.polygon([(300, 690), (215, 610), (120, 790)], fill=(215, 180, 90), outline=INK)
        d.line([(700, 120), (780, 200), (300, 690), (120, 790), (215, 610), (700, 120)], fill=INK, width=9)
        d.ellipse((95, 780, 135, 820), fill=(40, 70, 200))
    elif kind == "scroll":
        box(d, (150, 360, 750, 540), (250, 240, 215), rng, width=10)
        d.ellipse((110, 350, 200, 550), fill=(235, 222, 190), outline=INK, width=9)
        d.ellipse((700, 350, 790, 550), fill=(235, 222, 190), outline=INK, width=9)
        d.line([(450, 350), (450, 550)], fill=(200, 40, 40), width=26)
    elif kind == "cap":
        d.pieslice((200, 250, 700, 750), 180, 360, fill=(165, 140, 85), outline=INK, width=10)
        d.polygon([(180, 500), (720, 500), (800, 560), (180, 560)], fill=(120, 100, 60), outline=INK)
        d.line([(180, 500), (720, 500), (800, 560), (180, 560), (180, 500)], fill=INK, width=9)
    elif kind == "woman":                                          # a village woman in a sari, flat shapes
        sari, dark = (215, 40, 130), (150, 20, 95)
        d.polygon([(450, 250), (300, 420), (230, 880), (670, 880), (600, 420)], fill=sari, outline=INK)
        d.polygon([(450, 250), (600, 420), (640, 700), (520, 880), (670, 880), (600, 420)], fill=dark)
        d.ellipse((350, 110, 550, 330), fill=(215, 140, 90), outline=INK, width=8)
        d.pieslice((320, 70, 580, 360), 170, 370, fill=sari, outline=INK, width=8)
        d.ellipse((436, 190, 462, 216), fill=(200, 30, 40))
        d.line([(395, 235), (425, 228)], fill=INK, width=8)
        d.line([(480, 228), (510, 235)], fill=INK, width=8)
        d.line([(420, 290), (480, 284)], fill=INK, width=8)
        d.polygon([(300, 470), (600, 470), (560, 600), (330, 610)], fill=(215, 140, 90), outline=INK)
        for x in (330, 360, 540, 570):
            d.line([(x, 520), (x + 6, 600)], fill=(255, 200, 60), width=9)
        d.line([(450, 250), (300, 420), (230, 880), (670, 880), (600, 420), (450, 250)], fill=INK, width=9)
    elif kind == "bars":
        for x in range(120, 800, 110):
            d.line([(x, 40), (x, 860)], fill=INK, width=44)
            d.line([(x, 40), (x, 860)], fill=(70, 70, 95), width=28)
    else:
        sys.exit(f"unknown prop {kind}")
    im.crop(im.getbbox()).save(out)


def sky(top, bottom):
    t = np.linspace(0, 1, H)[:, None, None]
    a = np.array(top, np.float32) * (1 - t) + np.array(bottom, np.float32) * t
    return Image.fromarray(np.repeat(a, W, axis=1).astype(np.uint8), "RGB")


def backdrop(kind, out):
    rng = random.Random(hash(kind) % 1000)
    if kind in ("field_sunrise", "field_day"):
        im = sky((255, 150, 70), (255, 205, 130)) if kind == "field_sunrise" else sky((255, 190, 120), (255, 225, 170))
        d = ImageDraw.Draw(im)
        d.ellipse((190, 380, 890, 1080), fill=(255, 225, 150))
        d.polygon(wobble([(0, 1010), (300, 960), (700, 985), (1080, 940), (1080, 1100), (0, 1100)], 8, rng), fill=VIOLET)
        d.polygon([(0, 1060), (1080, 1040), (1080, 1500), (0, 1500)], fill=(95, 170, 75))
        d.polygon([(0, 1470), (1080, 1440), (1080, 1920), (0, 1920)], fill=(120, 70, 50))
        for i in range(9):                                        # furrows and a low mud wall
            y = 1500 + i * 48
            d.line([(0, y), (1080, y - 30)], fill=INDIGO, width=7)
        d.line([(0, 1065), (1080, 1045)], fill=INK, width=10)
        d.rectangle((0, 1040, 1080, 1085), fill=(190, 120, 70), outline=INK, width=6)
        d.line([(820, 1040), (820, 800)], fill=INK, width=22)
        d.ellipse((690, 640, 950, 880), fill=INDIGO, outline=INK, width=8)
    elif kind == "hall":
        im = sky((30, 24, 70), (60, 40, 110))
        d = ImageDraw.Draw(im)
        d.polygon([(400, 1920), (680, 1920), (585, 620), (495, 620)], fill=(150, 40, 50), outline=INK)
        for i in range(7):
            y = 720 + i * 170
            w = 90 + i * 70
            for side in (-1, 1):
                x0 = 540 + side * (70 + i * 14)
                d.rounded_rectangle((min(x0, x0 + side * w * 3), y, max(x0, x0 + side * w * 3), y + 60 + i * 8), 16,
                                    fill=(110, 60, 40), outline=INK, width=7)
        d.rectangle((440, 420, 640, 640), fill=(120, 70, 45), outline=INK, width=8)
        for x in (220, 540, 860):
            d.line([(x, 0), (x, 230)], fill=INK, width=6)
            d.ellipse((x - 70, 200, x + 70, 340), fill=(255, 200, 120), outline=INK, width=7)
    elif kind == "election":
        im = sky((255, 150, 80), (255, 205, 140))
        d = ImageDraw.Draw(im)
        d.polygon([(0, 1500), (1080, 1460), (1080, 1920), (0, 1920)], fill=(200, 140, 90))
        d.line([(0, 1500), (1080, 1460)], fill=INK, width=8)
        cols = [(255, 140, 40), (250, 246, 235), (60, 150, 80)]
        for row, (ya, yb) in enumerate(((260, 420), (560, 470), (820, 980))):
            d.line([(0, ya), (1080, yb)], fill=INK, width=5)
            for i in range(14):
                x = i * 80 + 20
                y = ya + (yb - ya) * x / 1080
                d.polygon([(x, y), (x + 56, y + 4), (x + 28, y + 74)], fill=cols[(i + row) % 3], outline=INK)
        for x in (90, 990):
            d.line([(x, 1500), (x, 900)], fill=INK, width=18)
            d.polygon([(x - 60, 880), (x + 60, 860), (x + 60, 960), (x - 60, 940)], fill=(120, 120, 140), outline=INK)
    elif kind in ("corridor", "station", "counter", "wall_day"):
        im = sky((52, 40, 120), (34, 26, 82)) if kind != "wall_day" else sky((70, 110, 150), (48, 70, 120))
        d = ImageDraw.Draw(im)
        d.polygon([(0, 1500), (1080, 1500), (1080, 1920), (0, 1920)], fill=(120, 80, 60))
        d.line([(0, 1500), (1080, 1500)], fill=INK, width=9)
        d.polygon([(620, 250), (980, 250), (1080, 1500), (420, 1500)], fill=(255, 170, 90))   # light from a window
        d.rectangle((640, 120, 960, 420), fill=(255, 205, 140), outline=INK, width=10)
        for x in range(700, 960, 70):
            d.line([(x, 120), (x, 420)], fill=INK, width=9)
        if kind == "corridor":
            for i in range(9):                                    # piles of files growing to the right
                x = 20 + i * 118
                hgt = 150 + i * 150
                for j in range(hgt // 46):
                    y = 1500 - (j + 1) * 46
                    d.rectangle((x, y, x + 104 + rng.randint(-8, 8), y + 40), fill=(225, 190, 130), outline=INK, width=5)
                    d.line([(x + 50, y), (x + 50, y + 40)], fill=(200, 40, 40), width=6)
            d.rectangle((120, 1380, 900, 1420), fill=(140, 90, 55), outline=INK, width=8)
        if kind == "station":
            d.rectangle((90, 520, 420, 1500), fill=(40, 34, 80), outline=INK, width=10)
            for x in range(140, 420, 62):
                d.line([(x, 520), (x, 1500)], fill=INK, width=16)
            d.rectangle((520, 1250, 1000, 1330), fill=(140, 90, 55), outline=INK, width=9)
        if kind == "counter":
            d.rectangle((0, 1180, 1080, 1260), fill=(140, 90, 55), outline=INK, width=9)
            d.rectangle((250, 480, 830, 1180), fill=(28, 22, 64), outline=INK, width=12)
    elif kind == "hut_dusk":
        im = sky((30, 24, 80), (96, 60, 160))
        d = ImageDraw.Draw(im)
        for _ in range(40):
            x, y = rng.randint(0, W), rng.randint(0, 700)
            d.ellipse((x, y, x + 6, y + 6), fill=(255, 240, 200))
        d.polygon([(0, 1500), (1080, 1480), (1080, 1920), (0, 1920)], fill=(60, 44, 110))
        d.polygon([(430, 1920), (650, 1920), (585, 1380), (500, 1380)], fill=(120, 90, 150))
        d.rectangle((180, 820, 900, 1400), fill=(150, 100, 90), outline=INK, width=10)
        d.polygon(wobble([(110, 850), (540, 520), (970, 850)], 6, rng), fill=(190, 150, 90), outline=INK)
        d.line([(110, 850), (540, 520), (970, 850), (110, 850)], fill=INK, width=10)
        d.rectangle((455, 1000, 625, 1400), fill=(255, 185, 100), outline=INK, width=9)
    else:
        sys.exit(f"unknown backdrop {kind}")
    im.save(out)


if __name__ == "__main__":
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    {"silhouette": silhouette, "paper": paper, "prop": prop, "backdrop": backdrop}[sys.argv[1]](sys.argv[2], sys.argv[3])
    print("OK", sys.argv[3])

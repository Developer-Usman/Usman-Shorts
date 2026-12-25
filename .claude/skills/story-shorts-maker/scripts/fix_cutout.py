"""Repair a cut-out figure (a PNG with a transparent background). Works for every platform. Run in the video folder:

  python fix_cutout.py despill images/s02-man-a.png ...           green tint left inside the figure (glasses, metal)
  python fix_cutout.py fill images/s12-van.png [--color 30,30,58]  holes in the upper 60% that should be solid, such
                                                                  as vehicle windows that show the street behind
Overwrites the picture; look at it afterwards. Do not despill a figure that is meant to be green."""
import argparse
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument("do", choices=["despill", "fill"])
ap.add_argument("files", nargs="+")
ap.add_argument("--color", default="30,30,58")
a = ap.parse_args()
for path in a.files:
    im = Image.open(path)
    if im.mode != "RGBA":
        print(f"SKIP  {path}: no transparent background, cut it out first")
        continue
    x = np.array(im).astype(int)
    if a.do == "despill":
        top = np.maximum(x[..., 0], x[..., 2])
        hit = x[..., 1] > top + 8
        x[..., 1] = np.where(hit, top, x[..., 1])
        out = Image.fromarray(x.astype(np.uint8), "RGBA")
    else:
        clear = Image.fromarray(((x[..., 3] < 128) * 255).astype(np.uint8))
        frame = Image.new("L", (im.width + 2, im.height + 2), 255)
        frame.paste(clear, (1, 1))
        ImageDraw.floodfill(frame, (0, 0), 0)                 # what is left is enclosed by the figure
        hit = np.array(frame)[1:-1, 1:-1] > 0
        hit[int(im.height * 0.6):] = False                    # below: gaps between wheels or legs stay open
        grown = np.array(Image.fromarray((hit * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))) > 0
        under = np.zeros((im.height, im.width, 4), np.uint8)
        under[grown] = [int(v) for v in a.color.split(",")] + [255]
        out = Image.alpha_composite(Image.fromarray(under, "RGBA"), im)
    out.save(path)
    print(f"OK    {path}: {int(hit.sum())} pixels changed")

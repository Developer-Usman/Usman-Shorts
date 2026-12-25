"""Cuts the public-domain satellite pictures, borders and rivers in ../map-data down to what one video needs.
Edit the settings, then run inside the project folder:  ../.claude/tools/rea-venv/bin/python prep.py
Writes public/far.jpg, public/near.jpg, public/clouds.png and src/geo.json.
Map units everywhere: x = longitude, y = Web-Mercator latitude, both in degrees.
"""
import json, math, os, cv2, numpy as np
from shapely.geometry import LineString, box, shape
from shapely.ops import unary_union

# ---------------- settings for this video ----------------
# west, east, south, north. The whole area any shot can see. Pixels per degree: 45 is good down to about 14 degrees across the screen.
FAR, FAR_PX = (-60, 100, -60, 72), 45
# The sharp area for close shots (good down to about 4 degrees across). It must lie inside ONE NASA tile.
# None = no close shots. Tiles: A = 180W-90W, B = 90W-0, C = 0-90E, D = 90E-180E; 1 = north of the equator, 2 = south.
NEAR, NEAR_PX = (9, 42, -37, -.05), 200
NEAR_TILE, TILE_WEST, TILE_NORTH = "south_africa_tile_C2.jpg", 0, 0
# name in the video: countries (joined), box to keep or None, box to remove or None, detail, smallest piece kept (square degrees)
LANDS = {
    "namibia": (["Namibia"], None, (21, -18.7, 26, -17), .02, .05),
    "strip": (["Namibia"], (21, -18.7, 26, -17), None, .004, .05),
    "germany": (["Germany"], None, None, .02, .02),
    "uk": (["United Kingdom"], (-9, 49, 3, 59.5), None, .02, .03),
    "eastAfrica": (["United Republic of Tanzania", "Rwanda", "Burundi"], None, (39.05, -6.6, 40, -4.8), .02, .05),
    "zanzibar": (["United Republic of Tanzania"], (39.05, -6.6, 40, -4.8), None, .004, .02),
}
# countries that only get a thin border line
BORDERS = ["Angola", "Zambia", "Zimbabwe", "Botswana", "Mozambique", "South Africa", "Democratic Republic of the Congo", "Malawi", "Kenya", "Uganda", "Namibia", "United Republic of Tanzania"]
# river name in Natural Earth, first point and last point (lon, lat); None = no river
RIVER = ("Zambezi", (24.26, -17.48), (36.13, -18.81))
# ---------------------------------------------------------

D = "../map-data/"
my = lambda lat: math.degrees(math.log(math.tan(math.pi / 4 + math.radians(lat) / 2)))
flat = lambda b: [b[0], b[1], my(b[2]), my(b[3])]

def cut(img, west, north, ppd, area, out, scale):
    """equirectangular picture -> mercator picture; west, north = its top-left corner"""
    x0, x1, y0, y1 = flat(area)
    w, h = round((x1 - x0) * scale), round((y1 - y0) * scale)
    if max(w, h) > 16000: raise SystemExit(f"{out} would be {w}x{h}: choose a smaller area or fewer pixels per degree")
    xs = (x0 + (np.arange(w) + .5) / scale - west) * ppd - .5
    lat = np.degrees(2 * np.arctan(np.exp(np.radians(y1 - (np.arange(h) + .5) / scale))) - np.pi / 2)
    ys = (north - lat) * ppd - .5
    if xs[0] < -2 or xs[-1] > img.shape[1] + 2 or ys[0] < -2 or ys[-1] > img.shape[0] + 2: raise SystemExit(f"{out}: the area lies outside its picture")
    left = max(0, int(xs[0]) - 3); o = np.empty((h, w, 3), np.uint8)
    for a in range(0, h, 1000):
        b = min(h, a + 1000); lo = max(0, int(ys[a]) - 3); hi = min(img.shape[0], int(ys[b - 1]) + 4)
        m1, m2 = np.meshgrid((xs - left).astype(np.float32), (ys[a:b] - lo).astype(np.float32))
        o[a:b] = cv2.remap(img[lo:hi, left:int(xs[-1]) + 4], m1, m2, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    o = cv2.addWeighted(o, 1.45, cv2.GaussianBlur(o, (0, 0), 1.6), -.45, 0)
    cv2.imwrite(out, o, [cv2.IMWRITE_JPEG_QUALITY, 90]); print(out, f"{w}x{h}")

def clouds():
    rng = np.random.default_rng(4); n = np.zeros((1024, 1024), np.float32)
    for k in range(2, 9): n += cv2.resize(rng.random((2 ** k, 2 ** k)).astype(np.float32), (1024, 1024), interpolation=cv2.INTER_CUBIC) / 2 ** (k * .8)
    n = (n - n.min()) / (n.max() - n.min()); a = np.clip((n - .52) * 3.2, 0, 1)
    f = np.hypot(*np.meshgrid(np.linspace(-1, 1, 1024), np.linspace(-1, 1, 1024))); a *= np.clip((1 - f) * 2.5, 0, 1)
    cv2.imwrite("public/clouds.png", np.dstack([np.full((1024, 1024, 3), 255, np.uint8), (a * 235).astype(np.uint8)]))

pts = lambda line, n=3: [[round(x, n), round(my(y), n)] for x, y in line.coords]
rings = lambda g, detail, least: [pts(p.exterior.simplify(detail)) for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon" and p.area > least]

def river(name, start, end):
    """The river's pieces are joined into a network, then the shortest way from start to end is followed."""
    import heapq
    near = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
    parts = []
    for f in json.load(open(D + "ne_10m_rivers_lake_centerlines.geojson"))["features"]:
        if f["properties"].get("name") == name and f["geometry"]:
            c = f["geometry"]["coordinates"]; parts += c if f["geometry"]["type"] == "MultiLineString" else [c]
    if not parts: raise SystemExit(f"No river called {name}")
    P = [tuple(p[:2]) for c in parts for p in c]; link = [[] for _ in P]; k = 0; ends = []
    for c in parts:
        for i in range(k, k + len(c) - 1): d = near(P[i], P[i + 1]); link[i].append((i + 1, d)); link[i + 1].append((i, d))
        ends += [k, k + len(c) - 1]; k += len(c)
    for e in ends:
        for i, p in enumerate(P):
            if i != e and near(P[e], p) < .06: link[e].append((i, near(P[e], p))); link[i].append((e, near(P[e], p)))
    a, b = (min(range(len(P)), key=lambda i: near(P[i], q)) for q in (start, end))
    best, back, heap = {a: 0}, {}, [(0, a)]
    while heap:
        d, i = heapq.heappop(heap)
        if i == b: break
        for j, w in link[i]:
            if d + w < best.get(j, 1e9): best[j] = d + w; back[j] = i; heapq.heappush(heap, (d + w, j))
    if b not in best: raise SystemExit(f"{name}: the pieces between start and end are not connected")
    way = [b]
    while way[-1] != a: way.append(back[way[-1]])
    return pts(LineString([P[i] for i in way[::-1]]), 4)

cut(cv2.imread(D + "world_21600x10800.jpg"), -180, 90, 60, FAR, "public/far.jpg", FAR_PX)
if NEAR:
    if not os.path.exists(D + NEAR_TILE): raise SystemExit(f"{NEAR_TILE} is missing in map-data; see styles/GeoGlobeTales/STYLE.md, Map data")
    cut(cv2.imread(D + NEAR_TILE), TILE_WEST, TILE_NORTH, 240, NEAR, "public/near.jpg", NEAR_PX)
elif os.path.exists("public/near.jpg"): os.remove("public/near.jpg")
clouds()
C = {f["properties"]["ADMIN"]: shape(f["geometry"]).buffer(0) for f in json.load(open(D + "ne_10m_admin_0_countries.geojson"))["features"]}
for n in {c for l in LANDS.values() for c in l[0]} | set(BORDERS):
    if n not in C: raise SystemExit(f"No country called '{n}'. Similar: {[c for c in C if n.split()[-1].lower() in c.lower()]}")
lands = {}
for name, (who, keep, drop, detail, least) in LANDS.items():
    g = unary_union([C[c] for c in who])
    if len(who) > 1: g = g.buffer(.02).buffer(-.02)
    if keep: g = g.intersection(box(*keep))
    if drop: g = g.difference(box(*drop))
    lands[name] = rings(g, detail, least)
    if not lands[name]: raise SystemExit(f"{name} came out empty; lower its smallest piece")
b = unary_union([C[c].simplify(.01).boundary for c in BORDERS]) if BORDERS else None
geo = {"far": flat(FAR), "near": flat(NEAR) if NEAR else None, "lands": lands,
    "borders": [pts(l.simplify(.02)) for l in getattr(b, "geoms", [b]) if l.length > .3] if b else [], "river": river(*RIVER) if RIVER else []}
json.dump(geo, open("src/geo.json", "w"), separators=(",", ":"))
print({k: sum(map(len, v)) for k, v in lands.items()}, "borders", len(geo["borders"]), "river points", len(geo["river"]))

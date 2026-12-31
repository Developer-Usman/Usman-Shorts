"""Reads the style files in ../styles (one file per style; names starting with "_" are not styles). Standard library only.
Used by steps.py, render.py, audit.py and measure.py. The format is styles/_TEMPLATE.md, see references/styles.md."""
import glob, json, os, re

FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "styles")
DEFAULT = "ahtyshamafzal-old-paper-cartoon"                       # videos made before styles existed
HEADINGS = ["Where it comes from", "Style line", "Motion line", "Camera", "Drawing", "Colour", "Story tone",
            "Voice and music", "Captions", "Thumbnail", "What stays ours"]
TARGETS = {"movement": [70, 999], "nearly_still": [0, 25], "cuts": [0, 20], "colour": [.40, .62], "brightness": [.50, .72],
           "words_per_minute": [130, 160], "bass_hits": [14, 40], "longest_still": 2.0, "length": [60, 105], "shots": [14, 20]}
PLATFORMS = ["google", "codex", "gemini", "code"]


def platforms(s):
    """Where a style can be made: "platforms" in its settings, else everywhere; code needs a kit in ../kits."""
    kit = s.get("kit") and os.path.isdir(os.path.join(FOLDER, "..", "kits", s["kit"], "template"))
    return [p for p in s.get("platforms", PLATFORMS) if p != "code" or kit]


def names():
    files = (os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(FOLDER, "*.md")))
    return sorted((n for n in files if not n.startswith("_")), key=lambda n: (n != DEFAULT, n))


def read(name):
    """(settings, problems) of one style file."""
    text = open(os.path.join(FOLDER, name + ".md"), encoding="utf-8").read()
    bad, s = [], {}
    m = re.search(r"```json\n(.*?)\n```", text, re.S)
    try:
        s = json.loads(m.group(1)) if m else {}
    except ValueError as e:
        bad.append(f"settings are not valid JSON: {e}")
    if not m:
        bad.append("no ```json settings at the top")
    bad += [f"settings: {k} is missing" for k in ("name", "summary", "status") if not s.get(k)]
    bad += [f"unknown target: {k}" for k in s.get("targets", {}) if k not in TARGETS]
    bad += [f"target {k} must be [low, high]" for k, v in s.get("targets", {}).items() if k in TARGETS and
            isinstance(v, list) != isinstance(TARGETS[k], list) or isinstance(v, list) and len(v) != 2]
    bad += [f"section missing: ## {h}" for h in HEADINGS if not re.search(rf"^## {h}\s*$", text, re.M)]
    if re.search(r"<[^<>\n]{3,}>", text):
        bad.append("places from the template are not filled in yet (<...>)")
    if s.get("kit") and "code" not in platforms({"kit": s["kit"]}):
        bad.append(f"kits/{s['kit']}/template not found")
    bad += [f"unknown platform: {p}" for p in s.get("platforms", []) if p not in PLATFORMS]
    slug = re.sub(r"[^a-z0-9]+", "-", s.get("name", "").lower()).strip("-")
    if slug != name:                           # one name everywhere: the question, the file, platform.json
        bad.append(f"file name must be the style's name: {slug}.md")
    if not re.search(rf"^# {re.escape(s.get('name', ''))}\s*$", text, re.M):
        bad.append("the first heading must be the style's name")
    if s.get("name") and len(s["name"].split()) < 2:
        bad.append("name: use 2-4 words that say what the style looks like")
    return s, bad


def current():
    """Settings of the style of the video in this folder; missing values come from the defaults."""
    name = DEFAULT
    if os.path.exists("platform.json"):
        name = json.load(open("platform.json", encoding="utf-8")).get("style") or DEFAULT
    if name not in names():
        raise SystemExit(f"style file styles/{name}.md not found. There are: {', '.join(names())}")
    s, bad = read(name)
    if not s:
        raise SystemExit(f"styles/{name}.md: {bad[0]}")
    return {"id": name, "captions": s.get("captions", {}), "targets": {**TARGETS, **s.get("targets", {})}}

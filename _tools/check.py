"""Is anything missing or damaged? Run after copying to another computer:  python3 _tools/check.py
Changed files are normal once you work in the folder; missing files are not."""
import glob, hashlib, json, os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
M = json.load(open("MANIFEST.json", encoding="utf-8"))
gone = [f for f in M["files"] if not os.path.exists(f)]
diff = [f for f in M["files"] if f not in gone and hashlib.sha256(open(f, "rb").read()).hexdigest() != M["files"][f]]
need, seen = [], 0
for v in sorted(glob.glob("Video-*/")):
    v, want = v.replace(os.sep, "/"), ["SCRIPT.md", "SHOTS.md", "platform.json", "project.json", "voice.json", "words.json", "voiceover.mp3", "remotion/package-lock.json"]
    J = lambda f: json.load(open(v + f, encoding="utf-8")) if os.path.exists(v + f) else {}
    P = J("project.json")
    want += [f"sfx/{x['name']}.mp3" for x in P.get("sfx", [])] + ([P["music"]["file"]] if P.get("music") else [])
    want += [x for p in J("voice.json").get("parts", []) for x in (p["file"], p["words"])]
    for s in glob.glob(v + "remotion/src/*.ts*"):
        t = open(s, encoding="utf-8").read()
        want += ["remotion/public/" + x for x in re.findall(r"""staticFile\(["']([^"']+)""", t)]
        for x in re.findall(r"""from ["']\./([^"']+)""", t):
            if not any(os.path.exists(f"{v}remotion/src/{x}{e}") for e in ("", ".ts", ".tsx")):
                need.append(f"{v}remotion/src/{x}")
    if os.path.exists(v + "remotion/src/Places.tsx"):
        names = re.search(r"PLACES[^=]*=\s*\{(.*?)\}", open(v + "remotion/src/Places.tsx", encoding="utf-8").read(), re.S).group(1)
        want += [f"remotion/public/bg-{x}.webp" for x in re.findall(r"(\w+):", names)]
    seen += len(want)
    need += [v + x for x in want if not os.path.exists(v + x)]
print("Last updated:", M["updated"])
print(f"{len(M['files'])} files in the list: {len(gone)} missing, {len(diff)} changed since then")
print(f"{seen} files needed by the videos: {len(need)} missing")
for f in gone + need:
    print("  MISSING", f)
for f in diff[:20]:
    print("  changed", f)
sys.exit(1 if gone or need else 0)

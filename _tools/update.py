"""Refreshes this folder from the original files and writes the new date. Only on the Mac that has the originals:
  python3 _tools/update.py "what changed, in a few words"
Copies only (the originals are never changed). Videos added directly to this folder stay. node_modules, .venv and test pictures are left out."""
import datetime, hashlib, json, os, re, subprocess, sys, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.expanduser("~/Desktop/Ahtysham Style")
SKILL = os.path.expanduser("~/.claude/skills/story-shorts-maker")
DST = f"{ROOT}/.claude/skills/story-shorts-maker"
# The GitHub repo is public. A video stays out until the day after it went public on YouTube; add each new one here with its date.
PUBLIC_ON = {"Video-5-Lantern-Man": "2026-12-30", "Video-6-Mind-The-Gap": "2026-12-28", "Video-7-Marked-Note": "2026-12-28",
             "Video-8-Lost-Brother": "2026-12-29", "Video-9-Silent-Bride": "2026-12-29",
             "Video-11-Rope-Wife": "2026-12-29"}
CHANNEL = next(iter(re.findall(r"/channel/([\w-]+)/", open(f"{SKILL}/references/trends.md", encoding="utf-8").read())), "") if os.path.isdir(SKILL) else ""
SKIP = {"node_modules", ".venv", ".git", "__pycache__"}


def rsync(a, b, *rules):
    os.makedirs(b, exist_ok=True)
    subprocess.run(["rsync", "-a", "--delete", "--exclude=node_modules", "--exclude=.DS_Store", "--exclude=__pycache__", *rules, a + "/", b + "/"], check=True)


def edit(path, old, new):
    t = open(path, encoding="utf-8").read()
    if t.count(old) != 1:
        sys.exit(f"STOP: {path} has changed, this portable fix no longer fits: {old[:60]}")
    open(path, "w", encoding="utf-8").write(t.replace(old, new))


def files():
    for d, ds, fs in os.walk(ROOT):
        ds[:] = sorted(x for x in ds if x not in SKIP)
        for f in sorted(fs):
            if f not in (".DS_Store", "MANIFEST.json", "browser.sh"):
                yield os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, "/")


def main():
    if not (os.path.isdir(SRC) and os.path.isdir(SKILL)):
        sys.exit("STOP: the original folders are not on this computer. Nothing was changed.")
    rsync(SKILL, DST)
    rsync(f"{SRC}/AhtyshamAfzal-v3", f"{ROOT}/AhtyshamAfzal-v3")
    rsync(f"{SRC}/_work", f"{ROOT}/Channel-Data", "--exclude=/sources/", "--exclude=/src-*/", "--exclude=/STORIES-backup*", "--exclude=/new*.md")          # saved web pages belong to others; unused story ideas stay private
    subprocess.run(["cp", "-p", f"{SRC}/CHANNEL-ANALYSIS.md", ROOT], check=True)
    for v in sorted(os.listdir(SRC)):
        if v.startswith("Video-") and os.path.isdir(f"{SRC}/{v}") and not [f for f in os.listdir(f"{SRC}/{v}") if f.endswith(".mp4") and f != "TEST.mp4"]:
            print(f"left out, not finished yet: {v}")
        elif v in PUBLIC_ON and datetime.date.today().isoformat() <= PUBLIC_ON[v]:
            print(f"left out, public on YouTube on {PUBLIC_ON[v]}: {v}" + (" (REMOVE the copy in this folder)" if os.path.exists(f"{ROOT}/{v}") else ""))
        elif v.startswith("Video-") and os.path.isdir(f"{SRC}/{v}"):       # test pictures, old MP4s and log readers stay out
            rsync(f"{SRC}/{v}", f"{ROOT}/{v}", *[f"--exclude=/_work/**{x}" for x in (".png", ".jpg", ".mp4", "browser.sh", "fetch.py", "err.txt")],
                  "--exclude=/_work/big/", "--exclude=/Drive-Upload/", "--exclude=voice.npy", "--exclude=/_work/_*", *(["--exclude=/_work/voice.py"] if v == "Video-2-Muthu-Master" else []))   # signed download links
    # --- fixes for other computers, only in this copy ---
    cv = f"{DST}/scripts/code_video.py"
    edit(cv, '''    if sys.platform != "darwin" or not found:
        return []
''', '''    if sys.platform.startswith("linux") and not found and os.path.exists(os.environ.get("CHROME_PATH", "")):
        return [f"--browser-executable={os.environ['CHROME_PATH']}", "--chrome-mode=chrome-for-testing"]   # Claude cloud session
    if sys.platform != "darwin" or not found:
        return []
''')
    t = open(cv, encoding="utf-8").read()
    if t.count('"--gl=angle"') != 3:
        sys.exit("STOP: code_video.py has changed: --gl=angle is not there 3 times")
    t = t.replace('"--gl=angle"', "GL").replace('\nHERE = ', '\nGL = "--gl=swangle" if sys.platform.startswith("linux") else "--gl=angle"      # Linux: no graphics card\nHERE = ', 1)
    open(cv, "w", encoding="utf-8").write(t)
    for v in ("Video-1-Kitchen-Lock-English", "Video-2-Muthu-Master"):
        edit(f"{ROOT}/{v}/_work/dub_ur.py", "SK=os.path.expanduser('~/.claude/skills/story-shorts-maker/scripts')",
             "SK=os.path.abspath('../.claude/skills/story-shorts-maker/scripts')")
    edit(f"{DST}/references/trends.md", "https://studio.youtube.com/channel/" + CHANNEL + "/analytics/hub_research", "https://studio.youtube.com > Insights > Research")      # the channel link stays private
    # --- small skill for claude.ai / the phone: this style only ---
    zp = f"{ROOT}/story-shorts-maker-AHTYSHAM.zip"
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files():
            p = ".claude/skills/"
            if f.startswith(p + "story-shorts-maker/"):
                n = f[len(p):].split("/")
                if n[1] == "kits" and n[2] != "AhtyshamAfzal" or n[1] == "styles" and n[2] not in ("_TEMPLATE.md", "ahtyshamafzal-old-paper-cartoon.md"):
                    continue
                z.write(f"{ROOT}/{f}", "/".join(n))
    # --- date ---
    now = datetime.datetime.now()
    stamp, what = now.strftime("%d %B %Y, %I:%M %p"), " ".join(sys.argv[1:]) or "files refreshed"
    log = f"{ROOT}/LAST-UPDATED.txt"
    old = open(log, encoding="utf-8").read().split("HISTORY\n", 1)[-1] if os.path.exists(log) else ""
    open(log, "w", encoding="utf-8").write(f"LAST UPDATED: {stamp}\n\nHISTORY\n{stamp}: {what}\n{old}")
    s = f"{ROOT}/START-HERE.md"
    t = open(s, encoding="utf-8").read()
    open(s, "w", encoding="utf-8").write(re.sub(r"\*\*Last updated:.*?\*\*", f"**Last updated: {stamp}**", t, count=1))
    m = {f: hashlib.sha256(open(f"{ROOT}/{f}", "rb").read()).hexdigest() for f in files()}
    json.dump({"updated": stamp, "files": m}, open(f"{ROOT}/MANIFEST.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    print(f"{len(m)} files, {sum(os.path.getsize(f'{ROOT}/{f}') for f in m) / 1e6:.0f} MB, zip {os.path.getsize(zp) / 1e6:.1f} MB, {stamp}")


main()

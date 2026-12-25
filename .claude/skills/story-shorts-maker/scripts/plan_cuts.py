"""Work out every cut from the voiceover. Run in the video folder:  python plan_cuts.py

Reads FLOW-PROMPTS.md (platform google) or SHOTS.md (codex, gemini): each "### Shot NN ..." heading followed by a
**VO:** "..." line. The times come from words.json.
- writes the time into every shot heading (### Shot 01 · 0.0–5.7s · ...)
- creates project.json for render.py and animate.py, or refreshes only the timing in an existing one
- copies "join: flow|whip|cut" from the heading
- when the clips come from Flow or another video tool, also writes the clip length to pick, in the heading and at **Video prompt**
- prints each shot's length and flags shots that are too long or too short"""
import difflib, json, os, re, sys

LEAD, TAIL = 0.10, 1.2          # cut just before the first word; hold the picture after the last word
C = json.load(open("platform.json", encoding="utf-8")) if os.path.exists("platform.json") else {}
FLOW = C["images"] == "google" if C.get("images") else os.path.exists("FLOW-PROMPTS.md") and not os.path.exists("SHOTS.md")
MD = "FLOW-PROMPTS.md" if FLOW else "SHOTS.md"
CLIPS = [4, 6, 8] if FLOW else sorted(C.get("clip_lengths") or [])      # lengths the video tool offers; none for animate.py
TOOL = "Flow" if FLOW else C.get("animation", "Clip")
LONGEST = max(CLIPS) - 0.05 if CLIPS else 7.5
if not os.path.exists(MD):
    sys.exit(f"{MD} not found")
md = open(MD, encoding="utf-8").read()
info = json.load(open("words.json", encoding="utf-8"))
words = info["words"]
norm = lambda s: re.sub(r"[^\w]", "", s.lower())
tokens = lambda s: [t for t in (norm(x) for x in re.split(r"[\s…—–]+", s)) if t]

shots, meta = [], {}
for m in re.finditer(r"^### Shot (\d+)(.*?)(?=^### |^## |^---|\Z)", md, re.M | re.S):
    vo = re.search(r"\*\*VO:\*\*\s*(.+)", m.group(2))
    if not vo:
        sys.exit(f"Shot {m.group(1)} has no **VO:** line")
    shots.append((int(m.group(1)), tokens(vo.group(1))))
    head = m.group(2).split("\n", 1)[0]
    j = re.search(r"join:\s*(\w+)", head)
    meta[shots[-1][0]] = {"join": j.group(1) if j else "cut",
                          "end_frame": bool(re.search(r"^\*\*End (image|frame)", m.group(2), re.M | re.I))}
    if meta[shots[-1][0]]["join"] not in ("cut", "whip", "flow"):
        sys.exit(f"Shot {m.group(1)}: join must be cut, whip or flow")
if [s[0] for s in shots] != list(range(1, len(shots) + 1)):
    sys.exit(f"shots must be numbered 1..N in order, found {[s[0] for s in shots]}")

# match the shot list's words to the spoken words
A, first = [], []
for _, t in shots:
    first.append(len(A))
    A += t
B, owner = [], []
for i, w in enumerate(words):
    for t in tokens(w["text"]):
        B.append(t)
        owner.append(i)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
where = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        where[a + k] = owner[b + k]
if sm.ratio() < 0.97:
    print(f"CHECK: VO lines and the recording match only {sm.ratio():.0%}. Differences:")
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op != "equal":
            print("   shot list:", " ".join(A[a0:a1]) or "-", "| spoken:", " ".join(B[b0:b1]) or "-")

starts = [0.0]
for (n, t), f in list(zip(shots, first))[1:]:
    if f not in where:
        sys.exit(f"Shot {n}: its first word '{t[0] if t else ''}' is not in the recording at that place. "
                 "Make the VO line match what is spoken.")
    starts.append(round(max(words[where[f]]["start"] - LEAD, 0), 2))
if any(b <= a for a, b in zip(starts, starts[1:])):
    sys.exit("cuts are not in order: check the VO lines")
dur = round(words[-1]["end"] + TAIL, 2)
ends = starts[1:] + [dur]

for n in meta:                                   # in a video tool, a shot that flows on needs an end frame
    if (FLOW or CLIPS) and n + 1 in meta and meta[n + 1]["join"] == "flow" and not meta[n]["end_frame"]:
        print(f"CHECK: shot {n + 1} flows from shot {n}, but shot {n} has no **End image** line")
print("shot   start    end   len  " + ("clip  " if CLIPS else "") + "joins by")
for n, (s, e) in enumerate(zip(starts, ends), 1):
    L = e - s
    pick = next((c for c in CLIPS if L <= c - 0.05), CLIPS[-1]) if CLIPS else None
    note = "" if L <= LONGEST else "  TOO LONG: split this shot"
    if L < 2.0:
        note = "  short: merge it into a neighbour unless it is a deliberate hit"
    col = f"{pick}s".ljust(6) if CLIPS else ""
    print(f"{n:4d} {s:7.2f} {e:6.2f} {L:5.2f}  {col}{meta[n]['join']}{note}")
    span = f"{s:.1f}–{e:.1f}s"
    clip = f" · CLIP {pick}s" if CLIPS else ""
    head = rf"^(### Shot 0*{n}\b)(?: · CLIP \d+s)?(?: · [\d.]+[–-][\d.]+s)?"
    md = re.sub(head, lambda m: f"{m.group(1)}{clip} · {span}", md, count=1, flags=re.M)
    if CLIPS:
        at = re.search(rf"^### Shot 0*{n}\b", md, re.M).start()
        stop = re.search(r"^### ", md[at + 4:], re.M)
        stop = at + 4 + stop.start() if stop else len(md)
        md = md[:at] + re.sub(r"^\*\*Video prompt[^\n]*", lambda m: f"**Video prompt ({TOOL} length: {pick}s):**",
                              md[at:stop], count=1, flags=re.M) + md[stop:]
open(MD, "w", encoding="utf-8").write(md)

# last sentence starts here: the music is gone by then
k = len(words) - 1
while k > 0 and words[k - 1]["text"][-1] not in ".?!":
    k -= 1
last = words[k]["start"]
P = json.load(open("project.json", encoding="utf-8")) if os.path.exists("project.json") else {
    "music": {"file": "music.mp3", "skip": 0.0}, "sfx": []}
old = {s["n"]: s for s in P.get("shots", [])}
P["duration"] = dur
P["shots"] = [{**old.get(n, {}), "n": n, "start": s, **meta[n]} for n, s in enumerate(starts, 1)]
P["music"]["fade_out"] = [round(last - 1.2, 2), round(last - 0.3, 2)]
json.dump(P, open("project.json", "w", encoding="utf-8"), indent=1)
print(f"\n{len(shots)} shots, video {dur}s, average {dur / len(shots):.1f}s per shot, "
      f"{(len(shots) - 1) / dur * 60:.0f} joins per minute, {len(words) / words[-1]['end'] * 60:.0f} words per minute -> project.json, {MD}")

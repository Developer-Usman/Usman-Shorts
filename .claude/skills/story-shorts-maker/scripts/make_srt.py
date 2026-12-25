"""words.json -> "<Video name> - subtitles-en.srt". Run in the video folder; or give the video name as an argument. Lines break at sentence ends and at about 42 characters."""
import glob, json, os, sys
videos = [f for f in glob.glob("*.mp4") if f not in ("TEST.mp4", "FINAL.mp4")]
if len(sys.argv) < 2 and not videos:
    sys.exit('No finished video with a name here. Give the name: make_srt.py "Video name"')
name = sys.argv[1] if len(sys.argv) > 1 else max(videos, key=os.path.getmtime)[:-4]
out = f"{name} - subtitles-en.srt"
words = json.load(open("words.json", encoding="utf-8"))["words"]
lines, cur = [], []
for w in words:
    if cur and len(" ".join(x["text"] for x in cur) + " " + w["text"]) > 42:
        lines.append(cur)
        cur = []
    cur.append(w)
    if w["text"].rstrip('"”’')[-1:] in ".?!…":
        lines.append(cur)
        cur = []
if cur:
    lines.append(cur)


def stamp(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


with open(out, "w", encoding="utf-8") as f:
    for i, l in enumerate(lines):
        end = l[-1]["end"] + 0.3
        if i + 1 < len(lines):
            end = min(end, lines[i + 1][0]["start"])
        f.write(f"{i + 1}\n{stamp(l[0]['start'])} --> {stamp(end)}\n{' '.join(x['text'] for x in l)}\n\n")
print(f"{out}: {len(lines)} lines, ends at {stamp(lines[-1][-1]['end'])}")

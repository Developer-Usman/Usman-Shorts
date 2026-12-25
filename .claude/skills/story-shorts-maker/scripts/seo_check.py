"""Check an SEO file before the user uploads with it:  python seo_check.py "SEO-Title.md" """
import datetime, os, re, sys
path = sys.argv[1]
md = open(path, encoding="utf-8").read()
bad = 0


def say(ok, text):
    global bad
    bad += not ok
    print(("PASS  " if ok else "FIX   ") + text)


def section(name):
    m = re.search(rf"^## \d\. {name}.*?$(.*?)(?=^## |^---|\Z)", md, re.M | re.S)
    return m.group(1) if m else ""


def block(sec, name):
    m = re.search(rf"^\*\*{name}\*\*[^\n]*\n```\n(.*?)\n```", sec, re.M | re.S)
    return m.group(1) if m else ""


size = lambda s: len(s.encode("utf-16-le")) // 2            # emoji count as two, as on the upload pages
hashes = lambda s: re.findall(r"#\w+", s)
yt, tt, ig, fb = (section(n) for n in ("YouTube", "TikTok", "Instagram", "Facebook"))
fields = [("YouTube", yt, "Title", 100), ("YouTube", yt, "Description", 5000), ("YouTube", yt, "Tags", 500),
          ("YouTube", yt, "Pinned comment", 1000), ("TikTok", tt, "Caption", 2200), ("Instagram", ig, "Caption", 2200),
          ("Facebook", fb, "Title", 100), ("Facebook", fb, "Description", 5000)]
for site, sec, name, cap in fields:
    t = block(sec, name)
    n = size(t)
    if name == "Tags":
        tags = [x.strip() for x in t.split(",") if x.strip()]
        n = sum(len(x) + (2 if " " in x else 0) for x in tags) + max(len(tags) - 1, 0)     # YouTube adds quotes
        say(len({x.lower() for x in tags}) == len(tags), "no tag twice")
    say(0 < n <= cap, f"{site} {name}: {n} of {cap} characters")
    say(not re.search(r"[<>]", t), f"{site} {name}: no angle brackets")
say(size(block(yt, "Title")) <= 60, "YouTube title under 60 characters, so it is not cut on a phone")
for site, t, lo, hi in (("YouTube", block(yt, "Description"), 3, 5), ("TikTok", block(tt, "Caption"), 3, 5),
                        ("Instagram", block(ig, "Caption"), 3, 5), ("Facebook", block(fb, "Description"), 2, 5)):
    say(lo <= len(hashes(t)) <= hi, f"{site}: {len(hashes(t))} hashtags, want {lo}-{hi}")
texts = [block(yt, "Description"), block(tt, "Caption"), block(ig, "Caption"), block(fb, "Description")]
say(len(set(texts)) == 4, "each platform has its own text")
public = " ".join(texts + [block(yt, "Title"), block(yt, "Tags"), block(yt, "Pinned comment"), block(fb, "Title")])
say(not re.search(r"zelva|#viral|#fyp|#foryou", public, re.I), "no other channel's name, no #viral or #fyp")
say(not re.search(r"\|\s*\.\.\.\s*\||^\.\.\.$|\bTODO\b|<[^>\n]+>", md, re.M), "no unfinished places")
for site, sec in (("YouTube", yt), ("TikTok", tt), ("Instagram", ig), ("Facebook", fb)):
    say(bool(re.search(r"^\|[^|\n]*\bAI\b[^|\n]*\|[^|\n]*(Yes|On)\b", sec, re.M | re.I)), f"{site}: AI setting is there and on")
for row in ("Audience", "Category", "Playlist", "Visibility", "Language", "Comments", "Subtitles", "License"):
    say(bool(re.search(rf"^\|[^|\n]*{row}[^|\n]*\|[^|\n]*\w", yt, re.M | re.I)), f"YouTube setting: {row}")
d = re.search(r"Collected on (\d{1,2} \w+ \d{4})", md)
age = (datetime.date.today() - datetime.datetime.strptime(d.group(1), "%d %B %Y").date()).days if d else 999
say(0 <= age <= 7, f"data is {age} days old, want 7 or less" if d else "line 'Collected on 20 December 2026' is there")
say("this month" in md.lower(), "has what is being watched this month")
say("A platform name is the whole command" in md, "extension starts on a platform name alone")
say("Stop before the last button" in md, "extension stops before publishing")
folder, file = os.path.dirname(path) or ".", os.path.basename(path)
name = file[4:-3] if file.startswith("SEO-") else ""
say(bool(name) and os.path.exists(os.path.join(folder, name + ".mp4")), "file is called SEO-<Video name>.md, same name as the MP4")
say(bool(name) and f"`{name}.mp4`" in md.split("\n---")[0], "the video is named at the top of the file")
say(bool(name) and os.path.exists(os.path.join(folder, name + " - subtitles-en.srt")), "subtitles carry the video name")
print(f"\n{bad} thing(s) to fix" if bad else "\nready for upload")
sys.exit(bool(bad))

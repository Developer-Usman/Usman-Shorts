"""The audit that every step passes before the user gets its result (references/step-audits.md).

  python step_audit.py stories                    in the Shorts folder: the newest list in STORIES.md
  python step_audit.py <step>                     in the video folder: measures, prints PASS, FIX and LOOK lines
  python step_audit.py <step> --ok "what was looked at, what was fixed"      measures again and records the audit
  python step_audit.py <step> --ok "..." --left "what stays and why"         only for a FIX the reference allows to stay
Steps in a video folder: script voice sound test final pack thumbnail seo dubs upload.
--ok is refused while a FIX line is left. audits.json keeps the result with a fingerprint of the files: a file changed later needs a new audit."""
import datetime, glob, hashlib, json, os, re, subprocess, sys
from names import video_file, video_title

HERE = os.path.dirname(os.path.abspath(__file__))
STEPS = ("script", "voice", "sound", "test", "final", "pack", "thumbnail", "seo", "dubs", "upload")
bad, looks = [], []


def say(ok, text, fix=""):
    if not ok:
        bad.append(text)
    print(("PASS  " if ok else "FIX   ") + text + ("" if ok or not fix else f"   -> {fix}"))


def look(text):
    looks.append(text)
    print("LOOK  " + text)


def read(path):
    return open(path, encoding="utf-8").read() if os.path.exists(path) else ""


def load(path, default):
    return json.load(open(path, encoding="utf-8")) if os.path.exists(path) else default


def part(md, name):
    m = re.search(rf"^## {name}\b.*?\n(.*?)(?=^## |\Z)", md, re.M | re.S | re.I)
    return m.group(1) if m else ""


def lines(md):
    """(who, line) rows of the script table."""
    rows = re.findall(r"^\|([^|\n]+)\|([^\n]+)\|\s*$", part(md, "Script"), re.M)
    return [(a.strip(), b.strip()) for a, b in rows if not re.match(r"[\s:-]+$", a) and a.strip().lower() not in ("who", "speaker")]


def plain(text):
    return re.findall(r"[^\W_]+(?:'[^\W_]+)*", re.sub(r"\[[^\]]*\]", " ", text.replace("’", "'")).lower())


def base():
    return os.path.splitext(video_file(load("project.json", {})))[0]


def thumb_file():
    return next(iter(sorted(glob.glob(glob.escape(base()) + " - thumbnail.*"))), "")


def watched(step):
    b = base()
    return {"script": ["SCRIPT.md"], "voice": ["voiceover.mp3", "words.json"], "sound": ["project.json", "music.mp3", *sorted(glob.glob("sfx/*.mp3"))],
            "test": ["TEST.mp4"], "final": [b + ".mp4"], "pack": ["UPLOAD-PACK.md"], "thumbnail": [thumb_file()],
            "seo": [f"SEO-{b}.md", f"{b} - subtitles-en.srt"],
            "dubs": sorted(f for e in ("mp3", "srt", "md") for f in glob.glob(f"dubs/*/*.{e}")),
            "upload": ["Drive-Upload/READY.txt", "Drive-Upload/UPLOAD-GUIDE.md"]}[step]


def fingerprint(step):
    """Changes when the audited content changes; notes added to SCRIPT.md or new cuts in project.json do not count."""
    h = hashlib.sha1()
    for f in watched(step):
        if not f or not os.path.exists(f):
            continue
        h.update(f.encode())
        if f == "SCRIPT.md":
            h.update((part(read(f), "Titles?") + part(read(f), "Script")).encode())
        elif f == "project.json":
            P = load(f, {})
            h.update(json.dumps([P.get("music"), P.get("sfx")], sort_keys=True).encode())
        else:
            with open(f, "rb") as x:
                while chunk := x.read(1 << 20):
                    h.update(chunk)
    return h.hexdigest()[:16]


def state(step):
    """'ok', 'old' (changed since its audit) or 'none'. Used by steps.py."""
    a = load("audits.json", {}).get(step)
    return "none" if not a else "ok" if a["files"] == fingerprint(step) else "old"


# ---------- sound helpers ----------
def sound(path, rate=16000):
    import imageio_ffmpeg, numpy as np
    raw = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(rate), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def level(a, rate=16000, ms=20):
    import numpy as np
    k = rate * ms // 1000
    return 20 * np.log10(np.sqrt((a[:len(a) // k * k].reshape(-1, k) ** 2).mean(1)) + 1e-7)


def speech_db(a):
    """Level of the speech itself, without its pauses."""
    import numpy as np
    e = level(a)
    e = e[e > e.max() - 30]
    return float(10 * np.log10((10 ** (e / 10)).mean()))


# ---------- the steps ----------
def stories():
    path = next((p for p in ("STORIES.md", "../STORIES.md") if os.path.exists(p)), None)
    if not path:
        sys.exit("STORIES.md not found: run in the Shorts folder")
    whole = read(path)
    chunks = re.split(r"(?m)^(?=# Stories)", whole)
    md, old = chunks[-1], "".join(chunks[:-1])
    print("newest list:", md.split("\n")[0])
    src = re.search(r"\*\*(?:Dekha gaya|Checked):\*\*(.*)", md)
    say(bool(src), "source line 'Dekha gaya' (Checked) is there", "trends.md section 5")
    for name in ("Studio", "channel", "YouTube search", "Trends", "Web"):      # the list may be in Roman Urdu or English
        if src:
            say(name.lower() in src.group(1).lower(), f"source named: {name}", "open it, or name it with the reason")
    d = re.search(r"(?:Taaza|Fresh) data \((\d{4}-\d\d-\d\d)", md)
    age = (datetime.date.today() - datetime.date.fromisoformat(d.group(1))).days if d else 99
    say(age <= 1, f"research is {age} day(s) old" if d else "research has a date", "collect it again")
    data = md[:md.find("\n### ")] if "\n### " in md else md
    hits = [r for r in re.findall(r"^\|.+\|$", data, re.M) if re.search(r"\d[\d.,]*\s*[kKmM]\b", r)]
    say(len(hits) >= 4, f"{len(hits)} topic rows with real numbers, want 4 or more")
    items = re.split(r"(?m)^(?=### \d+\. )", md)[1:]
    say(len(items) >= 5 or "--few" in sys.argv, f"{len(items)} stories, want 5 (--few when the user asked for fewer)")
    moral = true = 0
    for s in items:
        s = re.split(r"(?m)^## ", s)[0]
        head = s.split("\n")[0]
        n = re.match(r"### (\d+)", head).group(1)
        name = re.sub(r"[^\w\s'&,.!?-]", "", re.split(r"\s{2,}Score|Score", head)[0].split(". ", 1)[1]).strip()
        miss = [f for f in ("Kahani|Story", "Pehla jumla|First sentence", "Aakhri jumla|Last sentence", "Kyun chalegi|Why it can work", "Topic|Event",
                            "Abhi kya chal raha hai|What is running now", "Bheer|Crowd", "Sach|Truth") if not re.search(rf"\*\*(?:{f})", s)]
        say(not miss, f"story {n}: all fields" + (f", missing {', '.join(miss)}" if miss else ""))
        sc = re.search(r"Score (\d+)/16", head)
        say(bool(sc) and int(sc.group(1)) >= 12, f"story {n}: score {sc.group(1) if sc else 'missing'}, want 12 or more", "drop it, take the next candidate")
        say(len(name) <= 50, f"story {n}: title {len(name)} characters, want 50 or fewer")
        say(name.lower() not in "\n".join(re.findall(r"(?m)^### .*", old)).lower(), f"story {n}: title was not in an earlier list", "drop it, or say why it returns")
        if re.search(r"SACHI|TRUE", head):
            true += 1
            say(len(set(re.findall(r"https?://([^/\s)]+)", s))) >= 2, f"story {n}: two sources from different sites for a true story")
        moral += bool(re.search(r"\*\*(Sabaq|Lesson)", s))
        end = re.search(r"\*\*(?:Aakhri jumla|Last sentence).*", s)
        say(not re.search(r"moral (of|is)|we should|sabaq yeh", end.group(0) if end else "", re.I), f"story {n}: last line does not preach")
    if len(items) >= 5:
        say(moral > 0, f"{moral} moral stories, want 1 or more")
        say(true > 0, f"{true} true stories, want 1 or more", "find one; if none is good enough use --left with the reason")
    say("(best)" in md, "the best one is marked")
    w = len(plain(" ".join(b for _, b in lines(md))))
    say(150 <= w <= 240, f"script of the best one: {w} words, want 150-240")
    look("open every number, link and date in the list once more: does the page really say it?")
    look("crowd check done for every story; no plot, title or drawing taken from a hit")
    look("read each story as a stranger: clear in one second, no hole in the logic, twist not guessable from the title")
    look("shares of trends.md section 4: 3 on a hot topic, 1 on an event, 1 true, 1 moral")


def script():
    md = read("SCRIPT.md")
    rows = lines(md)
    w = len(plain(" ".join(b for _, b in rows)))
    say(150 <= w <= 240, f"{w} words, want 150-240", "cut or extend")
    t = re.findall(r"^\s*\d+[.)]\s*(.+)$", part(md, "Titles?"), re.M)
    say(len(t) == 5 and sum("(best)" in x for x in t) == 1, f"{len(t)} titles, one marked (best); want 5")
    for x in t:
        x = re.sub(r"\s*\(best\)|\*", "", x).strip()
        say(len(x) <= 50, f"title '{x}': {len(x)} characters, want 50 or fewer")
    who = {a.lower() for a, _ in rows}
    say(len(who) >= 2, f"{len(who)} speakers, want a narrator and at least one character")
    first = re.split(r"(?<=[.!?])\s", rows[0][1])[0] if rows else ""
    say(0 < len(plain(first)) <= 18, f"first sentence has {len(plain(first))} words, want 18 or fewer: {first}")
    last = rows[-1][1] if rows else ""
    say(not re.search(r"moral (of|is)|subscribe|follow for|we should", last, re.I), "last line has no 'moral of the story' and no 'subscribe'")
    facts = part(md, "Fact")
    say(len(facts) > 80, "fact check section is filled")
    fiction = bool(re.search(r"invented|not a true story|fiction", md, re.I))
    links = set(re.findall(r"https?://([^/\s)]+)", md))
    say(fiction or len(links) >= 2, "marked as invented" if fiction else f"true story with sources from {len(links)} sites, want 2 or more")
    say(not (fiction and re.search(r"true story", " ".join(t) + " ".join(b for _, b in rows), re.I)), "an invented story is not called true")
    look("each number, name, date and quote against the opened sources; invented: does the logic hold without an explanation?")
    look("every link between beats is 'but' or 'so'; the last line changes the first picture")
    look("words ElevenLabs may refuse or say wrongly; every sentence can be drawn")


def voice():
    import numpy as np
    md, W = read("SCRIPT.md"), load("words.json", {})
    words = W.get("words", [])
    import difflib
    want, got = plain(" ".join(b for _, b in lines(md))), plain(" ".join(x["text"] for x in words))
    m = difflib.SequenceMatcher(None, want, got, autojunk=False)
    diff = [f"script '{' '.join(want[a:b])}' voice '{' '.join(got[c:d])}'" for k, a, b, c, d in m.get_opcodes() if k != "equal"]
    say(not diff, "every word of the script is in the voice" if not diff else f"{len(diff)} difference(s): " + "; ".join(diff[:5]), "new take of that part, or correct the word list")
    a = sound("voiceover.mp3")
    dur = len(a) / 16000
    say(words[0]["start"] <= 0.6, f"first word at {words[0]['start']:.2f} s, want under 0.6")
    say(words[-1]["end"] <= dur + 0.3, f"voice ends at {words[-1]['end']:.1f} s in a file of {dur:.1f} s", "the end is cut off")
    back = [x["text"] for x, y in zip(words, words[1:]) if y["start"] < x["start"]]
    say(not back, "word times run forward" + (f", not at: {back[:4]}" if back else ""))
    import styles
    lo, hi = styles.current()["targets"]["words_per_minute"]
    wpm = len(words) / words[-1]["end"] * 60
    say(lo <= wpm <= hi, f"{wpm:.0f} words a minute, want {lo:g}-{hi:g}", "gap, then tempo down to 0.92")
    e, run, pauses = level(a), 0, []
    for i, x in enumerate(e):
        if x < -45:
            run += 1
        else:
            if run * 0.02 > 1.6:
                pauses.append(f"{(i - run) * 0.02:.1f} s ({run * 0.02:.1f} s long)")
            run = 0
    say(not pauses, "no silence over 1.6 s" + (f": {', '.join(pauses)}" if pauses else ""), "shorter gap in voice.json")
    say(float(np.abs(a).max()) < 0.999, f"no clipping, peak {np.abs(a).max():.2f}")
    V, t, lv = load("voice.json", {}).get("parts", []), 0.0, []
    for p in V:                                             # each part as it sits in the joined voice
        x = [q for q in load(p["words"], {}).get("words", [])]
        here = words[int(t):int(t) + len(x)]
        t += len(x)
        if here and here[-1]["end"] - here[0]["start"] > 1:
            s = a[int(here[0]["start"] * 16000):int(here[-1]["end"] * 16000)]
            lv.append((os.path.basename(p["file"]), speech_db(s)))
    if lv:
        mid = float(np.median([v for _, v in lv]))
        off = [f"{f} {v - mid:+.1f} dB" for f, v in lv if abs(v - mid) > 5]
        say(not off, f"{len(lv)} parts within 5 dB of each other" + (f", not: {', '.join(off)}" if off else ""), '"gain" of that part in voice.json')
    look("the right voice for each character, clearly different from the narrator; tone tags are not spoken")
    look("Claude cannot hear: ask the user to listen for wrong pronunciation, flat acting and odd breaths, and name the risky words with their seconds")


def sound_step():
    import numpy as np
    P = load("project.json", {})
    dur = P.get("duration", 0)
    mus = (P.get("music") or {}).get("file", "music.mp3")
    say(os.path.exists(mus), f"music file {mus}")
    if os.path.exists(mus):
        a = sound(mus)
        have = len(a) / 16000 - (P.get("music") or {}).get("skip", 0)
        say(have >= dur - 8, f"music {have:.0f} s for a video of {dur:.0f} s", "longer track, or loop a quiet part")
        e = level(a, ms=500)
        hole = int((e[:int(min(dur, have) * 2) - 8] < -50).sum())
        say(hole <= 4, f"music has {hole * 0.5:.1f} s of silence inside the video")
    shots = {s["n"] for s in P.get("shots", [])}
    fx = P.get("sfx", [])
    names = {x["name"] for x in fx}
    say(len(names) >= 8, f"{len(names)} different effects are used, want 8 or more")
    miss = sorted(n for n in names if not glob.glob(f"sfx/{glob.escape(n)}.*"))
    say(not miss, "every effect has its file" + (f", missing: {', '.join(miss)}" if miss else ""))
    wrong = []
    for x in fx:
        for v in [*(x["at"] if isinstance(x["at"], list) else [x["at"]]), *([x["until"]] if "until" in x else [])]:
            m = re.match(r"s(\d+)", str(v))
            if m and int(m.group(1)) not in shots or isinstance(v, (int, float)) and v > dur:
                wrong.append(f"{x['name']} {v}")
    say(not wrong, "every effect sits on a shot that exists" + (f", not: {', '.join(wrong[:6])}" if wrong else ""))
    for n in sorted(names - set(miss)):
        a = sound(glob.glob(f"sfx/{glob.escape(n)}.*")[0])
        e = level(a)
        top = float(e.max())
        if top < -45:
            say(False, f"effect {n} is almost silent", "make it again, once")
        points = [x for x in fx if x["name"] == n and "until" not in x]
        start = float(np.argmax(e > top - 20)) * 0.02
        if points and start > 0.35:
            look(f"effect {n} is loud only {start:.2f} s after its start: does it still hit with the picture? Else place it earlier")
    cover = sorted({int(m.group(1)) for x in fx for v in (x["at"] if isinstance(x["at"], list) else [x["at"]]) if (m := re.match(r"s(\d+)", str(v)))})
    say(len(cover) >= len(shots) * 0.5, f"effects start in {len(cover)} of {len(shots)} shots, want half or more")
    look("each effect matches what is on screen at that second; no comic sound in a sad moment")
    look("after the render: voice always in front, music gone before the last sentence; the user listens for balance")


def video(path, final):
    import imageio_ffmpeg
    r = subprocess.run([sys.executable, os.path.join(HERE, "audit.py"), path], capture_output=True, text=True, encoding="utf-8")
    print(r.stdout, r.stderr[-800:])
    for l in re.findall(r"^FIX\s+(.+)$", r.stdout, re.M):
        bad.append(l.split("   ")[0].strip())
    if r.returncode or "number(s) to fix" not in r.stdout:
        say(False, "audit.py ran to its end")
    weak = re.findall(r"^\s*(\d+) .*WEAK", r.stdout, re.M)
    say(not weak, "no weak shot" + (f", weak: {', '.join(weak)}" if weak else ""))
    e = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-i", path, "-vf", "blackdetect=d=0.15:pix_th=0.1", "-af", "silencedetect=n=-50dB:d=1.2",
                        "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    dark, quiet = re.findall(r"black_start:([\d.]+)", e), re.findall(r"silence_start: ([\d.]+)", e)
    say(not dark, "no black frames" + (f", at {', '.join(dark)} s" if dark else ""))
    say("Audio:" in e and not quiet, "sound runs through" + (f", silent at {', '.join(quiet)} s" if quiet else ""))
    say(not re.search(r"Error while decoding|corrupt", e), "the file plays without errors")
    if final:
        h, m, s = map(float, re.search(r"Duration: (\d+):(\d+):([\d.]+)", e).groups())
        end = load("words.json", {"words": [{"end": 0}]})["words"][-1]["end"]
        say(h * 3600 + m * 60 + s >= end, "the last word is not cut off")
    look("every _audit/sheetN.png with the table in audit.md, and the hands, faces and frame edges of each shot large")
    look("write AUDIT.md: what was wrong, what was fixed, what is left")


def pack():
    md = read("UPLOAD-PACK.md")
    t = re.findall(r"^\s*\d+[.)]\s*(.+)$", part(md, "Titles?"), re.M)
    say(len(t) == 5 and sum("(best)" in x for x in t) == 1, f"{len(t)} titles, one marked (best); want 5")
    for x in t:
        x = re.sub(r"\s*\(best\)|\*", "", x).strip()
        say(len(x) <= 50, f"title '{x}': {len(x)} characters, want 50 or fewer")
    best = next((re.sub(r"\s*\(best\)|\*", "", x).strip() for x in t if "(best)" in x), "")
    say(best == video_title(load("project.json", {})), f"best title is the video's title: {best}")
    say(len(part(md, "Thumbnail")) > 400 and "```" in part(md, "Thumbnail"), "complete thumbnail prompt in a code block")
    say("?" in part(md, "Pinned comment"), "pinned comment asks a question")
    src = part(md, "Sources")
    say(bool(src.strip()), "sources, or the note that the story is invented")
    say(not re.search(r"\bTODO\b|<[A-Z][^>\n]*>", md), "no unfinished places")
    look("each title is true to the script and does not give the ending away")


def thumbnail():
    from PIL import Image, ImageDraw
    f = thumb_file()
    im = Image.open(f).convert("RGB")
    w, h = im.size
    say(abs(w / h - 9 / 16) < 0.01 and h >= 1280, f"{w}x{h}, want 9:16 and at least 720x1280")
    say("```" in part(read("UPLOAD-PACK.md"), "Thumbnail"), "its prompt is in UPLOAD-PACK.md")
    g = im.convert("L").resize((90, 160))
    px = sorted(g.tobytes())
    span = px[int(len(px) * .95)] - px[int(len(px) * .05)]
    say(span >= 90, f"contrast {span} of 255, want 90 or more", "lighter face, darker background")
    os.makedirs("_audit", exist_ok=True)
    big = im.resize((540, 960))
    d = ImageDraw.Draw(big)
    for y in (0.12, 0.88):
        d.line([(0, 960 * y), (540, 960 * y)], fill=(255, 0, 0), width=3)
    d.line([(0, 720), (540, 720)], fill=(255, 200, 0), width=3)
    out = Image.new("RGB", (540 + 160, 960), (30, 30, 30))
    out.paste(big, (0, 0)), out.paste(im.resize((120, 213)), (560, 40))
    out.save("_audit/thumbnail-check.png")
    look("_audit/thumbnail-check.png: words and face between the red lines, nothing important under the yellow one, the small copy readable")
    look("spelling letter by letter, hands and fingers, same face and clothes as in the video, nothing the script does not support")


def seo():
    f = f"SEO-{base()}.md"
    r = subprocess.run([sys.executable, os.path.join(HERE, "seo_check.py"), f], capture_output=True, text=True, encoding="utf-8")
    print(re.sub(r"(?m)^FIX .*\n|^\d+ thing.*\n", "", r.stdout), r.stderr[-500:])
    out = [x for x in ("YouTube", "TikTok", "Instagram", "Facebook") if not re.search(rf"^## \d\. {x}", read(f), re.M)]
    for x in re.findall(r"^FIX\s+(.+)$", r.stdout, re.M):      # sites left out on purpose are not mistakes
        if not any(x.startswith(o) for o in out) and not (out and x.startswith("each platform has its own text")):
            say(False, x)
    say("YouTube" not in out, "the file has a YouTube part")
    if "YouTube title under" not in r.stdout:
        say(False, "seo_check.py ran to its end")
    if out:
        look(f"no part for {', '.join(out)}: right only if the user does not upload there")
    srt = read(f"{base()} - subtitles-en.srt")
    say(plain(re.sub(r"(?m)^\d+$|^.*-->.*$", "", srt)) == plain(" ".join(x["text"] for x in load("words.json", {"words": []})["words"])), "subtitles hold exactly the spoken words", "make_srt.py again")
    fiction = bool(re.search(r"invented|not a true story|fiction", read("SCRIPT.md"), re.I))
    yt = re.search(r"^## \d\. YouTube.*?(?=^## |\Z)", read(f), re.M | re.S)
    claims = re.findall(r"[^.\n]*(?:#TrueStory|based on a true story|(?<!not a )\btrue story\b)[^.\n]*", yt.group(0) if yt else "", re.I)
    claims = [c.strip()[:80] for c in claims if not re.search(r"\b(not|never|no|isn't|fiction)\b", c, re.I)]
    say(not (fiction and claims), "an invented story is not called true" + (f": {claims[:3]}" if fiction and claims else ""))
    look("each fact in the texts against SCRIPT.md; numbers only from pages opened today; the title is the same everywhere")


def dubs():
    dirs = sorted(d for d in glob.glob("dubs/*/") if not os.path.basename(d[:-1]).startswith("_"))
    say(bool(dirs), "a language folder is there")
    v = len(sound(base() + ".mp4", 8000)) / 8000
    for d in dirs:
        code = os.path.basename(d[:-1])
        got = {k: glob.glob(glob.escape(d) + f"* {k}") for k in ("Audio.mp3", "Subtitles.srt", "Title and Description.md")}
        miss = [k for k, x in got.items() if len(x) != 1]
        say(not miss, f"{code}: audio, subtitles and text" + (f", not exactly one: {', '.join(miss)}" if miss else ""))
        if got["Audio.mp3"]:
            a = sound(got["Audio.mp3"][0], 8000)
            say(abs(len(a) / 8000 - v) <= 0.5, f"{code}: {len(a) / 8000:.1f} s, the video has {v:.1f} s")
            import imageio_ffmpeg
            e = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-i", got["Audio.mp3"][0], "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True, errors="replace").stderr
            lu = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
            say(-16 <= lu <= -13, f"{code}: {lu} LUFS, want -16 to -13")
        if got["Subtitles.srt"]:
            sec = lambda s: sum(float(x.replace(",", ".")) * k for x, k in zip(s.split(":"), (3600, 60, 1)))
            cues = [(sec(a), sec(b)) for a, b in re.findall(r"([\d:,]+) --> ([\d:,]+)", read(got["Subtitles.srt"][0]))]
            say(bool(cues) and all(a < b for a, b in cues) and all(x[1] <= y[0] + 0.05 for x, y in zip(cues, cues[1:])) and cues[-1][1] <= v + 0.5, f"{code}: {len(cues)} subtitles in order and inside the video")
    look("no CHECK line left from dub.py or dub_voices.py; each speaker at the same loudness; the title keeps the meaning")
    look("the user listens: a speaker of the language hears wrong words, Claude does not")


def upload():
    P = [d for d in glob.glob("Drive-Upload/*/") if os.path.exists(d + "metadata.json")]
    say(len(P) == 1, "one package in Drive-Upload/")
    if not P:
        return
    M, b = load(P[0] + "metadata.json", {}), base()
    say(M.get("title", "") in read(f"SEO-{b}.md") and bool(M.get("title")), f"title is the one in the SEO file: {M.get('title')}")
    vids = glob.glob(P[0] + "*.mp4")
    say(len(vids) == 1 and os.path.getsize(vids[0]) == os.path.getsize(b + ".mp4"), "the video is the finished one, same size")
    for f in ("subtitles/en.srt",):
        say(os.path.exists(P[0] + f), f)
    for d in glob.glob("dubs/*/"):
        c = os.path.basename(d[:-1])
        if glob.glob(glob.escape(d) + "* Audio.mp3"):
            say(os.path.exists(f"{P[0]}audio/{c}.mp3"), f"audio for {c}")
    old = [s for s in STEPS[:-1] if state(s) != "ok" and any(f and os.path.exists(f) for f in watched(s)) and s != "test"]
    say(not old, "all earlier audits are valid" + (f", not: {', '.join(old)}" if old else ""), "audit these first")
    at = M.get("publishAt")
    if at:
        left = (datetime.datetime.fromisoformat(at) - datetime.datetime.now(datetime.timezone.utc)).total_seconds()
        say(left > 0, f"public time {at} is still to come", "upload_folder.py --at with a new time")
    look("UPLOAD-GUIDE.md: day and time as the user wants, playlist fits (an invented story not under 'True Stories'), thumbnail is the right one")


def main():
    a = sys.argv[1:]
    if not a or a[0] not in (*STEPS, "stories"):
        sys.exit(__doc__)
    step = a[0]
    val = lambda k: a[a.index(k) + 1] if k in a and a.index(k) + 1 < len(a) else ""
    if step != "stories":
        gone = [f or "the file" for f in watched(step) if not f or not os.path.exists(f)]
        if gone:
            sys.exit(f"STOP: {', '.join(gone)} missing, this step is not finished")
    print(f"AUDIT {step}")
    if step in ("test", "final"):
        video(watched(step)[0], step == "final")
    else:
        {"stories": stories, "script": script, "voice": voice, "sound": sound_step, "pack": pack, "thumbnail": thumbnail,
         "seo": seo, "dubs": dubs, "upload": upload}[step]()
    print(f"\n{len(bad)} to fix, {len(looks)} to look at")
    if "--ok" not in a:
        print("Fix every FIX line, do every LOOK line, then run this again with --ok \"what was looked at, what was fixed\"")
        sys.exit(bool(bad))
    note, left = val("--ok"), val("--left")
    if len(note) < 25:
        sys.exit("NOT RECORDED: write after --ok what was looked at and what was fixed")
    if bad and not left:
        sys.exit("NOT RECORDED: fix first: " + "; ".join(bad))
    when = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    if step == "stories":
        print(f"Recorded nowhere else, so put this line under the source line in STORIES.md:\n**Audit:** {when}, {note}" + (f" Baqi: {left}" if left else ""))
        return
    A = load("audits.json", {})
    A[step] = {"when": when, "looked": note, "left": left, "open": bad, "files": fingerprint(step)}
    with open("audits.json", "w", encoding="utf-8") as f:
        json.dump(A, f, indent=1, ensure_ascii=False)
    print(f"RECORDED {step}" + (f", tell the user what stays: {left}" if left else ""))


if __name__ == "__main__":
    main()

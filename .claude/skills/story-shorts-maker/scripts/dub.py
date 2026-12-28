"""Audio dub in another language for a finished video: only sound and subtitles, no new video. Run in the video folder.
  dub.py lines      writes dubs/lines-en.tsv: start <tab> seconds available <tab> English phrase
  dub.py build es   needs dubs/es/_work/ with lines.tsv (start <tab> translated phrase), voice.mp3 (one take) and
                    transcript.json ({"words": [...]} with times); writes the audio file and the subtitles into dubs/es/
  dub.py upload     checks all languages and writes dubs/DUBS-<Video name>.md, the file for the Claude Chrome extension
Every phrase is placed at the moment its English phrase starts, under the video's own music and effects."""
import difflib, glob, json, os, re, subprocess, sys, unicodedata
import numpy as np

NAMES = {"es": "Spanish", "de": "German", "fr": "French", "pt": "Portuguese (Brazil)", "ja": "Japanese", "hi": "Hindi",
         "it": "Italian", "ko": "Korean", "id": "Indonesian", "ar": "Arabic", "ru": "Russian", "pl": "Polish",
         "nl": "Dutch", "tr": "Turkish", "uk": "Ukrainian", "bn": "Bangla", "ur": "Urdu", "vi": "Vietnamese"}
GAP, FASTEST = 0.12, 1.12                        # pause between phrases; faster than this sounds rushed


def video_name():
    v = [f for f in glob.glob("*.mp4") if f not in ("TEST.mp4", "FINAL.mp4") and not f.startswith("PREVIEW")]
    if not v:
        sys.exit("no finished video with its proper name in this folder")
    return max(v, key=os.path.getmtime)[:-4]


def mixer():
    """The render script without its last line main(): gives its mix without rendering. Videos made before
    project.json have their own render.py."""
    own = not os.path.exists("project.json")
    path = "render.py" if own else os.path.join(os.path.dirname(os.path.abspath(__file__)), "render.py")
    src = open(path, encoding="utf-8").read().rstrip()
    if not src.endswith("\nmain()") or "def mix_audio" not in src:
        sys.exit(f"{path} has no separate mix_audio(): this older video needs its mix made by hand")
    argv, sys.argv = sys.argv, ["render.py"]
    ns = {"__name__": "mix"}
    exec(compile(src[:-len("main()")], path, "exec"), ns)
    sys.argv = argv
    return ns


def make_lines():
    words = [w for w in json.load(open("words.json", encoding="utf-8"))["words"] if w.get("type", "word") == "word"]
    rows, cur = [], []
    for w in words:
        cur.append(w)
        if w["text"].rstrip("\"'”’")[-1:] in tuple(".?!…:"):
            rows.append(cur)
            cur = []
    if cur:
        rows.append(cur)
    dur = mixer()["DUR"]
    os.makedirs("dubs", exist_ok=True)
    with open("dubs/lines-en.tsv", "w", encoding="utf-8") as f:
        for k, r in enumerate(rows):
            nxt = rows[k + 1][0]["start"] if k + 1 < len(rows) else dur - 0.45 + GAP
            f.write(f"{r[0]['start']:.2f}\t{nxt - GAP - r[0]['start']:.1f}\t{' '.join(x['text'] for x in r)}\n")
    print(f"dubs/lines-en.tsv: {len(rows)} phrases")


def letters(s):                                  # Mn/Mc: vowel signs of Hindi and others
    return "".join(c for c in unicodedata.normalize("NFKC", s.lower()) if c.isalnum() or unicodedata.category(c) in ("Mn", "Mc"))


def phrase_times(lines, words):
    """Match by characters, because numbers and Japanese words are split differently in a transcript."""
    heard, owner, want, line = "", [], "", []
    for i, w in enumerate(words):
        heard += letters(w["text"])
        owner += [i] * len(letters(w["text"]))
    for k, (_, s) in enumerate(lines):
        want += letters(s)
        line += [k] * len(letters(s))
    m, hit = difflib.SequenceMatcher(None, want, heard, autojunk=False), {}
    for a, b, n in m.get_matching_blocks():
        for j in range(n):
            hit.setdefault(line[a + j], []).append(owner[b + j])
    print(f"script and transcript agree {m.ratio():.0%}" + ("" if m.ratio() > 0.93 else "   CHECK: words changed or wrong take"))
    lost = [lines[k][1] for k in range(len(lines)) if k not in hit]
    if lost:
        sys.exit(f"not found in the voice: {lost}")
    return [(words[min(v)]["start"], words[max(v)]["end"]) for _, v in sorted(hit.items())]


def stamp(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def build(lang):
    if lang not in NAMES:
        sys.exit(f"add {lang!r} to NAMES in dub.py")
    R = mixer()
    SR, DUR, FF, load = R["SR"], R["DUR"], R["FF"], R["load"]
    d, w, base = f"dubs/{lang}", f"dubs/{lang}/_work", f"dubs/{lang}/{video_name()} - {NAMES[lang]}"
    rows = [l.rstrip("\n").split("\t") for l in open(f"{w}/lines.tsv", encoding="utf-8") if l.strip()]
    lines = [(float(r[0]), r[-1]) for r in rows]
    words, tag = [], False                       # leave out tone tags like [calm, serious tone]
    for x in json.load(open(f"{w}/transcript.json", encoding="utf-8"))["words"]:
        tag = tag or "[" in x["text"]
        if not tag and x.get("type", "word") == "word" and letters(x["text"]):
            words.append(x)
        if "]" in x["text"]:
            tag = False
    seg = phrase_times(lines, words)
    v = load(f"{w}/voice.mp3")
    k = int(0.02 * SR)
    level = np.sqrt(np.convolve((v ** 2).mean(1), np.ones(k) / k, "same") + 1e-12)
    quiet = level.max() * 10 ** (-38 / 20)

    cuts = [0]                                   # word times can be 0.1 s off: cut in the middle of the real pause
    for (_, e), (s, _) in zip(seg, seg[1:]):
        i, j = max(cuts[-1] + 1, int((e - 0.35) * SR)), int((s + 0.15) * SR)
        low = np.concatenate([[False], level[i:j] <= max(quiet, level[i:j].min() * 1.5), [False]])
        edge = np.flatnonzero(low[1:] != low[:-1]).reshape(-1, 2)
        a, b = edge[np.argmax(edge[:, 1] - edge[:, 0])]
        cuts.append(i + (a + b) // 2)
        if level[cuts[-1]] > level.max() * 10 ** (-35 / 20):
            print(f"  CHECK: no real pause at {cuts[-1] / SR:.2f}s of voice.mp3, a word may be cut")
    cuts.append(len(v))

    out, cues, prev = np.zeros((int(DUR * SR), 2), np.float32), [], -GAP
    for n, (at, text) in enumerate(lines):
        on = np.flatnonzero(level[cuts[n]:cuts[n + 1]] > quiet)
        x = v[max(cuts[n], cuts[n] + on[0] - int(0.03 * SR)):min(cuts[n + 1], cuts[n] + on[-1] + int(0.06 * SR))].copy()
        start = max(at, prev + GAP)
        room = (lines[n + 1][0] if n + 1 < len(lines) else DUR - 0.45 + GAP) - GAP - start
        speed = min(FASTEST, max(1.0, len(x) / SR / max(0.3, room)))
        if speed > 1.005:
            raw = subprocess.run([FF, "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af",
                                  f"atempo={speed:.4f}", "-f", "f32le", "-"], input=x.tobytes(), capture_output=True, check=True).stdout
            x = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
        r = int(0.008 * SR)
        x[:r] *= np.linspace(0, 1, r)[:, None]
        x[-r:] *= np.linspace(1, 0, r)[:, None]
        i = int(start * SR)
        x = x[:len(out) - i]
        out[i:i + len(x)] += x
        prev = start + len(x) / SR
        cues.append((start, prev, text))
        note = "   CHECK: too late, shorten this or the phrases before it" if start - at > 0.4 else ""
        print(f"{start:6.2f}-{prev:6.2f}  late {start - at:4.2f}  speed {speed:4.2f}  {text}{note}")
    if prev > DUR - 0.2:
        sys.exit("the voice runs past the end of the video: shorten the last phrases")

    R["load"] = lambda p: out if p == "voiceover.mp3" else load(p)
    R["mix_audio"]()
    subprocess.run([FF, "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "_mix.f32", "-af",
                    "loudnorm=I=-14:TP=-1.8:LRA=9,apad", "-ar", "48000", "-b:a", "256k", "-t", str(DUR), f"{base} Audio.mp3"], check=True)
    os.remove("_mix.f32")
    with open(f"{base} Subtitles.srt", "w", encoding="utf-8") as f:
        for n, (a, b, text) in enumerate(cues):
            b = min(b + 0.25, cues[n + 1][0]) if n + 1 < len(cues) else b + 0.25
            f.write(f"{n + 1}\n{stamp(a)} --> {stamp(b)}\n{text}\n\n")
    r = subprocess.run([FF, "-hide_banner", "-nostats", "-i", f"{base} Audio.mp3", "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r).groups()
    length = int(h) * 3600 + int(m) * 60 + float(s)
    loud, peak = re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1], re.findall(r"Peak:\s+(-?[\d.]+)", r)[-1]
    print(f"OK {base} Audio.mp3  {length:.2f}s (video {DUR}s)  loudness {loud} LUFS  peak {peak} dB")


STUDIO = {"es": "Spanish (Latin America) (if it is not in the list, choose Spanish)",
          "pt": "Portuguese (Brazil) (if it is not in the list, choose Portuguese)"}


def seconds(path):
    import imageio_ffmpeg
    r = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-hide_banner", "-i", path], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r).groups()
    return int(h) * 3600 + int(m) * 60 + float(s)


def upload_file():
    name, bad, langs = video_name(), [], []
    dur = seconds(f"{name}.mp4")
    order = ["es", "pt", "de", "fr", "ja", "hi"] + [c for c in NAMES if c not in ("es", "pt", "de", "fr", "ja", "hi")]
    for c in [c for c in order if os.path.isdir(f"dubs/{c}")]:
        base = f"dubs/{c}/{name} - {NAMES[c]}"
        lost = [e for e in (" Audio.mp3", " Subtitles.srt", " Title and Description.md") if not os.path.exists(base + e)]
        if lost:
            bad.append(f"{NAMES[c]}: missing {lost}")
            continue
        blocks = re.findall(r"```\n(.*?)\n```", open(f"{base} Title and Description.md", encoding="utf-8").read(), re.S)
        if len(blocks) != 2:
            bad.append(f"{NAMES[c]}: needs two code blocks, title and description")
            continue
        if len(blocks[0]) > 100 or len(blocks[1]) > 5000:
            bad.append(f"{NAMES[c]}: title over 100 or description over 5000 characters")
        if abs(seconds(f"{base} Audio.mp3") - dur) > 1:
            bad.append(f"{NAMES[c]}: audio is not as long as the video")
        srt = open(f"{base} Subtitles.srt", encoding="utf-8-sig").read().split("\n")
        langs.append((c, NAMES[c], *blocks, srt[1].split(",")[0], srt[2]))
    if bad or not langs:
        sys.exit("CHECK, no file written:\n" + "\n".join(bad or ["no languages in dubs/"]))
    n = re.search(r"Video-(\d+)", os.getcwd())
    words = [f"`{x[1].split(' (')[0]}`" for x in langs]
    here = os.path.dirname(os.path.abspath(__file__))
    how = open(os.path.join(here, "..", "references", "dub-upload-instructions.md"), encoding="utf-8").read()
    how = how.replace("{{VIDEO}}", name).replace("{{WORDS}}", " or ".join([", ".join(words[:-1]), words[-1]] if words[1:] else words))
    o = f"""# DUBS: {name}

**Video:** {f'Video {n[1]} · ' if n else ''}`{name}.mp4` · {int(dur) // 60}:{int(dur) % 60:02d} · {len(langs)} language{'s' if langs[1:] else ''}

**Aap ke liye (Roman Urdu)**
1. Video pehle se YouTube par upload honi chahiye. Computer par Chrome mein https://studio.youtube.com kholein.
2. Claude ka panel kholein, **ye file attach karein** aur zuban ka naam likhein: {words[0]}. Ya sab ke liye likhein: `All`.
3. Claude title aur description khud lagayega. **Audio aur subtitles ki file aap chunenge**, jab Claude ruk kar file ka naam bataye. File chun kar `done` likhein.
4. Claude Publish se pehle rukega. Dekh lein, phir `yes` likhein.

Sirf wo files chunein jin ke naam mein **Audio** ya **Subtitles** likha hai. Baqi files (`_work`, `voice.mp3`, `PREVIEW`) upload **nahi** karni.

---

{how.rstrip()}
"""
    for i, (c, lang, title, text, at, first) in enumerate(langs, 1):
        o += f"""
## {i}. {lang}
**Language in YouTube Studio:** {STUDIO.get(c, lang)}

**Title**
```
{title}
```
**Description**
```
{text}
```

| File I choose | Folder `dubs/{c}` |
|---|---|
| Dub | `{name} - {lang} Audio.mp3` |
| Subtitles | `{name} - {lang} Subtitles.srt` |
| First subtitle | {at} · {first} |

---
"""
    o += "\n## Checklist\n| Language | Title and description | Audio | Subtitles | Published |\n|---|---|---|---|---|\n"
    o += "".join(f"| {x[1]} | ☐ | ☐ | ☐ | ☐ |\n" for x in langs)
    with open(f"dubs/DUBS-{name}.md", "w", encoding="utf-8") as f:
        f.write(o)
    print(f"OK dubs/DUBS-{name}.md  {len(langs)} languages: {', '.join(x[1] for x in langs)}")


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] == "lines":
        make_lines()
    elif len(sys.argv) == 3 and sys.argv[1] == "build":
        build(sys.argv[2])
    elif len(sys.argv) == 2 and sys.argv[1] == "upload":
        upload_file()
    else:
        sys.exit(__doc__)

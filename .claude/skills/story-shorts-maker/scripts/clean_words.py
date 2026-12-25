"""Turn an ElevenLabs transcript into words.json for the chosen voiceover take.

  python clean_words.py voiceover.mp3 transcript_words.json words.json            transcript IS the chosen take
  python clean_words.py voiceover.mp3 transcript_words.json words.json --snap     transcript is ANOTHER take of the
                                                                                  same script: re-time it to the
                                                                                  pauses in voiceover.mp3
Always drops [tone tags] that leak into the transcript, then prints every phrase with its times."""
import json, subprocess, sys
import numpy as np
import imageio_ffmpeg

args = [a for a in sys.argv[1:] if not a.startswith("--")]
if len(args) != 3:
    sys.exit(__doc__)
vo, src, out = args
snap = "--snap" in sys.argv

raw = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-v", "error", "-i", vo, "-f", "s16le", "-ac", "1",
                      "-ar", "16000", "-"], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.int16).astype(float) / 32768
dur = len(a) / 16000
n = len(a) // 160
db = 20 * np.log10(np.sqrt((a[:n * 160].reshape(n, 160) ** 2).mean(1)) + 1e-9)   # 10 ms frames
loud = np.where(db > -40)[0]
s0, s1 = loud[0] / 100, (loud[-1] + 1) / 100

data = json.load(open(src, encoding="utf-8"))
W, in_tag = [], False
for w in data["words"] if isinstance(data, dict) else data:
    t = w["text"].strip()
    if not t or w.get("type", "word") != "word":
        continue
    if t.startswith("["):
        in_tag = True
    if not in_tag:
        W.append({"text": t, "type": "word", "start": w["start"], "end": w["end"]})
    if "]" in t:
        in_tag = False
if not W:
    sys.exit("no words found in the transcript")

if snap:
    gaps, s = [], None
    for i, quiet in enumerate(db < -40):
        if quiet and s is None:
            s = i
        if not quiet and s is not None:
            if i - s >= 10:
                gaps.append((s / 100, i / 100))
            s = None
    gaps = [g for g in gaps if g[0] > s0 + 0.1 and g[1] < s1 - 0.1]
    t0, t1 = W[0]["start"], W[-1]["end"]
    ex = lambda t: s0 + (t - t0) * (s1 - s0) / (t1 - t0)
    bounds = [i for i, w in enumerate(W[:-1]) if w["text"][-1] in ".,…?:!"]
    hit, used = {}, -1
    for i in bounds:
        e = (ex(W[i]["end"]) + ex(W[i + 1]["start"])) / 2
        best = min(((abs((g[0] + g[1]) / 2 - e), gi) for gi, g in enumerate(gaps) if gi > used), default=None)
        if best and best[0] < 0.7:
            used = best[1]
            hit[i] = gaps[used]
    starts, ends = {0: s0}, {len(W) - 1: s1}
    for i, (ga, gb) in hit.items():
        ends[i] = ga
        starts[i + 1] = gb
    keys, res = sorted(starts), []
    for k, st in enumerate(keys):
        en = keys[k + 1] - 1 if k + 1 < len(keys) else len(W) - 1
        T0, T1, ta, tb = W[st]["start"], W[en]["end"], starts[st], ends[en]
        f = lambda t: round(ta + (t - T0) * (tb - ta) / max(T1 - T0, 1e-6), 3)
        res += [{**w, "start": f(w["start"]), "end": f(w["end"])} for w in W[st:en + 1]]
    W = res
    print(f"snapped {len(hit)} of {len(bounds)} phrase ends to pauses")
elif abs(W[-1]["end"] - s1) > 0.4 or abs(W[0]["start"] - s0) > 0.4:
    print(f"WARNING: transcript runs {W[0]['start']:.2f}-{W[-1]['end']:.2f}s but the speech in {vo} runs "
          f"{s0:.2f}-{s1:.2f}s. This is probably another take: rerun with --snap.")

json.dump({"words": W, "duration": round(dur, 3), "snapped": snap}, open(out, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(f"{len(W)} words, speech {s0:.2f}-{s1:.2f}s, file {dur:.2f}s\n")
line = []
for w in W:
    line.append(w)
    if w["text"][-1] in ".?!…:," or w is W[-1]:
        print(f"{line[0]['start']:6.2f}-{w['end']:6.2f}  " + " ".join(x["text"] for x in line))
        line = []

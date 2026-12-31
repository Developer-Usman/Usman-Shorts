"""Audio dub spoken by SEVERAL voices (narrator + characters), for YouTube Languages: sound and subtitles only. Run in the video folder.
  dub_voices.py split ur   finds each phrase in a voice part from its pauses (needs no word times), writes cuts.json
  dub_voices.py build ur   puts every phrase on its scene, under the video's own music and effects, and writes
                           dubs/ur/<Video name> - Urdu Audio.mp3 and - Urdu Subtitles.srt
Needs in dubs/ur/_work/:
  lines.tsv        start <tab> latest end <tab> voice part <tab> phrase        (| in the phrase = next subtitle, # = comment)
  gain.json        optional, dB per voice part, when one voice measures louder than the others: {"2": -2.5}
  0.mp3 1.mp3 ...  one file per voice part, one take, phrases in the order of lines.tsv; 0 is the narrator
One voice with word times: use dub.py instead."""
import json, os, re, subprocess, sys
import numpy as np
from dub import NAMES, mixer, video_name

MAX_SPEED, WARN_SPEED = 1.38, 1.20


def read_lines(work):
    rows = []
    for n, r in enumerate(open(work + "lines.tsv", encoding="utf-8").read().splitlines(), 1):
        if not r.strip() or r.startswith("#"):
            continue
        c = r.split("\t")
        if len(c) != 4:
            sys.exit(f"lines.tsv line {n}: needs 4 columns separated by tabs, has {len(c)}")
        rows.append((float(c[0]), float(c[1]), int(c[2]), c[3].strip()))
        if rows[-1][1] <= rows[-1][0]:
            sys.exit(f"lines.tsv line {n}: the end is not after the start")
    return rows


def split(ff, work, rows):
    """Phrase borders: the pauses whose positions fit the expected share of syllables best (dynamic programming)."""
    cuts = {}
    for part in sorted({r[2] for r in rows}):
        ph = [r[3].replace("|", "") for r in rows if r[2] == part]
        if len(ph) == 1:
            cuts[part] = [0, 1e6]
            continue
        log = subprocess.run([ff, "-hide_banner", "-i", f"{work}{part}.mp3", "-af", "silencedetect=n=-38dB:d=0.07", "-f", "null", "-"],
                             capture_output=True, text=True).stderr
        h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", log).groups()
        dur = int(h) * 3600 + int(m) * 60 + float(s)
        a = [float(x) for x in re.findall(r"silence_start: ([\d.-]+)", log)]
        b = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)] + [dur]
        quiet = list(zip(a, b))
        st = quiet[0][1] if quiet and quiet[0][0] < .1 else 0
        end = quiet[-1][0] if quiet and quiet[-1][1] > dur - .1 else dur
        gaps = [(x, y) for x, y in quiet if x > st + .2 and y < end - .05]
        syl = [max(1, len(re.findall(r"[aeiou]+", p.lower()))) + .6 * p.count(",") for p in ph]
        n, G = len(ph), len(gaps)
        if G < n - 1:
            sys.exit(f"part {part}: {n} phrases but only {G} pauses; join phrases in lines.tsv")
        rate = (end - st - sum(y - x for x, y in gaps)) / sum(syl)
        speech = lambda p, q: (q - p) - sum(max(0, min(q, y) - max(p, x)) for x, y in gaps)
        cost = lambda d, w: ((d - w) / (.12 + .25 * w)) ** 2
        pos, INF = [(st, st)] + gaps, 1e9
        D, B = [[INF] * (G + 1) for _ in range(n + 1)], {}
        D[0][0] = 0
        for i in range(1, n):
            for g in range(1, G + 1):
                for k in range(i - 1, g):
                    if D[i - 1][k] < INF:
                        c = D[i - 1][k] + cost(speech(pos[k][1], pos[g][0]), syl[i - 1] * rate) - min(.6, pos[g][1] - pos[g][0]) * 3
                        if c < D[i][g]:
                            D[i][g], B[i, g] = c, k
        last = min(range(1, G + 1), key=lambda k: D[n - 1][k] + cost(speech(pos[k][1], end), syl[-1] * rate))
        c = [last]
        for i in range(n - 1, 1, -1):
            c.append(B[i, c[-1]])
        c = c[::-1]
        E = [0] + [(pos[g][0] + pos[g][1]) / 2 for g in c] + [1e6]
        cuts[part] = E
        print(f"part {part}: {n} phrases, {G} pauses")
        for i, p in enumerate(ph):
            x, y = E[i], min(E[i + 1], end)
            d, w = speech(x, y), syl[i] * rate
            print(f"  {x:6.2f}-{y:6.2f}  speech {d:.2f} expected {w:.2f}{'  CHECK' if abs(d - w) > .35 * w + .25 else ''}  {p}")
    json.dump(cuts, open(work + "cuts.json", "w"))


def db(x):
    return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9) if len(x) else -99


def build(code, work, rows):
    ns = mixer()
    SR, DUR, FF, load = ns["SR"], ns["DUR"], ns["FF"], ns["load"]
    cuts = {int(k): v for k, v in json.load(open(work + "cuts.json")).items()}
    for p in cuts:
        if len(cuts[p]) != sum(r[2] == p for r in rows) + 1:
            sys.exit("lines.tsv has changed since the split: run split again")
    gain = json.load(open(work + "gain.json")) if os.path.exists(work + "gain.json") else {}
    au = {}
    for p in cuts:                                                    # all voices equally loud
        x = load(f"{work}{p}.mp3").mean(1)
        au[p] = x * .1 / np.sqrt((x[np.abs(x) > .01] ** 2).mean())

    def quietest(x, t):
        if t <= 0:
            return 0
        if t >= len(x) / SR - .1:
            return len(x) / SR
        c, k = np.arange(t - .16, t + .16, .004), int(.01 * SR)
        return c[int(np.argmin([db(x[max(0, int(i * SR) - k):int(i * SR) + k]) for i in c]))]

    level = lambda y, k: np.sqrt((y[:len(y) // k * k].reshape(-1, k) ** 2).mean(1))
    out, cues, seen, k = np.zeros((int(DUR * SR), 2), "f4"), [], {}, SR // 100
    for n, (t0, t1, p, txt) in enumerate(rows):
        i, x = seen.get(p, 0), au[p]
        seen[p] = i + 1
        y = x[int(quietest(x, cuts[p][i]) * SR):int(quietest(x, cuts[p][i + 1]) * SR)]
        on = np.flatnonzero(level(y, k) > 10 ** (-46 / 20))
        y = y[max(0, on[0] * k - int(.02 * SR)):(on[-1] + 1) * k + int(.05 * SR)]
        y = y * 10 ** (min(8, max(0, -22 - db(y))) / 20)              # lift the softest lines
        y = y * 10 ** (gain.get(str(p), 0) / 20)
        if len(y) / SR / (t1 - t0) > 1.08:                            # too long: shorten its pauses before speeding it up
            keep, run = [], 0
            for w, q in enumerate(level(y, k) < 10 ** (-42 / 20)):
                run = run + 1 if q else 0
                if run <= 11:
                    keep.append(y[w * k:(w + 1) * k])
            y = np.concatenate(keep)
        sp = max(1.0, min(MAX_SPEED, len(y) / SR / (t1 - t0)))
        y = np.frombuffer(subprocess.run([FF, "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", f"atempo={sp:.4f}",
                                          "-f", "f32le", "-"], input=y.astype("f4").tobytes(), capture_output=True, check=True).stdout, "f4").copy()
        h = int(.008 * SR)
        y[:h] *= np.linspace(0, 1, h)
        y[-h:] *= np.linspace(1, 0, h)
        a = int(t0 * SR)
        y = y[:len(out) - a]
        out[a:a + len(y)] += y[:, None]
        end, nxt = t0 + len(y) / SR, rows[n + 1][0] if n + 1 < len(rows) else DUR
        cues.append((t0, end, txt))
        note = (f"  CHECK overlap {end - nxt:.2f}" if end > nxt + .005 else "") + ("  CHECK fast" if sp > WARN_SPEED else "")
        print(f"{t0:6.2f}-{end:6.2f}  speed {sp:.2f}{note}  {txt}")
    out = np.clip(out, -.97, .97)
    ns["load"] = lambda f: out if f == "voiceover.mp3" else load(f)
    ns["mix_audio"]()
    base = f"dubs/{code}/{video_name()} - {NAMES.get(code, code)}"
    subprocess.run([FF, "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "_mix.f32", "-af", "loudnorm=I=-14:TP=-1.8:LRA=9,apad",
                    "-ar", "48000", "-b:a", "256k", "-t", str(DUR), base + " Audio.mp3"], check=True)
    os.remove("_mix.f32")
    subs = []
    for a, b, s in cues:                                              # share the time by length of text
        q = s.split("|")
        t, total = a, sum(len(x) for x in q)
        for x in q:
            u = t + (b - a) * len(x) / total
            subs.append([t, u, x.strip()])
            t = u
    for a, b in zip(subs, subs[1:]):
        a[1] = min(a[1] + .25, b[0] - .01)
    subs[-1][1] = min(DUR, subs[-1][1] + .4)
    T = lambda x: "%02d:%02d:%02d,%03d" % (x // 3600, x // 60 % 60, x % 60, round(x % 1 * 1000) % 1000)
    open(base + " Subtitles.srt", "w", encoding="utf-8").write(
        "\n".join(f"{i}\n{T(a)} --> {T(b)}\n{s}\n" for i, (a, b, s) in enumerate(subs, 1)))
    print("written:", base + " Audio.mp3 and Subtitles.srt")


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("split", "build"):
        sys.exit(__doc__)
    code, work = sys.argv[2], f"dubs/{sys.argv[2]}/_work/"
    rows = read_lines(work)
    if sys.argv[1] == "split":
        import imageio_ffmpeg
        split(imageio_ffmpeg.get_ffmpeg_exe(), work, rows)
    else:
        build(code, work, rows)

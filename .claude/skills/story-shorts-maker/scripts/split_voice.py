"""Cut one voice part inside its pauses, so join_voice.py can set the length of those pauses.
Run in the video folder:   python split_voice.py 03 17.28          -> voice/03a.mp3+.json, voice/03b.mp3+.json
                           python split_voice.py 07 2.85 15.55     -> 07a, 07b, 07c
Needs voice/NN.mp3 and voice/NN.json (from clean_words.py). The numbers are seconds inside a pause. The original stays.
Then list the new parts in voice.json, each with its own "gap"."""
import json, subprocess, sys
import numpy as np
import imageio_ffmpeg

if len(sys.argv) < 3:
    sys.exit(__doc__)
n, points = sys.argv[1], sorted(float(x) for x in sys.argv[2:])
words = json.load(open(f"voice/{n}.json", encoding="utf-8"))["words"]
FF = imageio_ffmpeg.get_ffmpeg_exe()
a = np.frombuffer(subprocess.run([FF, "-v", "error", "-i", f"voice/{n}.mp3", "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                                 capture_output=True, check=True).stdout, np.float32)
for p in points:                     # judged from the sound: the word times often run on into the pause
    near = a[max(int((p - 0.03) * 16000), 0):int((p + 0.03) * 16000)]
    if not len(near) or 20 * np.log10(np.sqrt((near ** 2).mean()) + 1e-9) > -40:
        sys.exit(f"STOP: at {p}s there is speech or the file has ended. Pick a time inside a pause.")
edges = [0.0] + points + [float("inf")]
for k, (a, b) in enumerate(zip(edges, edges[1:])):
    part = [{**w, "start": round(max(w["start"] - a, 0), 3), "end": round(min(w["end"], b) - a, 3)}
            for w in words if a <= (w["start"] + w["end"]) / 2 < b]
    if not part:
        sys.exit(f"STOP: no words between {a}s and {b}s")
    name = f"voice/{n}{chr(97 + k)}"
    trim = f"atrim=start={a}" + ("" if b == float("inf") else f":end={b}")
    subprocess.run([FF, "-y", "-v", "error", "-i", f"voice/{n}.mp3", "-af",
                    trim + ",asetpts=PTS-STARTPTS", "-b:a", "192k", name + ".mp3"], check=True)
    json.dump({"words": part}, open(name + ".json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(f"{name}  {len(part)} words: {part[0]['text']} ... {part[-1]['text']}")

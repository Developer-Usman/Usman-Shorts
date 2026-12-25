"""Build one voiceover from a narrator and character voices.  python join_voice.py voice.json

voice.json:  {"tempo": 1.0, "parts": [
   {"file": "voice/01.mp3", "words": "voice/01.json", "gap": 0.35},     gap = silence AFTER this part
   {"file": "voice/02.mp3", "words": "voice/02.json", "gap": 0.5, "tempo": 1.0, "gain": 0}]}
Each words file is the output of clean_words.py for that part. Writes voiceover.mp3 and words.json.
tempo 0.92 slows the speech without changing the pitch."""
import json, subprocess, sys
import numpy as np
import imageio_ffmpeg

FF, SR = imageio_ffmpeg.get_ffmpeg_exe(), 44100
V = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "voice.json", encoding="utf-8"))
out, words, t = [], [], 0.0
for p in V["parts"]:
    tempo = p.get("tempo", V.get("tempo", 1.0))
    a = np.frombuffer(subprocess.run([FF, "-v", "error", "-i", p["file"], "-af", f"atempo={tempo}", "-f", "f32le",
                                      "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout,
                      np.float32).copy()
    w = [x for x in json.load(open(p["words"], encoding="utf-8"))["words"]]
    # trim the silence at both ends, judged from the sound itself
    k = SR // 100
    e = 20 * np.log10(np.sqrt((a[:len(a) // k * k].reshape(-1, k) ** 2).mean(1)) + 1e-9)
    loud = np.where(e > -45)[0]
    i, j = max(loud[0] * k - int(0.03 * SR), 0), min((loud[-1] + 1) * k + int(0.08 * SR), len(a))
    a = a[i:j]
    speech = np.sqrt((a[np.abs(a) > 0.01] ** 2).mean())
    a *= 10 ** ((-20 + p.get("gain", 0)) / 20) / speech          # all voices at the same loudness
    a *= min(1, 0.95 / np.abs(a).max())
    for x in w:
        words.append({"text": x["text"], "type": "word", "start": round(t + x["start"] / tempo - i / SR, 3),
                      "end": round(t + x["end"] / tempo - i / SR, 3)})
    gap = int(p.get("gap", 0.35) * SR)
    out += [a, np.zeros(gap, np.float32)]
    t += (len(a) + gap) / SR
x = np.concatenate(out).astype(np.float32)
subprocess.run([FF, "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "192k",
                "voiceover.mp3"], input=x.tobytes(), check=True)
json.dump({"words": words, "duration": round(len(x) / SR, 3)}, open("words.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(f"{len(V['parts'])} parts, {len(x) / SR:.1f}s, {len(words)} words, {len(words) / words[-1]['end'] * 60:.0f} words/min")

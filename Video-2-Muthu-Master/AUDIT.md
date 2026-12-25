# Audit (2026-12-26)

Levels aur timing naape gaye hain, awaz kaan se nahi suni gayi. Pehle render ke baad 4 shots theek kiye: 15 (mardon ke saaye alag nazar aate hain), 34 (muskurahat), 46 (card bara, ungli hilti hai), 49 (palak ka waqt). Chaaron sheets pehle render mein dekhi gayin; doosre render mein badle hue shots 15, 46, 49 sheets par aur 34 alag frames mein.

Mix: voice -19.8, music -29.9, effects -28.6 dB. Har awaz ke hisse ki loudness -13.8 se -16.0 LUFS (sab se dheemi: boorhi Muthu).
Urdu audio: `_work/dub_ur.py`, zyada se zyada raftaar 1.23, koi jumla doosre par nahi charhta.

```
AUDIT The Man Who Was Her Mother.mp4  1080x1920  84.4s  style ahtyshamafzal-old-paper-cartoon
PASS  movement            49.49   want 40 to 80
PASS  % nearly still      19.76   want under 35
PASS  hard cuts/min       19.91   want 15 to 45
PASS  colour strength      0.50   want 0.45 to 0.65
PASS  brightness           0.54   want 0.45 to 0.65
PASS  frame rate          24.00   want 23.9 to 24.1
PASS  words per minute   160.13   want 130 to 200
PASS  loudness LUFS      -14.80   want -16 to -13
PASS  true peak dB        -0.80   want under -0.1
PASS  bass hits/min       19.20   want 14 to 40
PASS  first word at        0.04   want under 0.6
PASS  length s            84.38   want 60 to 105
PASS  shots               50.00   want 30 to 60

shot  length  movement  %still  longest still
   1    2.5s        62       0       0.0s     
   2    1.8s        70       0       0.0s     
   3    1.3s        41      28       0.1s     
   4    2.3s        46      23       0.1s     
   5    1.5s        65       0       0.0s     
   6    1.8s        46       0       0.0s     
   7    1.8s        40      30       0.1s     
   8    2.0s        63       0       0.0s     
   9    2.1s        28      58       0.1s     
  10    2.4s        40      34       0.1s     
  11    1.3s        34      12       0.0s     
  12    1.0s        57       0       0.0s     
  13    0.8s       139       0       0.0s     
  14    0.9s        50       0       0.0s     
  15    2.5s        30      50       0.2s     
  16    1.1s        33      33       0.1s     
  17    1.6s        37      34       0.1s     
  18    2.1s        26      68       0.1s     
  19    1.4s        58      15       0.1s     
  20    1.8s        38      35       0.1s     
  21    1.4s       137       0       0.0s     
  22    0.9s        73       0       0.0s     
  23    2.3s        80       4       0.0s     
  24    1.2s        80       4       0.0s     
  25    1.0s        61       0       0.0s     
  26    1.6s       156       0       0.0s     
  27    2.6s        43       0       0.0s     
  28    1.0s        37      21       0.1s     
  29    0.8s        58       0       0.0s     
  30    0.7s        71       0       0.0s     
  31    0.8s       125       0       0.0s     
  32    1.5s        46       0       0.0s     
  33    1.1s        37      24       0.0s     
  34    1.2s        63       0       0.0s     
  35    2.4s        41      37       0.1s     
  36    1.8s        39       8       0.1s     
  37    1.2s        39       9       0.0s     
  38    1.6s        54      19       0.1s     
  39    1.4s        54       3       0.0s     
  40    2.9s        64       8       0.0s     
  41    2.6s        36      37       0.1s     
  42    3.5s        30      50       0.2s     
  43    2.8s        40      44       0.1s     
  44    1.2s        40       0       0.0s     
  45    2.0s        42       7       0.1s     
  46    1.8s        36      38       0.1s     
  47    1.8s        51       8       0.1s     
  48    1.0s        56       0       0.0s     
  49    1.2s        64       0       0.0s     
  50    3.4s        30      49       0.2s     

0 number(s) to fix. Now look at _audit/sheet1..4.png (left to right, half a second per frame) with references/audit.md
```

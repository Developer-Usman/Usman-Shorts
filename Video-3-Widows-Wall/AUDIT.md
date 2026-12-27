# Audit (2026-12-26)

Levels aur timing naape gaye hain, awaz kaan se nahi suni gayi. Pehle poore render ke baad theek kiya: raat ki roshni (0.43 se 0.45), shot 32 (eent haath par), shot 34 (zyada harkat), do dhundle joins ab seedhe cuts hain. Dono renders ki chaaron sheets dekhi gayin.

**Baqi FIX, jaan boojh kar chhora:** hard cuts/min 11.4 (chahiye 15). Asal mein 34 joins hain, un mein 31 seedhe cuts (22 fi minute), aur kai shots ke andar bhi cut hai. Ginti raat ke ek jaise rangon wale cuts nahi pakarti.

Mix: voice -20.1, music -31.9, effects -27.1 dB. Urdu audio: -14.7 LUFS, zyada se zyada raftaar 1.24, koi jumla doosre par nahi charhta.

```
AUDIT He Climbed Her Wall Every Night.mp4  1080x1920  84.2s  style ahtyshamafzal-old-paper-cartoon
PASS  movement            50.85   want 40 to 80
PASS  % nearly still      15.90   want under 35
FIX   hard cuts/min       11.41   want 15 to 45   -> turn cuts into whip or flow
PASS  colour strength      0.49   want 0.45 to 0.65
PASS  brightness           0.45   want 0.45 to 0.65
PASS  frame rate          24.00   want 23.9 to 24.1
PASS  words per minute   160.58   want 130 to 200
PASS  loudness LUFS      -14.90   want -16 to -13
PASS  true peak dB        -1.10   want under -0.1
PASS  bass hits/min       24.26   want 14 to 40
PASS  first word at        0.38   want under 0.6
PASS  length s            84.17   want 60 to 105
PASS  shots               35.00   want 30 to 60

shot  length  movement  %still  longest still
   1    3.6s        36      40       0.1s     
   2    3.0s        43      12       0.1s     
   3    2.0s       100       0       0.0s     
   4    1.6s        82       0       0.0s     
   5    2.7s        32      42       0.1s     
   6    3.5s        39      29       0.1s     
   7    1.2s        68       0       0.0s     
   8    1.0s       101       0       0.0s     
   9    2.4s        43      24       0.1s     
  10    2.0s        62       0       0.0s     
  11    1.7s        59       0       0.0s     
  12    1.4s        35      48       0.1s     
  13    3.6s        48      13       0.1s     
  14    1.6s        51       9       0.1s     
  15    1.3s        80       0       0.0s     
  16    2.6s        45      17       0.1s     
  17    1.9s        39      30       0.1s     
  18    2.3s        35      16       0.1s     
  19    1.7s        40      29       0.1s     
  20    4.2s        64       0       0.0s     
  21    2.2s        60       0       0.0s     
  22    2.1s        65       0       0.0s     
  23    1.8s        37       0       0.0s     
  24    1.4s        73       0       0.0s     
  25    3.5s        50      19       0.1s     
  26    2.4s        53       2       0.0s     
  27    2.5s        39      28       0.1s     
  28    2.5s        50      17       0.1s     
  29    1.6s        54      24       0.1s     
  30    2.2s        48      23       0.1s     
  31    3.0s        50       6       0.0s     
  32    3.5s        36      25       0.1s     
  33    3.7s        55      19       0.1s     
  34    3.3s        51       1       0.0s     
  35    3.3s        65      30       0.2s     

1 number(s) to fix. Now look at _audit/sheet1..4.png (left to right, half a second per frame) with references/audit.md
```

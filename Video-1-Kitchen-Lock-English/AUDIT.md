# Audit: English version (2026-12-25)

Levels aur timing naape gaye hain, awaz kaan se nahi suni gayi.

## Doosra audit ke baad (25 Dec 2026)
- Theek: shots 3, 7, 17 mein lambi aasteen; shot 31 mein jalne ke nishan; 6.11 s ka jhatka dheema; "hand", "hands", "alive" oonche; shots 3, 17, 19-23, 27 ke effects dheeme; shots 35-36 ki roshni; shot 37 mein zyada harkat (16 se 36); thumbnail JPG 2 MB se kam.
- Ghalat pakra gaya tha: 34.1 s ka cut theek hai (awaz 34.12 par shuru hoti hai) aur 53.2 s ka "her" recording mein hai. Sirf words.json ke waqt ghalat the, durust kar diye.
- Urdu audio: `_work/dub_ur.py`, awazein ../Video-1-Kitchen-Lock/voice se. Dub -14.8 LUFS, 60.50 s.

```
AUDIT She Locked The Kitchen Every Night English.mp4  1080x1920  60.5s  style ahtyshamafzal-old-paper-cartoon
PASS  movement            41.08   want 40 to 80
PASS  % nearly still      30.19   want under 35
PASS  hard cuts/min       17.85   want 15 to 45
PASS  colour strength      0.62   want 0.45 to 0.65
PASS  brightness           0.46   want 0.45 to 0.65
PASS  frame rate          24.00   want 23.9 to 24.1
PASS  words per minute   187.70   want 130 to 200
PASS  loudness LUFS      -14.70   want -16 to -13
PASS  true peak dB        -1.00   want under -0.1
PASS  bass hits/min       25.79   want 14 to 40
PASS  first word at        0.04   want under 0.6
PASS  length s            60.50   want 60 to 105
PASS  shots               38.00   want 30 to 60

shot  length  movement  %still  longest still
   1    1.3s        37      32       0.1s     
   2    1.8s        32      45       0.1s     
   3    1.4s        33      46       0.1s     
   4    1.5s        42      38       0.1s     
   5    1.8s        42      16       0.0s     
   6    1.5s        31      48       0.1s     
   7    1.8s        30      49       0.1s     
   8    1.2s        35      27       0.1s     
   9    1.5s        49       0       0.0s     
  10    1.8s        36      26       0.1s     
  11    2.7s        49       0       0.0s     
  12    1.0s        44      33       0.1s     
  13    1.2s        94       0       0.0s     
  14    1.2s        54      26       0.1s     
  15    1.4s        29      52       0.1s     
  16    1.6s        30      50       0.1s     
  17    2.0s        35      40       0.2s     
  18    1.8s        29      54       0.1s     
  19    1.5s        46      10       0.0s     
  20    1.9s        32      41       0.1s     
  21    0.9s        57       0       0.0s     
  22    1.2s        46      13       0.0s     
  23    1.7s        45      29       0.1s     
  24    1.5s        34      35       0.1s     
  25    1.3s        34      38       0.1s     
  26    2.4s        36      41       0.1s     
  27    1.8s        39      38       0.1s     
  28    1.3s        56       0       0.0s     
  29    1.7s        40      23       0.1s     
  30    2.0s        57       2       0.0s     
  31    1.9s        34      46       0.1s     
  32    2.4s        30      50       0.2s     
  33    1.6s        42      16       0.1s     
  34    1.5s        44       7       0.0s     
  35    1.3s        43      28       0.1s     
  36    1.0s        50      16       0.0s     
  37    1.5s        16      65       0.1s     WEAK  
  38    1.6s        37      44       0.1s     

0 number(s) to fix. Now look at _audit/sheet1..3.png (left to right, half a second per frame) with references/audit.md

Loudness per part
1 0.04 6.04 -13.8
2 6.12 9.4 -15.2
3 9.49 20.59 -14.2
4 20.78 23.26 -15.6
5 23.37 35.8 -14.9
6 35.87 38.53 -15.2
7 38.71 42.78 -14.8
8 42.88 54.81 -14.5
9 55.15 59.45 -14.5

Voice against music and effects
lag ms 0.0
1 voice -15.0 bed -22.1 diff 7.1
2 voice -13.5 bed -26.2 diff 12.7
3 voice -16.9 bed -20.4 diff 3.5
4 voice -13.5 bed -20.3 diff 6.8
5 voice -16.8 bed -23.6 diff 6.8
6 voice -14.9 bed -26.2 diff 11.3
7 voice -14.5 bed -24.0 diff 9.6
8 voice -15.6 bed -26.0 diff 10.4
9 voice -17.8 bed -24.0 diff 6.2
10 voice -17.9 bed -26.1 diff 8.2
11 voice -13.2 bed -26.0 diff 12.9
12 voice -13.7 bed -23.5 diff 9.8
13 voice -15.6 bed -19.6 diff 4.0
14 voice -17.6 bed -22.4 diff 4.8
15 voice -16.7 bed -27.8 diff 11.1
16 voice -18.3 bed -26.3 diff 8.0
17 voice -20.0 bed -22.8 diff 2.9
18 voice -16.7 bed -21.6 diff 4.9
19 voice -15.1 bed -22.0 diff 6.9
20 voice -13.0 bed -20.5 diff 7.5
21 voice -12.8 bed -22.6 diff 9.7
22 voice -16.4 bed -19.7 diff 3.3
23 voice -14.4 bed -21.4 diff 7.0
24 voice -15.0 bed -24.5 diff 9.5
25 voice -17.1 bed -21.7 diff 4.6
26 voice -14.2 bed -24.2 diff 9.9
27 voice -19.3 bed -23.0 diff 3.7
28 voice -16.8 bed -25.3 diff 8.4
29 voice -18.1 bed -24.7 diff 6.6
30 voice -14.7 bed -20.6 diff 5.9
31 voice -16.5 bed -20.9 diff 4.4
32 voice -14.8 bed -24.3 diff 9.5
33 voice -13.4 bed -21.9 diff 8.5
34 voice -18.2 bed -24.0 diff 5.9
35 voice -13.2 bed -21.2 diff 8.0
36 voice -12.7 bed -26.0 diff 13.3
37 voice -15.9 bed -23.7 diff 7.7
38 voice -22.7 bed -27.5 diff 4.8
```

# Audit v3: She Locked The Kitchen Every Night (2026-12-25)

38 shots, 52 s. Awaz kaan se nahi suni gayi; sirf levels aur timing naape gaye hain. Purane versions: `_work/v1/`, `_work/v2/`.

- v2 mein mila: shots channel se lambe the (26 shots; 11 shots 2 s se upar), chabi khuli hatheli ke peeche, bete ki ungli aasman ki taraf, Amma ka haath bahu ke peeche, aakhir mein tala saaf nahi, roshni aur harkat target ki had par.
- Theek kiya: 12 nayi tasveerein (38 shots), upar wali sab drawings, raat ki roshni, 3 jagah effects halke, aakhri shot pehle tale se jurta hai.
- Length ka FIX: tool 60-105 s maangta hai. Farmaish 45 s ki thi aur channel ke Shorts 41-80 s ke hain, is liye chhora gaya.

```
AUDIT She Locked The Kitchen Every Night.mp4  1080x1920  52.0s  style ahtyshamafzal-old-paper-cartoon
PASS  movement            42.67   want 40 to 80
PASS  % nearly still      25.74   want under 35
PASS  hard cuts/min       19.62   want 15 to 45
PASS  colour strength      0.62   want 0.45 to 0.65
PASS  brightness           0.45   want 0.45 to 0.65
PASS  frame rate          24.00   want 23.9 to 24.1
PASS  words per minute   196.35   want 130 to 200
PASS  loudness LUFS      -14.70   want -16 to -13
PASS  true peak dB        -1.10   want under -0.1
PASS  bass hits/min       27.69   want 14 to 40
PASS  first word at        0.12   want under 0.6
FIX   length s            52.00   want 60 to 105   -> cut or extend the script
PASS  shots               38.00   want 30 to 60

shot  length  movement  %still  longest still
   1    1.0s        42       0       0.0s     
   2    1.4s        32      44       0.1s     
   3    1.8s        28      54       0.1s     
   4    1.5s        41      38       0.1s     
   5    1.2s        54       4       0.0s     
   6    1.3s        32      42       0.1s     
   7    1.6s        30      48       0.1s     
   8    1.2s        35      39       0.1s     
   9    1.2s        62       0       0.0s     
  10    1.6s        39      16       0.1s     
  11    2.0s        51       0       0.0s     
  12    1.2s        42      39       0.1s     
  13    1.6s        85       0       0.0s     
  14    0.6s       102       0       0.0s     
  15    1.4s        29      52       0.1s     
  16    1.3s        31      40       0.1s     
  17    1.6s        38      35       0.2s     
  18    1.6s        30      55       0.2s     
  19    1.6s        44      12       0.0s     
  20    1.6s        35      38       0.1s     
  21    0.6s        58       0       0.0s     
  22    1.5s        41      23       0.1s     
  23    1.8s        44      32       0.1s     
  24    1.0s        41       0       0.0s     
  25    1.1s        37      30       0.1s     
  26    2.0s        39      33       0.1s     
  27    1.5s        41      33       0.1s     
  28    1.2s        60       0       0.0s     
  29    1.0s        45       0       0.0s     
  30    1.4s        65       0       0.0s     
  31    1.1s        45      29       0.1s     
  32    2.2s        36      37       0.1s     
  33    1.4s        42      19       0.1s     
  34    1.1s        46       5       0.0s     
  35    1.0s        45      16       0.0s     
  36    1.3s        36      31       0.1s     
  37    1.0s        27      53       0.1s     
  38    1.7s        41      46       0.1s     

1 number(s) to fix. Now look at _audit/sheet1..3.png (left to right, half a second per frame) with references/audit.md

Loudness per spoken part
1 0.12 5.55 -14.2
2 5.68 8.11 -14.9
3 8.25 18.06 -14.4
4 18.53 20.26 -14.2
5 20.59 32.0 -13.9
6 32.22 33.98 -15.4
7 34.28 37.68 -15.1
8 37.79 46.79 -14.7
9 47.07 51.64 -15.1

Voice against music and effects, per shot
lag ms 0.0
1 voice -16.1 bed -22.1 diff 6.1
2 voice -13.7 bed -27.9 diff 14.2
3 voice -16.6 bed -21.0 diff 4.4
4 voice -15.2 bed -19.7 diff 4.5
5 voice -15.4 bed -22.0 diff 6.6
6 voice -16.0 bed -28.1 diff 12.1
7 voice -16.1 bed -22.9 diff 6.8
8 voice -15.5 bed -27.5 diff 12.0
9 voice -13.1 bed -23.2 diff 10.1
10 voice -13.5 bed -27.5 diff 13.9
11 voice -18.7 bed -26.3 diff 7.6
12 voice -14.5 bed -23.5 diff 9.0
13 voice -15.2 bed -19.6 diff 4.4
14 voice -16.1 bed -20.3 diff 4.2
15 voice -17.0 bed -27.1 diff 10.1
16 voice -16.7 bed -26.8 diff 10.0
17 voice -17.0 bed -23.3 diff 6.3
18 voice -16.2 bed -22.6 diff 6.4
19 voice -17.1 bed -22.0 diff 4.9
20 voice -13.2 bed -20.5 diff 7.3
21 voice -11.9 bed -22.4 diff 10.5
22 voice -13.4 bed -20.1 diff 6.7
23 voice -12.9 bed -21.2 diff 8.3
24 voice -17.4 bed -27.0 diff 9.6
25 voice -15.8 bed -21.2 diff 5.4
26 voice -14.3 bed -26.4 diff 12.1
27 voice -15.8 bed -21.4 diff 5.6
28 voice -17.5 bed -26.6 diff 9.1
29 voice -17.5 bed -26.5 diff 9.0
30 voice -14.2 bed -20.4 diff 6.2
31 voice -15.7 bed -21.2 diff 5.5
32 voice -16.8 bed -25.8 diff 9.0
33 voice -13.7 bed -21.8 diff 8.1
34 voice -16.8 bed -24.4 diff 7.6
35 voice -11.6 bed -20.6 diff 9.0
36 voice -17.4 bed -25.5 diff 8.1
37 voice -16.4 bed -23.3 diff 7.0
38 voice -18.4 bed -23.3 diff 4.9
```

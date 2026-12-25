# Audit v2: She Locked The Kitchen Every Night (2026-12-25)

26 shots. Awaz kaan se nahi suni gayi; levels naape gaye hain. Pehla version aur us ki files `_work/v1/` mein hain.

- Theek kiya: bhook aur khamoshi ki wajah (bahu ka naya jumla aur 2 yaad ke manzar), patti ka pehle nazar aana, bachane ka manzar, hathore ki awaz ka waqt, shuru ka music, music aur awaz ka farq, rang ka format, thumbnail aur subtitles.
- Reh gaya: movement 39.6 (target 40). Hard cuts ka counter ek jaise rang wale cuts nahi ginta. Length aur shots ke target 60+ second ki video ke liye hain.

```
AUDIT She Locked The Kitchen Every Night.mp4  1080x1920  52.0s  style ahtyshamafzal-old-paper-cartoon
FIX   movement            39.57   want 40 to 80   -> pull/parts/zoom on the weak shots below, or a new clip
PASS  % nearly still      28.47   want under 35
FIX   hard cuts/min       12.69   want 15 to 45   -> turn cuts into whip or flow
PASS  colour strength      0.63   want 0.45 to 0.65
PASS  brightness           0.45   want 0.45 to 0.65
PASS  frame rate          24.00   want 23.9 to 24.1
PASS  words per minute   196.35   want 130 to 200
PASS  loudness LUFS      -14.70   want -16 to -13
PASS  true peak dB        -1.00   want under -0.1
PASS  bass hits/min       24.23   want 14 to 40
PASS  first word at        0.12   want under 0.6
FIX   length s            52.00   want 60 to 105   -> cut or extend the script
FIX   shots               26.00   want 30 to 60   -> merge or split shots

shot  length  movement  %still  longest still
   1    2.4s        31      48       0.1s     
   2    1.8s        32      46       0.1s     
   3    1.5s        40      34       0.1s     
   4    2.6s        39      38       0.2s     
   5    2.8s        37      38       0.1s     
   6    2.7s        34      30       0.1s     
   7    2.0s        51       0       0.0s     
   8    1.2s        42      39       0.1s     
   9    1.6s        86       0       0.0s     
  10    2.1s        31      48       0.1s     
  11    1.3s        33      44       0.1s     
  12    1.6s        37      32       0.1s     
  13    1.6s        31      45       0.1s     
  14    1.6s        45      15       0.0s     
  15    1.6s        37      34       0.1s     
  16    2.1s        51      11       0.0s     
  17    1.8s        45      29       0.1s     
  18    2.1s        34      33       0.1s     
  19    2.0s        40      33       0.1s     
  20    1.5s        40      30       0.1s     
  21    2.2s        36       0       0.0s     
  22    2.5s        56       6       0.0s     
  23    2.2s        37      35       0.1s     
  24    2.4s        35      38       0.1s     
  25    2.4s        35      43       0.1s     
  26    2.7s        35      10       0.1s     

4 number(s) to fix. Now look at _audit/sheet1..3.png (left to right, half a second per frame) with references/audit.md

Loudness per spoken part
1 0.12 5.55 -14.3
2 5.68 8.11 -15.1
3 8.25 18.06 -14.5
4 18.53 20.26 -14.3
5 20.59 32.0 -13.9
6 32.22 33.98 -15.3
7 34.28 37.68 -15.2
8 37.79 46.79 -14.7
9 47.07 51.64 -15.1

Voice against music and effects, per shot
lag ms 0.0
1 voice -14.7 bed -23.5 diff 8.8
2 voice -16.8 bed -20.9 diff 4.1
3 voice -15.4 bed -19.4 diff 4.0
4 voice -15.8 bed -23.2 diff 7.3
5 voice -16.0 bed -22.0 diff 5.9
6 voice -13.5 bed -25.3 diff 11.8
7 voice -18.8 bed -26.4 diff 7.6
8 voice -14.6 bed -23.6 diff 9.0
9 voice -15.3 bed -19.7 diff 4.4
10 voice -16.8 bed -22.7 diff 5.9
11 voice -16.8 bed -26.9 diff 10.0
12 voice -17.1 bed -23.4 diff 6.3
13 voice -16.3 bed -21.4 diff 5.0
14 voice -17.3 bed -21.0 diff 3.8
15 voice -13.4 bed -19.1 diff 5.7
16 voice -13.0 bed -20.2 diff 7.2
17 voice -13.1 bed -20.3 diff 7.2
18 voice -16.6 bed -21.4 diff 4.8
19 voice -14.4 bed -26.5 diff 12.1
20 voice -15.9 bed -20.4 diff 4.5
21 voice -17.6 bed -26.6 diff 9.1
22 voice -14.9 bed -19.8 diff 5.0
23 voice -16.9 bed -25.9 diff 9.0
24 voice -14.9 bed -21.9 diff 7.0
25 voice -14.0 bed -21.8 diff 7.9
26 voice -17.4 bed -23.5 diff 6.0
```

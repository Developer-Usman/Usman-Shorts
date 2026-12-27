import re
s=open("_work/shots.py").read()
names="HearsHim NoSound Harder ArmsStill BoltBreaks AirPours DragsOut Coughs ToKnees LitStove Morning HeKnocked CantFinish NextNight BeforeKnock Awake TheyThought Answered".split()
s=s.replace("20: Ask2, "+", ".join(names)+" }","20: Ask2, "+", ".join(f"{i+21}: {n}" for i,n in enumerate(names))+" }")
open("_work/shots.py","w").write(s)

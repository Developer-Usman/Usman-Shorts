cd "/Users/administrator/Desktop/Ahtysham Style/Video-10-Not-My-Son"
../.venv/bin/python - <<'P'
import glob,re
t=open("_work/head.tsx").read()+"".join(open(f).read()+"\n" for f in sorted(glob.glob("_work/shots_*.tsx")))
names=[n for n in re.findall(r"export const (\w+)",open("remotion/src/Art.tsx").read()) if re.search(rf"(<{n}\b|\b{n}\()",t)]
types=[n for n in ("Who","P2") if re.search(rf"\b{n}\b",t)]
open("remotion/src/Shots.tsx","w").write(t.replace("__ART__",", ".join(names+types)))
P
cd remotion && npx tsc --noEmit | head -20

"""Cuts Drive-Upload/<package>/video.mp4 into parts small enough for the Google Drive connector (step 12). Run in the video folder.
  split_video.py           writes _work/parts/video.partNN, prints the file reference of each part and the MD5 of the whole video
  split_video.py --clean   deletes those parts again (only files named video.partNN)
scripts/JoinParts.gs, inside the user's Apps Script, joins them again in Drive."""
import glob, hashlib, os, re, sys

PART = 25 * 256 * 1024                           # a multiple of 256 KB, and under the connector's limit of about 7 MB
D = "_work/parts"

for f in glob.glob(D + "/video.part*"):
    if re.fullmatch(r"video\.part\d\d", os.path.basename(f)):
        os.remove(f)
if "--clean" in sys.argv:
    if os.path.isdir(D) and not os.listdir(D):
        os.rmdir(D)
    sys.exit("parts deleted")
v = glob.glob("Drive-Upload/*/video.mp4")
if len(v) != 1:
    sys.exit(f"expected one package in Drive-Upload/, found {len(v)}: run upload_folder.py first")
os.makedirs(D, exist_ok=True)
md5, n = hashlib.md5(), 0
with open(v[0], "rb") as f:
    while b := f.read(PART):
        p = os.path.abspath(f"{D}/video.part{n:02d}")
        open(p, "wb").write(b)
        md5.update(b)
        print(f"sha256:{hashlib.sha256(b).hexdigest()}:{p}")
        n += 1
print(f"{n} parts, {os.path.getsize(v[0])} bytes, MD5 of the whole video: {md5.hexdigest()}")
if n > 32:
    print("CHECK: joining takes about 11 s a part and Apps Script stops after 6 minutes")

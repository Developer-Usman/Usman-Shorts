"""Step 11: the folder for the automatic upload (Google Drive > Apps Script > YouTube). Run in the video folder, after SEO and dubs.

  python upload_folder.py --at "2026-12-31 17:12"        goes public then, Pakistan time (add --tz +00:00 for another zone)
  python upload_folder.py                                no time: stays Private on YouTube until somebody schedules it
  options: --playlist "Moral Stories" (else the SEO file's)   --thumb "picture.png"   --related "Title of a public video"

Writes Drive-Upload/<Video_N_Name>/ (video, thumbnail, metadata, subtitles, audio), READY.txt beside it, and UPLOAD-GUIDE.md.
Safe to run again: only this folder is rewritten. See references/upload.md."""
import argparse, datetime, glob, io, json, os, re, shutil, subprocess, sys
from names import video_file

sys.stdout.reconfigure(encoding="utf-8")
ROOT, MB = "Drive-Upload", 1024 * 1024
CODES = {"ur": "Urdu", "hi": "Hindi", "es": "Spanish", "de": "German", "fr": "French", "pt": "Portuguese", "ja": "Japanese"}


def seconds(path):
    import imageio_ffmpeg
    r = subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-i", path], capture_output=True, text=True, encoding="utf-8", errors="replace")
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", r.stderr).groups()
    return int(h) * 3600 + int(m) * 60 + float(s)


def blocks(text):
    return re.findall(r"^```\n(.*?)\n```", text, re.S | re.M)


CATEGORY = {"film & animation": "1", "people & blogs": "22", "comedy": "23", "entertainment": "24", "education": "27"}


def row(text, name):
    """A value from the first settings table of the SEO file (YouTube)."""
    m = re.search(r"^\| *" + re.escape(name) + r" *\| *([^|\n]+)", text, re.M)
    return m.group(1).strip() if m else ""


def field(text, name):
    m = re.search(r"^\*\*" + re.escape(name) + r"\*\*\n```\n(.*?)\n```", text, re.S | re.M)
    if not m:
        sys.exit(f"STOP: the SEO file has no block **{name}**")
    return m.group(1).strip()


def pick_thumb(base, pkg, given):
    """--thumb, else a picture the user put into the package, else '(upload)', else the newest '- thumbnail'."""
    if given:
        return given
    own = [f"{pkg}/thumbnail.{e}" for e in ("jpeg", "png") if os.path.exists(f"{pkg}/thumbnail.{e}")]
    made = [f for f in glob.glob(glob.escape(base) + " - thumbnail*") if f.lower().endswith((".jpg", ".jpeg", ".png"))]
    final = [f for f in made if "(upload)" in f]
    found = own or final or made
    return max(found, key=os.path.getmtime) if found else None


def save_thumb(src, out):
    """JPG under YouTube's 2 MB limit. The uploader takes thumbnail.jpg before .png and .jpeg."""
    from PIL import Image
    im = Image.open(src).convert("RGB")
    w, h = im.size
    if max(w, h) > 1920:
        k = 1920 / max(w, h)
        im = im.resize((round(w * k), round(h * k)), Image.LANCZOS)
    for q in (94, 90, 85, 78, 70):
        b = io.BytesIO()
        im.save(b, "JPEG", quality=q, optimize=True)
        if b.tell() < 1.8 * MB:
            break
    with open(out, "wb") as f:
        f.write(b.getvalue())
    return im.size, b.tell()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--at"), ap.add_argument("--tz", default="+05:00"), ap.add_argument("--thumb")
    ap.add_argument("--playlist"), ap.add_argument("--related")
    a = ap.parse_args()
    P = json.load(open("project.json", encoding="utf-8")) if os.path.exists("project.json") else {}
    video = video_file(P)
    base = os.path.splitext(video)[0]
    seo = f"SEO-{base}.md"
    for f, step in ((video, "6 Render"), (seo, "9 SEO"), (f"{base} - subtitles-en.srt", "9 SEO")):
        if not os.path.exists(f):
            sys.exit(f"STOP: {f} is missing, do step {step} first")

    at, bad, look = "", [], []
    if a.at:
        when = datetime.datetime.fromisoformat(a.at.strip().replace(" ", "T") + a.tz)
        left = (when - datetime.datetime.now(datetime.timezone.utc)).total_seconds() / 60
        if left <= 0:
            sys.exit(f"STOP: {a.at} is in the past, the uploader refuses it")
        if left < 60:
            look.append(f"only {left:.0f} minutes until it goes public; the upload needs up to 45 after READY.txt")
        at = when.isoformat()

    pkg = f"{ROOT}/" + re.sub(r"[^A-Za-z0-9]+", "_", os.path.basename(os.getcwd())).strip("_")
    thumb = pick_thumb(base, pkg, a.thumb)
    for d in ("subtitles", "audio"):
        shutil.rmtree(f"{pkg}/{d}", ignore_errors=True)
        os.makedirs(f"{pkg}/{d}")

    text = open(seo, encoding="utf-8").read()
    meta = {"title": field(text, "Title"), "description": field(text, "Description"),
            "tags": [t.strip() for t in field(text, "Tags").split(",") if t.strip()],
            "categoryId": CATEGORY.get(row(text, "Category").lower(), ""), "defaultLanguage": "en", "defaultAudioLanguage": "en", "publishAt": at, "localizations": {}}
    if not meta["categoryId"]:
        bad.append(f"category '{row(text, 'Category')}' in the SEO file is not one of: {', '.join(CATEGORY)}")
    playlist = a.playlist or re.split(r" \(|\. ", row(text, "Playlist"))[0] or "True Stories, Animated"
    shutil.copyfile(f"{base} - subtitles-en.srt", f"{pkg}/subtitles/en.srt")

    # Languages: dubs/<code>/. Hindi takes the Urdu files when it has none of its own (the user's rule).
    folders = {os.path.basename(os.path.dirname(d)): d for d in glob.glob("dubs/*/")}
    if "ur" in folders and "hi" not in folders:
        folders["hi"] = folders["ur"]
    length, langs = seconds(video), []
    for code in sorted(folders, key=lambda c: (c != "ur", c != "hi", c)):
        d = folders[code]
        got = {k: glob.glob(glob.escape(d) + f"* {k}") for k in ("Audio.mp3", "Subtitles.srt", "Title and Description.md")}
        miss = [k for k, v in got.items() if len(v) != 1]
        if miss:
            bad.append(f"{d}: need exactly one of each: {', '.join(miss)}")
            continue
        td = blocks(open(got["Title and Description.md"][0], encoding="utf-8").read())
        if len(td) != 2:
            bad.append(f"{d}: the text file needs two code blocks, title and description")
            continue
        meta["localizations"][code] = {"title": td[0].strip(), "description": td[1].strip()}
        shutil.copyfile(got["Audio.mp3"][0], f"{pkg}/audio/{code}.mp3")
        shutil.copyfile(got["Subtitles.srt"][0], f"{pkg}/subtitles/{code}.srt")
        off = abs(seconds(got["Audio.mp3"][0]) - length)
        if off > 1:
            bad.append(f"{code}.mp3 is {off:.1f} s longer or shorter than the video")
        langs.append(code)
    if not langs:
        look.append("no dubs/: the video goes up in English only")

    for who, t in [("English", meta)] + list(meta["localizations"].items()):
        if not t["title"] or len(t["title"].encode("utf-16-le")) // 2 > 100:
            bad.append(f"{who}: title empty or over 100 characters")
        if len(t["description"].encode("utf-8")) > 5000:
            bad.append(f"{who}: description over 5000 bytes")
        if re.search("[<>]", t["title"] + t["description"]):
            bad.append(f"{who}: < or > is not allowed")
    n = sum(len(t) + 2 * (" " in t) for t in meta["tags"]) + len(meta["tags"]) - 1
    if n > 500:
        bad.append(f"tags: {n} of 500 characters")

    if thumb:
        (w, h), size = save_thumb(thumb, f"{pkg}/thumbnail.jpg")
        print(f"thumbnail  {thumb} -> thumbnail.jpg, {w}x{h}, {size / MB:.1f} MB: look at it")
    else:
        bad.append("no thumbnail: do step 8 or give --thumb")
    with open(f"{pkg}/metadata.json", "w", encoding="utf-8") as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    if sys.platform != "darwin" or subprocess.run(["cp", "-c", video, f"{pkg}/video.mp4"], capture_output=True).returncode:
        shutil.copyfile(video, f"{pkg}/video.mp4")               # cp -c on a Mac takes no extra disk space
    ready = f"{ROOT}/READY.txt"                                      # outside on purpose: it goes to Drive last
    if bad:
        if os.path.exists(ready):
            os.remove(ready)
    else:
        open(ready, "w").close()

    mb, name = os.path.getsize(f"{pkg}/video.mp4") / MB, os.path.basename(pkg)
    nice = when.strftime("%d %B %Y, %I:%M %p") + (" (Pakistan)" if a.tz == "+05:00" else f" (UTC{a.tz})") if at else "waqt nahi diya, Private rahegi"
    audio = "\n".join(f"- [ ] Languages > {CODES.get(c, c)} > Audio > Add: `audio/{c}.mp3`, phir Publish, phir Update" for c in langs)
    dub_line = "\n\nAudio na lage to description se audio track wali line hata dein." if langs else ""
    with open(f"{ROOT}/UPLOAD-GUIDE.md", "w", encoding="utf-8") as f:
        f.write(f"""# Upload: {meta['title']}

**Public hogi:** {nice}

Do tareeqe hain. Sirf **ek** chunein, warna do videos ban jayengi.
- **Khud:** neeche ke steps.
- **Claude se:** Claude Code mein likhein `is video ko upload kro`. Wo ye sab karega; aap sirf folder Drive mein drag karenge, kyunke Claude 10 MB se bari file nahi daal sakta.

Waqt badalna ho to Drive mein dalne se **pehle** Claude ko naya waqt batayein, ya `metadata.json` ki `publishAt` line badlein. Khali (`""`) ka matlab Private. Guzra hua waqt script qabool nahi karti.

## 1. Drive
1. Poora folder `{name}` Drive ke `YT_Queue` mein daalein ({mb:.0f} MB) aur "Upload complete" ka intezar karein.
2. Sab se aakhir mein `READY.txt` ko Drive mein **us folder ke andar** daalein, `video.mp4` ke sath.
3. Script har 15 minute baad chalti hai aur bari video do ya teen dafa mein jati hai. Public hone se kam az kam 1 ghanta pehle READY daalein.
4. Kaam hone par email aati hai aur folder `YT_Uploaded` mein chala jata hai. Masla ho to `READY.txt` ka naam `ERROR.txt` ho jata hai.

Script khud lagati hai: title, description, tags, category, waqt, thumbnail, subtitles, doosri zubanon ke title aur description.

## 2. YouTube Studio, Public hone se pehle
Video ko Studio ki **Content list** se kholein.
- [ ] Title, thumbnail aur waqt dekh lein
- [ ] Show more > **AI use: Yes**
- [ ] Playlist: {playlist}
- [ ] Related video: {a.related or "sab se nayi Public video"}
- [ ] Save
{audio}{dub_line}

## 3. Public hone ke baad
- [ ] Ye comment post kar ke pin karein:
```
{field(text, 'Pinned comment')}
```
- [ ] Languages mein har audio "Published" ho (YouTube ko 10 se 40 minute lag sakte hain), phir phone par ek dafa sunein
""")
    print(f"title      {meta['title']}\ntags       {n} of 500 characters\nlanguages  {', '.join(langs) or 'none'}\npublic     {nice}\nvideo      {mb:.0f} MB")
    for x in look:
        print("LOOK ", x)
    for x in bad:
        print("FIX  ", x)
    print("NOT READY: fix the lines above and run again" if bad else f"READY: {pkg}, then READY.txt last. Guide: {ROOT}/UPLOAD-GUIDE.md")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()

"""Images made on gemini.google.com in the built-in browser. Run in the video folder; reads images.json like codex_image.py.

  python gemini_image.py next [--count 4] [--only s03 s04]   the next images to make: name, references, full prompt
  python gemini_image.py receive                             in the background: saves what the Gemini tab sends
  python gemini_image.py take [--only s03]                   puts received images in place, removes green from cut-outs

"receive" listens on this computer only (127.0.0.1:8765). Gemini's page cannot post to it (content security policy), so
the image travels in the address: the tab goes to http://127.0.0.1:8765/#SAVE|NAME|data:image/png;base64,... and the page
served here posts it on. NAME is the image's file name without .png. See references/animation.md, "Images from Gemini"."""
import argparse, base64, json, os, re, sys
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs
from steps import require

INBOX = os.path.join("images", "gem")
PAGE = """<body>receiver ready<script>
(async () => { const n = decodeURIComponent(location.hash.slice(1)); if (!n.startsWith('SAVE|')) return; history.replaceState(null, '', '/');
  const i = n.indexOf('|', 5), name = n.slice(5, i), data = n.slice(i + 1);
  const r = await fetch('/form', {method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                                body: new URLSearchParams({name, data})});
  document.body.textContent = await r.text(); })();
</script>"""


class Receiver(BaseHTTPRequestHandler):
    def reply(self, text):
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        self.wfile.write(("<title>receiver</title>" + text).encode())

    def do_GET(self):
        self.reply(PAGE)

    def do_POST(self):
        q = parse_qs(self.rfile.read(int(self.headers.get("content-length", 0))).decode("ascii", "replace"))
        name = re.sub(r"[^\w-]", "", q.get("name", ["x"])[0]) or "x"
        data = base64.b64decode(q.get("data", [""])[0].split(",")[-1].replace(" ", "+"))
        with open(os.path.join(INBOX, name + ".png"), "wb") as f:
            f.write(data)
        print("saved", name, len(data), flush=True)
        self.reply(f"saved {name} {len(data)}")

    def log_message(self, *a):
        pass


def stem(job):
    return os.path.splitext(os.path.basename(job["out"]))[0]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("do", choices=["next", "receive", "take"])
    ap.add_argument("--count", type=int, default=4)
    ap.add_argument("--only", nargs="*")
    a = ap.parse_args()
    require("gemini")
    os.makedirs(INBOX, exist_ok=True)
    if a.do == "receive":
        print("listening on http://127.0.0.1:8765", flush=True)
        HTTPServer(("127.0.0.1", 8765), Receiver).serve_forever()
    every = json.load(open("images.json", encoding="utf-8"))
    jobs = [j for j in every if not a.only or any(k in j["out"] for k in a.only)]
    if a.do == "take":
        from PIL import Image
        from codex_image import cut_out
        for j in jobs:
            src = os.path.join(INBOX, stem(j) + ".png")
            # a newer file in the inbox is a redraw and replaces the old picture
            if os.path.exists(src) and (not os.path.exists(j["out"]) or os.path.getmtime(src) > os.path.getmtime(j["out"])):
                os.makedirs(os.path.dirname(j["out"]) or ".", exist_ok=True)
                Image.open(src).convert("RGB").save(j["out"])           # the inbox may hold a JPEG under a .png name
                if j.get("cutout"):
                    cut_out(j["out"])
                print("OK   ", j["out"])
    else:
        from codex_image import GREEN
        ready = [j for j in jobs if not os.path.exists(j["out"]) and all(os.path.exists(r) for r in j.get("refs", []))]
        for j in ready[:a.count]:
            print(f"=== {stem(j)}   refs: {', '.join(j.get('refs', [])) or 'none'}")
            print("Generate an image. " + j["prompt"].strip() + (" " + GREEN if j.get("cutout") else "") + "\n")
    left = [j["out"] for j in jobs if not os.path.exists(j["out"])]
    print(f"{len(jobs) - len(left)} of {len(jobs)} images are in place")


if __name__ == "__main__":
    main()

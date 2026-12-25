"""Prepares this folder on a new computer (Mac, Windows, Linux, Claude cloud):  python3 _tools/setup.py
Makes .venv with the Python packages and downloads the Remotion packages. Needs internet, Python 3.11+ and Node.js 20.19+, 22.13+ or 24+.
  --all   also for the Urdu version of the video"""
import os, shutil, subprocess, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if sys.version_info < (3, 11):
    sys.exit(f"Python {sys.version.split()[0]} is too old: install 3.11 or newer from python.org")
npm = shutil.which("npm")
if not npm:
    sys.exit("Node.js is missing: install the LTS version from nodejs.org, then run this again")
py = os.path.join(".venv", "Scripts", "python.exe") if os.name == "nt" else ".venv/bin/python"
if not os.path.exists(py):
    subprocess.run([sys.executable, "-m", "venv", ".venv"], check=True)
print("Downloading. On slow internet this takes 10 to 15 minutes; if it stops, run the same command again.", flush=True)
jobs = [("Python packages", subprocess.Popen([py, "-m", "pip", "install", "--timeout", "60", "--retries", "10", "-r", "requirements.txt"]))]
for v in ["Video-1-Kitchen-Lock-English"] + (["Video-1-Kitchen-Lock"] if "--all" in sys.argv else []):
    if not os.path.isdir(f"{v}/remotion/node_modules/remotion"):
        jobs.append((f"Remotion packages of {v}", subprocess.Popen([npm, "ci", "--no-audit", "--no-fund"], cwd=f"{v}/remotion")))
bad = [n for n, p in jobs if p.wait()]
if bad:
    sys.exit("NOT READY, failed: " + ", ".join(bad) + ". Run the same command again.")
npx = shutil.which("npx") or "npx"
for v in ["Video-1-Kitchen-Lock-English"] + (["Video-1-Kitchen-Lock"] if "--all" in sys.argv else []):
    if not (sys.platform.startswith("linux") and os.path.exists(os.environ.get("CHROME_PATH", ""))):      # Claude cloud has its own Chrome
        if subprocess.run([npx, "remotion", "browser", "ensure"], cwd=f"{v}/remotion").returncode:
            sys.exit("NOT READY: the browser for rendering was not downloaded. Run the same command again.")
print("READY. Python for the scripts:", os.path.abspath(py))

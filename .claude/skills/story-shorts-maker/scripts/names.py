"""The finished video is called after its title, so the file is ready to upload."""
import os, re


def video_title(project):
    """project.json "title", else the title marked (best) in SCRIPT.md, else its first title, else the folder name."""
    if project.get("title"):
        return project["title"]
    if os.path.exists("SCRIPT.md"):
        sec = re.search(r"^## Titles?\b.*?\n(.*?)(?=^## |\Z)", open("SCRIPT.md", encoding="utf-8").read(), re.M | re.S | re.I)
        rows = re.findall(r"^\s*\d+[.)]\s*(.+)$", sec.group(1), re.M) if sec else []
        if rows:
            row = next((r for r in rows if re.search(r"\(best\)", r, re.I)), rows[0])
            return re.sub(r"\(best\)|\*", "", row, flags=re.I).strip()
    return re.sub(r"^Video-\d+-", "", os.path.basename(os.getcwd())).replace("-", " ")


def video_file(project):
    if project.get("out"):
        return project["out"]
    name = re.sub(r"[^\w\s'&,.!-]", " ", video_title(project))         # no emoji, slashes, colons or question marks
    name = re.sub(r"\s+", " ", name).strip(" .")
    return (name[:90] or "Final Video") + ".mp4"

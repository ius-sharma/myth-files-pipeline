"""Myth Files upload helper. Studio itself is driven in Ayush's own open Chrome (Chrome DevTools).

  fill PACK CASE     write shots/fill-CASE.js: fills title, description, audience and tags from the pack
  track CASE ID      write video_id, url and the upload note into tracker.csv (CRLF kept)

Run with PYTHONHOME and PYTHONPATH unset. The whole flow is in the /upload-today command.
"""
import csv, io, json, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).resolve().parent
SHOTS = HERE / "shots"
TRACKER = HERE.parents[1] / "tracker.csv"
IST = timezone(timedelta(hours=5, minutes=30))


def die(msg):
    print("STOP:", msg)
    sys.exit(1)


def read_pack(path, case):
    text = Path(path).read_text(encoding="utf-8").replace("\r\n", "\n")
    for part in re.split(r"(?m)^## ", text)[1:]:
        head = part.split("\n", 1)[0]
        if f"case-{case}.mp4" not in head:
            continue
        title = re.search(r"(?m)^Title: (.+)$", part)
        tags = re.search(r"(?m)^Tags: (.+)$", part)
        desc = re.search(r"(?ms)^Description:\n```[^\n]*\n(.*?)\n```", part)
        if not (title and tags and desc):
            die(f"pack entry for {case} is missing title, tags or description")
        when = re.search(r"Schedule (\d{4}-\d\d-\d\d \d\d:\d\d) IST", head)
        if not when and "public" not in head.lower():
            die(f"cannot read public/schedule from the heading: {head}")
        return {"title": title[1].strip(), "desc": desc[1],
                "tags": [t.strip() for t in tags[1].split(",") if t.strip()],
                "schedule": when[1] if when else None}
    die(f"case-{case}.mp4 is not in {path}")


def fill(pack, case):
    v = read_pack(pack, case)
    mp4 = Path(pack).resolve().parents[1] / f"case-{case}.mp4"
    if not mp4.is_file() or mp4.stat().st_size < 1_000_000:
        die(f"video missing or too small: {mp4}")
    SHOTS.mkdir(exist_ok=True)
    js = (HERE / "fill_details.js").read_text(encoding="utf-8").replace("__VIDEO__", json.dumps(v), 1)
    out = SHOTS / f"fill-{case}.js"
    out.write_text(js, encoding="utf-8")
    when = "PUBLIC now"
    if v["schedule"]:
        t = datetime.strptime(v["schedule"], "%Y-%m-%d %H:%M").replace(tzinfo=IST)
        when = f"SCHEDULE {t:%b} {t.day}, {t.year} {t.strftime('%I:%M %p').lstrip('0')} IST"
        if t < datetime.now(IST) + timedelta(minutes=5):
            when = f"PUBLIC now ({when} has passed)"
    print(f"title: {v['title']}\nwhen:  {when}\nvideo: {mp4}\njs:    {out}")


def track(case, vid):
    """Edit only this case's line, so every other byte of tracker.csv stays as it was."""
    if not re.fullmatch(r"[\w-]{11}", vid):
        die("that is not a YouTube video id")
    lines = TRACKER.read_bytes().decode("utf-8").split("\r\n")
    head = next(csv.reader([lines[0]]))
    idx = [i for i, l in enumerate(lines) if l.startswith(case + ",")]
    if len(idx) != 1:
        die(f"{len(idx)} rows for case {case}")
    row = next(csv.reader([lines[idx[0]]]))
    if len(row) != len(head):
        die(f"row has {len(row)} columns, header has {len(head)}")
    if row[head.index("video_id")] == vid:
        die(f"case {case} already has this id")
    row[head.index("video_id")] = vid
    row[head.index("url")] = f"https://www.youtube.com/shorts/{vid}"
    row[head.index("notes")] += f"; uploaded by Ayush from laptop {datetime.now(IST):%Y-%m-%d %H:%M} IST"
    out = io.StringIO()
    csv.writer(out, lineterminator="").writerow(row)
    lines[idx[0]] = out.getvalue()
    TRACKER.write_bytes("\r\n".join(lines).encode("utf-8"))
    print("tracker row updated:", case, vid)


if __name__ == "__main__":
    a = sys.argv[1:]
    if len(a) == 3 and a[0] in ("fill", "track"):
        {"fill": fill, "track": track}[a[0]](*a[1:])
    else:
        print(__doc__)
        sys.exit(2)

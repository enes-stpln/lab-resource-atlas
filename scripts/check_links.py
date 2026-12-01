"""Check every link in data/resources.json and data/deadlines.json.
Writes reports/links.json and reports/links.md. Exit code is always 0;
the report is read by the scheduled update task."""
import json, os, concurrent.futures as cf, urllib.request, urllib.error, ssl, datetime

UA = "Mozilla/5.0 (compatible; LabAtlasLinkCheck/1.0; +https://stpln.se)"
def check(url):
    for method in ("HEAD", "GET"):
        try:
            req = urllib.request.Request(url, method=method, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=25, context=ssl.create_default_context()) as r:
                return {"url": url, "status": r.status, "final": r.geturl()}
        except urllib.error.HTTPError as e:
            if method == "HEAD" and e.code in (403, 405, 429, 501):
                continue
            return {"url": url, "status": e.code, "error": str(e)}
        except Exception as e:
            if method == "HEAD":
                continue
            return {"url": url, "status": 0, "error": repr(e)[:200]}

res = json.load(open("data/resources.json", encoding="utf-8"))
dl = json.load(open("data/deadlines.json", encoding="utf-8"))
urls = sorted({r["url"] for r in res} | {d["url"] for d in dl})
with cf.ThreadPoolExecutor(12) as ex:
    out = list(ex.map(check, urls))
bad = [o for o in out if not (200 <= o["status"] < 400)]
moved = [o for o in out if o.get("final") and o["final"].rstrip("/") != o["url"].rstrip("/")]
today = datetime.date.today().isoformat()
past = [d for d in dl if d["date"] < today]
os.makedirs("reports", exist_ok=True)
json.dump({"checked": today, "total": len(urls), "broken": bad, "redirected": moved, "past_deadlines": past},
          open("reports/links.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
with open("reports/links.md", "w", encoding="utf-8") as f:
    f.write(f"# Link check {today}\n\n{len(urls)} links, {len(bad)} broken, {len(moved)} redirected, {len(past)} past deadlines.\n\n")
    f.write("## Broken\n" + "".join(f"- {o['status']} {o['url']}\n" for o in bad) + "\n")
    f.write("## Redirected\n" + "".join(f"- {o['url']} -> {o['final']}\n" for o in moved) + "\n")
    f.write("## Past deadlines\n" + "".join(f"- {d['date']} {d['label']}\n" for d in past))
print(open("reports/links.md", encoding="utf-8").read())

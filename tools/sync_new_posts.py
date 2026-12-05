"""Bring blog posts that are new on the old WordPress site into this build.

Usage: python tools/sync_new_posts.py <old-site-folder>        (then build and run fetch_uploads.py)
       python tools/sync_new_posts.py <old-site-folder> --dry   (only list what is new)

A post is "new" when it is published on www.pathfindersadvisors.com but its slug is not in
src/data/posts.json. Posts already here are never touched, so hand fixes made to them stay.

For each new post this script:
  1. saves it into the old-site capture (rest/posts.json, rest/media.json, html/post__<slug>.html)
     and refreshes rest/tags.json and rest/categories.json from the live site;
  2. runs import_posts.py, import_post_pages.py and import_tags.py on a temporary capture that
     holds only the new posts, so every field is made exactly the way the first 110 were;
  3. merges those records into src/data (posts, post_pages, tags), adds the page and tag archive
     entries to web/data/constants.json, and fills the sitemap date (live post-sitemap.xml), the
     feed guid, the llms.txt line (live llms.txt) and the search keywords (index_articles.py).
"""
import html as _html
import json
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

SITE = "https://www.pathfindersadvisors.com"
API = SITE + "/wp-json/wp/v2/"
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"
CONST = ROOT / "web" / "data" / "constants.json"
OLD = Path(sys.argv[1]).resolve()
DRY = "--dry" in sys.argv
UA = {"User-Agent": "Mozilla/5.0 (compatible; PathfindersSiteSync/1.0)"}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read().decode("utf-8")


def get_all(kind):
    out, page = [], 1
    while True:
        try:
            batch = json.loads(get(f"{API}{kind}?per_page=100&page={page}"))
        except urllib.error.HTTPError as e:
            if e.code == 400:
                break
            raise
        if not batch:
            break
        out += batch
        page += 1
    return out


def load(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def save(p, obj):
    """Write JSON in the same style as the file already on disk (indent, final newline)."""
    p, indent, end = Path(p), 1, "\n"
    if p.exists():
        old = p.read_text(encoding="utf-8")
        m = re.match(r"[\[{]\n( *)", old)
        indent = len(m.group(1)) if m else 1
        end = "\n" if old.endswith("\n") else ""
    p.write_text(json.dumps(obj, indent=indent, ensure_ascii=False) + end, encoding="utf-8", newline="\n")


live = [p for p in get_all("posts") if p.get("status") == "publish"]
ours = {p["slug"] for p in load(DATA / "posts.json")}
new = [p for p in live if p["slug"] not in ours]
print(f"live posts: {len(live)}, in this build: {len(ours)}, new: {len(new)}")
for p in new:
    print("  new:", p["date"], p["slug"])
gone = sorted(ours - {p["slug"] for p in live})
if gone:
    print("  in this build but no longer published on the old site (left as they are):", gone)
if DRY or not new:
    sys.exit(0)

# 1. Save the new posts into the capture.
cap_posts = load(OLD / "rest" / "posts.json")
have = {p["slug"] for p in cap_posts}
cap_posts += [p for p in new if p["slug"] not in have]
save(OLD / "rest" / "posts.json", cap_posts)
media = load(OLD / "rest" / "media.json")
have_media = {m["id"] for m in media}
new_media = []
for p in new:
    mid = p.get("featured_media")
    if mid and mid not in have_media:
        new_media.append(json.loads(get(f"{API}media/{mid}")))
save(OLD / "rest" / "media.json", media + new_media)
save(OLD / "rest" / "tags.json", get_all("tags"))
save(OLD / "rest" / "categories.json", get_all("categories"))
for p in new:
    (OLD / "html" / f"post__{p['slug']}.html").write_text(get(p["link"]), encoding="utf-8")

# 2. Run the importers on a capture that holds only the new posts.
with tempfile.TemporaryDirectory() as tmp:
    tmp = Path(tmp)
    cap, repo = tmp / "capture", tmp / "repo"
    (cap / "rest").mkdir(parents=True)
    (cap / "html").mkdir()
    (repo / "tools").mkdir(parents=True)
    (repo / "src" / "data").mkdir(parents=True)
    save(cap / "rest" / "posts.json", new)
    for f in ("media.json", "tags.json", "categories.json"):
        shutil.copy(OLD / "rest" / f, cap / "rest" / f)
    for p in new:
        shutil.copy(OLD / "html" / f"post__{p['slug']}.html", cap / "html")
    for t in ("import_posts.py", "import_post_pages.py", "import_tags.py"):
        shutil.copy(ROOT / "tools" / t, repo / "tools" / t)
        subprocess.run([sys.executable, str(repo / "tools" / t), str(cap)], check=True)
    n_posts = load(repo / "src" / "data" / "posts.json")
    n_pages = load(repo / "src" / "data" / "post_pages.json")
    n_tags = load(repo / "src" / "data" / "tags.json")
    kw_file = tmp / "kw.json"
    subprocess.run([sys.executable, str(ROOT / "tools" / "index_articles.py"), str(kw_file)] + [p["slug"] for p in new], check=True)
    n_kw = load(kw_file)

# 3. Merge.
posts = load(DATA / "posts.json") + n_posts
posts.sort(key=lambda x: x["date"], reverse=True)
save(DATA / "posts.json", posts)
pages = load(DATA / "post_pages.json") + n_pages
pages.sort(key=lambda x: x["date"], reverse=True)
save(DATA / "post_pages.json", pages)
date_of = {p["slug"]: p["date"] for p in pages}
order = lambda slugs: sorted(set(slugs), key=lambda s: date_of.get(s, ""), reverse=True)

tags = {t["slug"]: t for t in load(DATA / "tags.json")}
for t in n_tags:
    if t["slug"] in tags:
        tags[t["slug"]]["posts"] = order(tags[t["slug"]]["posts"] + t["posts"])
    else:
        tags[t["slug"]] = t
save(DATA / "tags.json", [tags[k] for k in sorted(tags)])

c = load(CONST)
P = c["PAGES"]
post_idx = [i for i, e in enumerate(P) if e["src"] == "post"]
by_slug = {x["slug"]: x for x in n_pages}
for s in [x["slug"] for x in n_pages]:
    x = by_slug[s]
    entry = {"src": "post", "out": f"{s}/index.html", "path": x["path"], "nav": "resources",
             "title": x.get("meta_title") or x["title"], "desc": x.get("desc", ""), "og": x.get("og") or c["LOGO_STACK"],
             "name": x["title"], "noindex": "noindex" in (x.get("robots") or ""), "canonical": None, "post_slug": s}
    P.append(entry)
posts_in_pages = sorted([e for e in P if e["src"] == "post"], key=lambda e: date_of.get(e["post_slug"], ""), reverse=True)
first = post_idx[0]
rest = [e for e in P if e["src"] != "post"]
P[:] = rest[:first] + posts_in_pages + rest[first:]
tag_pages = {e["path"]: e for e in P if e["src"] == "category" and e["path"].startswith("/tag/")}
for t in tags.values():
    if t["path"] in tag_pages:
        tag_pages[t["path"]]["cat"]["posts"] = t["posts"]
    elif any(s in t["posts"] for s in by_slug):
        last_tag = max(i for i, e in enumerate(P) if e["src"] == "category" and e["path"].startswith("/tag/"))
        P.insert(last_tag + 1, {"src": "category", "out": f"tag/{t['slug']}/index.html", "path": t["path"], "nav": "resources",
                                "title": t["meta_title"], "desc": "", "og": c["LOGO_STACK"], "name": t["name"], "noindex": True,
                                "canonical": False, "cat": {**t, "kind": "Tag"}})
c["ARTICLE_KEYWORDS"].update(n_kw)
save(CONST, c)
kw = load(DATA / "article_keywords.json")
kw.update(n_kw)
save(DATA / "article_keywords.json", kw)

def get_or_empty(url):
    """The old site's sitemaps and llms.txt answered 404 on 5 Dec 2026. Without them the build uses
    the post's own modified time for the sitemap date and its title and description for llms.txt."""
    try:
        return get(url)
    except urllib.error.HTTPError as e:
        print(f"  {url} answered {e.code}; skipped")
        return ""


lastmod = load(DATA / "old_lastmod.json")
sm = get_or_empty(SITE + "/post-sitemap.xml")
for x in n_pages if sm else []:
    m = re.search(r"<loc>" + re.escape(SITE + x["path"]) + r"</loc>\s*<lastmod>([^<]+)</lastmod>", sm)
    lastmod["urls"][x["path"]] = {"type": "post", "lastmod": m.group(1) if m else x["date"]}
save(DATA / "old_lastmod.json", lastmod)

guids = load(DATA / "post_guids.json")
for p in new:
    guids[p["slug"]] = p["guid"]["rendered"]
save(DATA / "post_guids.json", guids)

llms = load(DATA / "llms.json")
txt = get_or_empty(SITE + "/llms.txt")
LINE = re.compile(r"^- \[(.*?)\]\((https?://[^)]+)\)(?::\s*(.*))?$")
for line in txt.splitlines():
    m = LINE.match(line)
    if m and m.group(2).replace(SITE, "") in {x["path"] for x in n_pages}:
        path = m.group(2).replace(SITE, "")
        llms["names"][path] = _html.unescape(m.group(1)).strip()
        llms["desc"][path] = _html.unescape(m.group(3) or "").strip()
save(DATA / "llms.json", llms)

print("merged:", [x["slug"] for x in n_pages])
print("next: cd web && npm run build && cd .. && python tools/fetch_uploads.py")

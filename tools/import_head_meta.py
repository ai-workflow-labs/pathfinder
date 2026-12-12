"""Write src/data/head_meta.json from the old site capture.

Usage: python tools/import_head_meta.py <old-site-folder>

The social and date tags Rank Math printed in the head of every old page, keyed
by URL path: og:type, og:image width/height/type/alt, og:updated_time and the
article:* tags, and og:description where a page had no meta description. Title, description, canonical and og:image are not here; the
pages already carry those. Product price and stock tags are left out on purpose,
because the shop page is "coming soon" and nothing can be bought from it.
"""
import json
import sys
from pathlib import Path

from bs4 import BeautifulSoup

OLD = Path(sys.argv[1])
DATA = Path(__file__).resolve().parent.parent / "src" / "data"
KEYS = {"og:type": "og_type", "og:image:width": "og_image_width", "og:image:height": "og_image_height",
        "og:image:type": "og_image_type", "og:image:alt": "og_image_alt", "og:updated_time": "og_updated_time",
        "article:published_time": "published", "article:modified_time": "modified", "article:section": "section",
        "og:description": "og_description"}


def path_of(name):
    kind, slug = name[:-5].split("__", 1)
    if kind == "category":
        return "/category/" + slug.split("__")[-1] + "/"
    if kind == "tag":
        return "/tag/" + slug + "/"
    if kind == "product":
        return "/product/" + slug.split("__")[-1] + "/"
    return "/" if slug == "home" else "/" + slug + "/"


out = {}
for f in sorted((OLD / "html").glob("*.html")):
    soup = BeautifulSoup(f.read_text(encoding="utf-8", errors="replace"), "html.parser")
    row = {}
    for m in soup.find_all("meta"):
        key = m.get("property") or m.get("name")
        if key in KEYS and m.get("content") is not None:
            row.setdefault(KEYS[key], m["content"])
        elif key == "article:tag":
            row.setdefault("tags", []).append(m["content"])
    if soup.find("meta", attrs={"name": "description"}):
        row.pop("og_description", None)  # the page's own description is used; this is only for pages without one
    out[path_of(f.name)] = row
(DATA / "head_meta.json").write_text(json.dumps(out, indent=1, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")
print(len(out), "pages;", sorted({r.get("og_type") for r in out.values()}, key=str), [p for p, r in out.items() if r.get("og_type") == "website"])

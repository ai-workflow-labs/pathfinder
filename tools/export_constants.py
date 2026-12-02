"""Write web/data/constants.json: the data that still lives inside build.py, so the React build
reads exactly the same values. Run after any change to those constants (until build.py is retired).

Usage: python tools/export_constants.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.argv = ["build.py"]  # review build values
spec = importlib.util.spec_from_file_location("legacy_build", ROOT / "build.py")
b = importlib.util.module_from_spec(spec)
spec.loader.exec_module(b)

out = {
    "SITE": b.SITE, "WP": b.WP, "BOOK_URL": b.BOOK_URL, "WORKSHOP_URL": b.WORKSHOP_URL, "VIDEO_URL": b.VIDEO_URL,
    "LOGO": b.LOGO, "LOGO_300": b.LOGO_300, "LOGO_600": b.LOGO_600, "LOGO_STACK": b.LOGO_STACK, "ORG_NAME": b.ORG_NAME,
    "SOCIAL": b.SOCIAL, "SOCIAL_ICONS": b.SOCIAL_ICONS, "ICONS": b.ICONS, "ROUTE_SVG": b.ROUTE_SVG,
    "GTAG_SITEKIT": b.GTAG_SITEKIT, "GTM_ID": b.GTM_ID, "TRACKING_HEAD": b.TRACKING_HEAD, "TRACKING_BODY": b.TRACKING_BODY,
    "NAV": b.NAV, "GOOGLE_REVIEWS": b.GOOGLE_REVIEWS, "QUOTES": b.QUOTES, "WORKSHOPS": b.WORKSHOPS,
    "CATEGORIES": b.CATEGORIES, "PLANNER_ARTICLES": b.PLANNER_ARTICLES, "GUIDES": b.GUIDES, "FAQS": b.FAQS, "FP_FAQS": b.FP_FAQS,
    "AUTHORS": b.AUTHORS, "TEAM_AUTHOR": b.TEAM_AUTHOR, "CTA_COPY": b.CTA_COPY, "CTA_BUTTON": b.CTA_BUTTON,
    "CONSENT": b.CONSENT, "ARTICLE_KEYWORDS": b.ARTICLE_KEYWORDS,
    # Every page's meta as the legacy build defines it (path, title, description, share image, flags).
    "PAGES": [{k: v for k, v in p.items() if k in ("src", "out", "path", "nav", "title", "desc", "og", "name", "noindex", "canonical", "person")}
              | ({"post_slug": p["post"]["slug"]} if p["src"] == "post" else {})
              | ({"cat": p["cat"]} if p["src"] == "category" else {})
              | ({"city_slug": p["city"]["path"]} if p["src"] == "city" else {})
              for p in b.PAGES],
}
dest = ROOT / "web" / "data"
dest.mkdir(parents=True, exist_ok=True)
(dest / "constants.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
print("wrote", dest / "constants.json", len(out["PAGES"]), "pages")

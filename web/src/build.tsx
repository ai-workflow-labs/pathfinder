// Static build of the public site: React components rendered to HTML with renderToStaticMarkup.
// Every page of the public site plus robots.txt, the sitemaps, llms.txt and the RSS feed
// (docs/node-react-build-plan.md). This replaced build.py on 2026-12-02 after matching it page for page.
//   npm run build        review build (noindex, no tracking)
//   npm run build:live   live build (indexable, tracking tags)
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { C, LIVE, LOCATIONS, Page, PAGES, POST_PAGES, REPO_DIR, WEB_DIR } from "./data.js";
import { localUploads, markRoe } from "./html.js";
import { Document, TRACKING_BODY_MARK, TRACKING_HEAD_AFTER } from "./components/site.js";
import { PostPageView } from "./pages/post.js";
import { ListingPageView } from "./pages/listing.js";
import { CityPageView } from "./pages/city.js";
import { CONTENT } from "./pages/content/index.js";
import { writeSiteFiles } from "./sitefiles.js";

const OUT = join(WEB_DIR, "out");

/** The page's own content (what goes inside <main>), with the trademark mark applied. */
function mainFor(p: Page, root: string): string {
  if (p.src === "post") {
    const x = POST_PAGES.find((y) => y.slug === p.post_slug);
    if (!x) throw new Error(`no post data for ${p.path}`);
    return markRoe(renderToStaticMarkup(<PostPageView x={x} root={root} pagePath={p.path} />));
  }
  if (p.src === "category") return markRoe(renderToStaticMarkup(<ListingPageView c={p.cat!} root={root} />));
  if (p.src === "city") {
    const c = LOCATIONS.cities.find((y) => y.path === p.city_slug);
    if (!c) throw new Error(`no city data for ${p.path}`);
    return markRoe(renderToStaticMarkup(<CityPageView c={c} root={root} />));
  }
  const Content = CONTENT[p.src];
  if (!Content) throw new Error(`no React page for ${p.src} (${p.path})`);
  return markRoe(renderToStaticMarkup(<Content root={root} page={p} />));
}

function render(p: Page, root: string, main: string) {
  let page = "<!doctype html>\n" + renderToStaticMarkup(<Document page={p} root={root} main={main} />);
  // React adds <link rel="preload" as="image"> for images it sees; the site never asked for these.
  page = page.replace(/<link rel="preload" as="image"[^>]*\/>/g, "");
  if (LIVE) {
    if (!page.includes(TRACKING_HEAD_AFTER) || !page.includes(TRACKING_BODY_MARK)) throw new Error(`tracking placeholder missing on ${p.path}`);
    page = page.replace(TRACKING_HEAD_AFTER, TRACKING_HEAD_AFTER + C.TRACKING_HEAD).replace(TRACKING_BODY_MARK, C.TRACKING_BODY);
  }
  return localUploads(page, root) + "\n";
}

function build() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  cpSync(join(REPO_DIR, "assets"), join(OUT, "assets"), { recursive: true });
  if (existsSync(join(REPO_DIR, "wp-content"))) cpSync(join(REPO_DIR, "wp-content"), join(OUT, "wp-content"), { recursive: true });
  let built = 0;
  for (const p of PAGES) {
    const depth = p.out.split("/").length - 1;
    const root = p.src === "404.html" ? "/" : depth ? "../".repeat(depth) : "./";
    const main = mainFor(p, root);
    const dest = join(OUT, p.out);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, render(p, root, main), "utf-8");
    built++;
  }
  writeFileSync(join(OUT, ".nojekyll"), "", "utf-8");
  writeSiteFiles(OUT);
  console.log(`built ${built} pages into web/out (${LIVE ? "LIVE build" : "review build, noindex"})`);
}

build();

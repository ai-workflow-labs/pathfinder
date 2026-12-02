// robots.txt, the sitemaps (same file names as the old Rank Math ones), llms.txt, the RSS feed
// and favicon.ico. Ported from write_site_files() in build.py. A review build blocks all crawling.
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { C, LIVE, LLMS, OLD_LASTMOD, Page, PAGES, POST_GUIDS, POST_PAGES, POSTS, REPO_DIR, PostPage } from "./data.js";

const S = C.SITE;
const xml = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function lastmod(p: Page) {
  const old = OLD_LASTMOD[p.path]?.lastmod;
  if (old) return old;
  const x = p.src === "post" ? POST_PAGES.find((y) => y.slug === p.post_slug) : undefined;
  return x?.modified_time || x?.published || "";
}
const group = (p: Page) => OLD_LASTMOD[p.path]?.type || (p.src === "post" ? "post" : p.src === "category" ? "category" : "page");

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const two = (n: number) => String(n).padStart(2, "0");
/** RFC 822 date in UTC, as Python's strftime("%a, %d %b %Y %H:%M:%S +0000"). */
function rfc822(x: PostPage) {
  const stamp = x.published || x.date + "T00:00:00+00:00";
  if (!/[+-]\d{2}:\d{2}$|Z$/.test(stamp)) throw new Error(`date without time zone: ${stamp}`);
  const d = new Date(stamp);
  return `${DAY[d.getUTCDay()]}, ${two(d.getUTCDate())} ${MON[d.getUTCMonth()]} ${d.getUTCFullYear()} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}:${two(d.getUTCSeconds())} +0000`;
}

export function writeSiteFiles(out: string) {
  const robots = LIVE ? readFileSync(join(REPO_DIR, "src", "robots-live.txt"), "utf-8")
    : "# Review build: not for search engines. The live build serves the real robots.txt.\nUser-agent: *\nDisallow: /\n";
  writeFileSync(join(out, "robots.txt"), robots, "utf-8");

  // Sitemaps, grouped as on the old site: post, page, product, category.
  const groups = new Map<string, Page[]>();
  for (const p of PAGES) {
    if (p.src === "404.html" || p.noindex) continue;
    const g = group(p);
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g)!.push(p);
  }
  const head = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  const index: string[] = [];
  for (const g of ["post", "page", "product", "category"]) {
    const items = groups.get(g) || [];
    if (!items.length) continue;
    const rows = items.map((p) => `\t<url>\n\t\t<loc>${S}${p.path}</loc>\n` + (lastmod(p) ? `\t\t<lastmod>${lastmod(p)}</lastmod>\n` : "") + "\t</url>\n").join("");
    writeFileSync(join(out, `${g}-sitemap.xml`), head + rows + "</urlset>\n", "utf-8");
    const last = items.map(lastmod).reduce((a, b) => (b > a ? b : a), "");
    index.push(`\t<sitemap>\n\t\t<loc>${S}/${g}-sitemap.xml</loc>\n` + (last ? `\t\t<lastmod>${last}</lastmod>\n` : "") + "\t</sitemap>\n");
  }
  writeFileSync(join(out, "sitemap_index.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + index.join("") + "</sitemapindex>\n", "utf-8");

  // llms.txt in the old Rank Math layout: posts, pages, course platform, products.
  const indexed = new Map(PAGES.filter((p) => p.src !== "404.html" && !p.noindex).map((p) => [p.path, p]));
  const line = (p: Page) => {
    const d = p.path in LLMS.desc ? LLMS.desc[p.path] : p.desc;
    const name = LLMS.names[p.path] || (p.src === "post" ? POST_PAGES.find((y) => y.slug === p.post_slug)!.title : p.name);
    return `- [${name}](${S}${p.path})` + (d ? `: ${d}` : "");
  };
  const posts = POST_PAGES.filter((x) => indexed.has(x.path)).map((x) => indexed.get(x.path)!);
  const isPage = (path: string) => (!["post", "category"].includes(indexed.get(path)!.src) || path === "/blog-page/") && !path.startsWith("/product/");
  const order = LLMS.page_order.filter((path) => indexed.has(path) && isPage(path));
  order.push(...[...indexed.keys()].filter((path) => !order.includes(path) && isPage(path)));
  const lines = [`# ${LLMS.title}`, "", "## Sitemaps", `[XML Sitemap](${S}/sitemap_index.xml): Includes all crawlable and indexable pages.`, "",
    "## Posts", ...posts.map(line), "", "## Pages", ...order.map((path) => line(indexed.get(path)!)), ...LLMS.lms_pages, ""];
  for (const sec of ["Courses", "Lessons", "Quizzes"]) lines.push(`## ${sec}`, ...LLMS.lms_sections[sec], "");
  lines.push("## Products", `- [College Planning Essentials](${S}/product/college-planning-essentials/)`, "");
  writeFileSync(join(out, "llms.txt"), lines.join("\n"), "utf-8");

  // RSS feed of the 10 newest indexable posts, served at /feed/ (vercel.json).
  const items = POST_PAGES.filter((x) => indexed.has(x.path)).slice(0, 10).map((x) => {
    const excerpt = POSTS.find((a) => a.slug === x.slug)?.excerpt ?? "";
    const names = [...(x.categories || []).map((c) => c.name), ...(x.tags || [])];
    const cats = names.map((c) => `\t\t<category><![CDATA[${c}]]></category>\n`).join("");
    const body = x.body.split("]]>").join("]]]]><![CDATA[>");
    return `\t<item>\n\t\t<title>${xml(x.title)}</title>\n\t\t<link>${S}${x.path}</link>\n`
      + `\t\t<dc:creator><![CDATA[${x.author || C.ORG_NAME}]]></dc:creator>\n\t\t<pubDate>${rfc822(x)}</pubDate>\n${cats}`
      + `\t\t<guid isPermaLink="false">${xml(POST_GUIDS[x.slug] || S + x.path)}</guid>\n`
      + `\t\t<description><![CDATA[${excerpt}]]></description>\n`
      + `\t\t<content:encoded><![CDATA[${body}]]></content:encoded>\n\t</item>\n`;
  });
  const newest = POST_PAGES.length ? rfc822(POST_PAGES[0]) : "";
  writeFileSync(join(out, "feed.xml"),
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" '
    + 'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n'
    + `\t<title>Pathfinders Advisors</title>\n\t<atom:link href="${S}/feed/" rel="self" type="application/rss+xml" />\n`
    + `\t<link>${S}</link>\n\t<description>Career First. College Second. &#124; Education Investment Advisors</description>\n`
    + `\t<lastBuildDate>${newest}</lastBuildDate>\n\t<language>en-US</language>\n`
    + `<image>\n\t<url>${C.WP}2025/01/cropped-Pathfinders_hor_RGB-32x32.png</url>\n\t<title>Pathfinders Advisors</title>\n`
    + `\t<link>${S}</link>\n\t<width>32</width>\n\t<height>32</height>\n</image>\n`
    + items.join("") + "</channel>\n</rss>\n", "utf-8");

  // favicon.ico: the old site redirected it to the 32px PNG; this is a real .ico of the same icon.
  copyFileSync(join(REPO_DIR, "assets", "favicon.ico"), join(out, "favicon.ico"));
}

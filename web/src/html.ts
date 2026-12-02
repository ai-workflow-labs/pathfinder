// String helpers ported from build.py so both builds produce the same markup.
import { BUILT_PATHS, C, IMAGE_ALTS, uploadExists } from "./data.js";

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

export function unescapeHtml(s: string) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, g: string) => {
    if (g[0] === "#") return String.fromCodePoint(g[1].toLowerCase() === "x" ? parseInt(g.slice(2), 16) : parseInt(g.slice(1), 10));
    const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“" };
    return named[g.toLowerCase()] ?? m;
  });
}

/** Relative link to a page this site builds, else the page on the live site. */
export const link = (path: string, root: string) => (BUILT_PATHS.has(path) ? root + path.replace(/^\//, "") : C.SITE + path);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function fmtDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export const icon = (name: string) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  C.ICONS[name] + "</svg>";

/** Trademark mark after every visible "Return on Education" and "ROE" (text between tags only).
 *  A ™ the author already typed after the term is replaced by this mark, so it never shows twice. */
const TM = '<sup class="tm">&trade;</sup>';
export function markRoe(markup: string) {
  return markup
    .split(/(<[^>]+>)/)
    .map((part, i) => (i % 2 === 0 ? part.replace(/\b(Return on Education|ROE)\b(?:™|&trade;|&#8482;|&#x2122;)?/g, (_m, term: string) => term + TM) : part))
    .join("");
}

/** Uploads this repo holds are served from its own wp-content/ (same paths as the old site). */
export function localUploads(page: string, root: string) {
  const WP = C.WP.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
  page = page.replace(new RegExp(`((?:src|srcset|href|poster)=")${WP}([^"]*)"`, "gi"), (m, attr: string, rest: string) => {
    const path = rest.split("#")[0].split("?")[0];
    return uploadExists(path) ? `${attr}${root}wp-content/uploads/${rest}"` : m;
  });
  // React writes the attribute as srcSet, so the match ignores case.
  return page.replace(/(srcset=")([^"]*)"/gi, (_m, attr: string, set: string) =>
    attr + set.replace(new RegExp(`${WP}([^\\s,"]+)`, "g"), (c, path: string) => (uploadExists(path) ? `${root}wp-content/uploads/${path}` : c)) + '"');
}

/** Old-domain or root-relative links in post bodies point at pages this site builds. */
export function localLinks(body: string, root: string) {
  return body.replace(/href="(?:https?:\/\/(?:www\.)?pathfindersadvisors\.com)?(\/[^"#?]*)?([#?][^"]*)?"/g, (m, p1?: string, p2?: string) => {
    let path = p1 || "/";
    const rest = p2 || "";
    if (!m.startsWith('href="http') && !m.startsWith('href="/')) return m;
    const last = path.split("/").pop() || "";
    if (!path.endsWith("/") && !last.includes(".")) path += "/";
    return BUILT_PATHS.has(path) ? `href="${link(path, root)}${rest}"` : m;
  });
}

/** Alt text for post images that came over with an empty alt (src/data/image_alts.json). */
export function fillAlts(body: string) {
  return body.replace(/<img [^>]*>/g, (tag) => {
    const src = (tag.match(/src="([^"]+)"/)?.[1] || "").split("uploads/").pop() || "";
    if (!(src in IMAGE_ALTS) || /alt="[^"]+"/.test(tag)) return tag;
    const alt = `alt="${esc(IMAGE_ALTS[src])}"`;
    return tag.includes('alt=""') ? tag.replace('alt=""', alt) : tag.replace("<img ", `<img ${alt} `);
  });
}

/** id on every h2 so the table of contents can link to it. */
export function addHeadingIds(body: string): [string, [string, string][]] {
  const toc: [string, string][] = [];
  const used = new Set<string>();
  const out = body.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "");
    let slug = unescapeHtml(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "section";
    while (used.has(slug)) slug += "-2";
    used.add(slug);
    toc.push([slug, text]);
    return `<h2${attrs} id="${slug}">${inner}</h2>`;
  });
  return [out, toc];
}

/** True when the post body already shows this image (any WordPress size of it). */
export function inBody(img: string, body: string) {
  const file = img.split("/").pop() || "";
  const dot = file.lastIndexOf(".");
  const stem = file.slice(0, dot).replace(/-\d+x\d+$/, "");
  const ext = file.slice(dot + 1);
  const re = new RegExp(`<img [^>]*src="[^"]*/${stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:-\\d+x\\d+)?\\.${ext}"`);
  return re.test(body);
}

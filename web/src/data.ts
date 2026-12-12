// All content the site is built from. Phase 1 reads the same JSON files as the legacy Python
// build (src/data) plus web/data/constants.json (site constants and the page list; edit it directly).
import { readFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const WEB_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const REPO_DIR = resolve(WEB_DIR, "..");
const read = <T,>(p: string): T => JSON.parse(readFileSync(p, "utf-8")) as T;
const data = <T,>(name: string): T => read<T>(join(REPO_DIR, "src", "data", name));

export type Cat = { slug: string; name: string };
export type PostPage = {
  slug: string; path: string; title: string; date: string; modified: string; categories: Cat[]; body: string;
  meta_title?: string; desc?: string; robots?: string; canonical?: string; og?: string; og_alt?: string;
  published?: string; modified_time?: string; section?: string; tags?: string[]; author?: string; h1?: string;
};
export type PostSummary = { title: string; slug: string; date: string; image: string; alt: string; topics: string[]; excerpt: string };
export type Page = {
  src: string; out: string; path: string; nav: string; title: string; desc: string; og: string; name: string;
  noindex?: boolean; canonical?: boolean | null; person?: [string, string]; post_slug?: string; city_slug?: string;
  cat?: { slug: string; name: string; path: string; description?: string; kind?: string; posts?: string[] };
};
type Constants = {
  SITE: string; WP: string; BOOK_URL: string; WORKSHOP_URL: string; VIDEO_URL: string; LOGO: string;
  LOGO_STACK: string; ORG_NAME: string; SOCIAL: Record<string, string>; SOCIAL_ICONS: Record<string, string>;
  ICONS: Record<string, string>; ROUTE_SVG: string; TRACKING_HEAD: string; TRACKING_BODY: string;
  NAV: [string, string, string][]; GOOGLE_REVIEWS: [string, string][]; QUOTES: Record<string, { name: string; meta: string; text: string }>;
  WORKSHOPS: [string, string, string][]; CATEGORIES: string[]; PLANNER_ARTICLES: string[];
  GUIDES: [string, string, string][]; FAQS: [string, string[]][]; FP_FAQS: [string, string[]][];
  AUTHORS: Record<string, { name?: string; img: string; role: string; page: string; bio: string }>;
  TEAM_AUTHOR: { name: string; img: string; role: string; page: string; bio: string };
  CTA_COPY: Record<string, [string, string, string]>; CTA_BUTTON: Record<string, string>;
  ARTICLE_KEYWORDS: Record<string, string[]>; PAGES: Page[];
};

export const C = read<Constants>(join(WEB_DIR, "data", "constants.json"));
export const LIVE = process.argv.includes("--live");

export const POSTS = data<PostSummary[]>("posts.json");
export const POST_PAGES = data<PostPage[]>("post_pages.json");
for (const fix of data<{ fixes: { slug: string; remove: string }[] }>("content_fixes.json").fixes) {
  const post = POST_PAGES.find((x) => x.slug === fix.slug)!;
  if (post.body.split(fix.remove).length !== 2) throw new Error(`content fix no longer matches: ${fix.slug}`);
  post.body = post.body.replace(fix.remove, "");
}
export const PHOTOS = data<{ posts: Record<string, { name: string; alt: string; title: string }> }>("photos.json");
export const IMAGE_ALTS = data<{ alts: Record<string, string> }>("image_alts.json").alts;
/** Rank Math's social and date head tags from the old site, by path (tools/import_head_meta.py). */
export type HeadMeta = { og_type?: string; og_image_width?: string; og_image_height?: string; og_image_type?: string; og_image_alt?: string;
  og_updated_time?: string; published?: string; modified?: string; section?: string; tags?: string[]; og_description?: string };
export const HEAD_META = data<Record<string, HeadMeta>>("head_meta.json");
/** The site-wide schema block the old site added on every page through WPCode ("Global Schema Markup"),
 *  copied unchanged from the old home page. It goes out as its own script, as it did there. */
export const GLOBAL_SCHEMA = data<object>("global_schema.json");
export const TAG_PAGES = data<{ slug: string; name: string; path: string; posts: string[] }[]>("tags.json");
export const FAQ_PAGE = data<{ q: string; a: string[] }[]>("faq_page.json");
export const TESTIMONIALS = data<{ name: string; meta?: string; text: string }[]>("testimonials.json");
export const OLD_SITEMAP = data<{ path: string; text: string }[]>("old_sitemap.json");
export const SITE_PAGES = data<{ path: string; title: string }[]>("site_pages.json");
/** One item in a city page section: a card (title, text, more), a quote (text, by, where), a stat (value, label) or a FAQ (q, a). */
export type CityItem = { title?: string; text?: string; more?: string[]; by?: string; where?: string; value?: string; label?: string; q?: string; a?: string };
export type CitySection = {
  kind: string; eyebrow?: string; heading: string; intro?: string[]; button?: string;
  items?: CityItem[]; ready?: { heading: string; text: string; button?: string }; stats?: { value: string; label: string }[];
};
export type City = { slug: string; path: string; title: string; desc: string; og: string; h1: string; lead: string; hero_links?: string[]; sections: CitySection[] };
export const LOCATIONS = data<{ hub: { path: string; title: string; desc: string; og: string; lines: [string, string][] }; cities: City[] }>("locations.json");
export const LLMS = data<{ title: string; names: Record<string, string>; desc: Record<string, string>; page_order: string[]; lms_pages: string[]; lms_sections: Record<string, string[]> }>("llms.json");
export const OLD_LASTMOD = data<{ urls: Record<string, { type?: string; lastmod?: string }> }>("old_lastmod.json").urls;
export const POST_GUIDS = data<Record<string, string>>("post_guids.json");
export const PAGES = C.PAGES;
export const BUILT_PATHS = new Set(PAGES.filter((p) => p.src !== "404.html").map((p) => p.path));
export const uploadExists = (rel: string) => existsSync(join(REPO_DIR, "wp-content", "uploads", rel));

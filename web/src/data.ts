// All content the site is built from. Phase 1 reads the same JSON files as the legacy Python
// build (src/data) plus web/data/constants.json (exported from build.py by tools/export_constants.py).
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
  noindex?: boolean; canonical?: boolean | null; person?: [string, string]; post_slug?: string;
  cat?: { slug: string; name: string; path: string; description?: string; kind?: string; posts?: string[] };
};
type Constants = {
  SITE: string; WP: string; BOOK_URL: string; WORKSHOP_URL: string; VIDEO_URL: string; LOGO: string; LOGO_300: string;
  LOGO_600: string; LOGO_STACK: string; ORG_NAME: string; SOCIAL: Record<string, string>; SOCIAL_ICONS: Record<string, string>;
  ICONS: Record<string, string>; ROUTE_SVG: string; TRACKING_HEAD: string; TRACKING_BODY: string;
  NAV: [string, string, string][]; GOOGLE_REVIEWS: [string, string][]; QUOTES: Record<string, { name: string; meta: string; text: string }>;
  WORKSHOPS: [string, string, string][]; CATEGORIES: string[]; PLANNER_ARTICLES: string[];
  AUTHORS: Record<string, { name?: string; img: string; role: string; page: string; bio: string }>;
  TEAM_AUTHOR: { name: string; img: string; role: string; page: string; bio: string };
  CTA_COPY: Record<string, [string, string, string]>; CTA_BUTTON: Record<string, string>; CONSENT: string;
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
export const TAG_PAGES = data<{ slug: string; name: string; path: string; posts: string[] }[]>("tags.json");
export const PAGES = C.PAGES;
export const BUILT_PATHS = new Set(PAGES.filter((p) => p.src !== "404.html").map((p) => p.path));
export const uploadExists = (rel: string) => existsSync(join(REPO_DIR, "wp-content", "uploads", rel));

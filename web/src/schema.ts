// JSON-LD, ported from schema_for() in build.py. Phase 1 covers posts, archives and plain pages.
import { C, Page, POST_PAGES } from "./data.js";

const S = C.SITE;
const org = () => ({
  "@type": "Organization", "@id": S + "/#organization", name: C.ORG_NAME,
  alternateName: ["Pathfinders Advisors", "Pathfinders", "College Liftoff"], url: S + "/",
  logo: { "@type": "ImageObject", "@id": S + "/#logo", url: C.LOGO, width: 1522, height: 320, caption: "Pathfinders Advisors" },
  image: { "@id": S + "/#logo" },
  description: "Education Investment Advisors. We help planning-oriented families make smarter education investments by discovering the right career before choosing the right educational pathway.",
  slogan: "Career First. College Second.", foundingDate: "2009",
  founder: { "@type": "Person", "@id": S + "/about/#aaron-greene", name: "Aaron Greene" },
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["Return on Education (ROE)", "Education investment planning", "College admissions", "Career exploration for high school students", "College planning", "Financial aid", "FAFSA", "CSS Profile", "Merit scholarships", "College application essays", "SAT", "ACT", "Education return on investment"],
  sameAs: Object.values(C.SOCIAL),
});
const website = () => ({ "@type": "WebSite", "@id": S + "/#website", url: S + "/", name: "Pathfinders Advisors", alternateName: C.ORG_NAME, publisher: { "@id": S + "/#organization" }, inLanguage: "en-US" });
export function webpage(p: Page, type = "WebPage") {
  const url = S + p.path;
  const node: Record<string, unknown> = { "@type": type, "@id": url + "#webpage", url, name: p.title, description: p.desc, isPartOf: { "@id": S + "/#website" }, about: { "@id": S + "/#organization" }, inLanguage: "en-US", primaryImageOfPage: { "@type": "ImageObject", url: p.og } };
  if (p.path !== "/") node.breadcrumb = { "@id": url + "#breadcrumb" };
  return node;
}
export const breadcrumb = (p: Page) => ({ "@type": "BreadcrumbList", "@id": S + p.path + "#breadcrumb", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: S + "/" }, { "@type": "ListItem", position: 2, name: p.name, item: S + p.path }] });

export function schemaFor(p: Page): string {
  const g: unknown[] = [org(), website()];
  if (p.src === "post") {
    const x = POST_PAGES.find((y) => y.slug === p.post_slug)!;
    g.push(webpage(p), breadcrumb(p), {
      "@type": "BlogPosting", "@id": S + p.path + "#article", headline: x.title, description: p.desc, image: p.og,
      datePublished: x.published || x.date, dateModified: x.modified_time || x.published || x.date,
      author: { "@type": "Person", name: x.author || C.ORG_NAME }, publisher: { "@id": S + "/#organization" },
      mainEntityOfPage: { "@id": S + p.path + "#webpage" }, articleSection: x.section || "", keywords: (x.tags || []).join(", "), inLanguage: "en-US",
    });
  } else if (p.src === "category") {
    g.push(webpage(p, "CollectionPage"), breadcrumb(p));
  } else if (p.src !== "404.html") {
    g.push(webpage(p), breadcrumb(p));
  } else {
    g.push(webpage(p));
  }
  return pyJson({ "@context": "https://schema.org", "@graph": g }).replace(/<\//g, "<\\/");
}

/** json.dumps(data, ensure_ascii=False, indent=1) with Python's separators, so the output is byte-identical. */
export function pyJson(v: unknown, ind = 0): string {
  const pad = " ".repeat(ind + 1), end = " ".repeat(ind);
  if (v === null) return "null";
  if (Array.isArray(v)) return v.length ? "[\n" + v.map((x) => pad + pyJson(x, ind + 1)).join(",\n") + "\n" + end + "]" : "[]";
  if (typeof v === "object") {
    const e = Object.entries(v as Record<string, unknown>);
    return e.length ? "{\n" + e.map(([k, x]) => pad + JSON.stringify(k) + ": " + pyJson(x, ind + 1)).join(",\n") + "\n" + end + "}" : "{}";
  }
  return JSON.stringify(v);
}

// JSON-LD for every page, ported from schema_for() in build.py. Key order follows the Python
// dicts so the output is byte-identical.
import { C, FAQ_PAGE, LOCATIONS, Page, POST_PAGES, POSTS } from "./data.js";
import { upcomingWorkshops } from "./components/site.js";

type Node = Record<string, unknown>;
const S = C.SITE;
const org = (): Node => ({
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
const website = (): Node => ({ "@type": "WebSite", "@id": S + "/#website", url: S + "/", name: "Pathfinders Advisors", alternateName: C.ORG_NAME, publisher: { "@id": S + "/#organization" }, inLanguage: "en-US" });
export function webpage(p: Page, type = "WebPage"): Node {
  const url = S + p.path;
  const node: Node = { "@type": type, "@id": url + "#webpage", url, name: p.title, description: p.desc, isPartOf: { "@id": S + "/#website" }, about: { "@id": S + "/#organization" }, inLanguage: "en-US", primaryImageOfPage: { "@type": "ImageObject", url: p.og } };
  if (p.path !== "/") node.breadcrumb = { "@id": url + "#breadcrumb" };
  return node;
}
export const breadcrumb = (p: Page): Node => ({ "@type": "BreadcrumbList", "@id": S + p.path + "#breadcrumb", itemListElement: [
  { "@type": "ListItem", position: 1, name: "Home", item: S + "/" }, { "@type": "ListItem", position: 2, name: p.name, item: S + p.path }] });

const faqNode = (p: Page, faqs: [string, string[]][] = C.FAQS): Node => ({
  "@type": "FAQPage", "@id": S + p.path + "#faq", isPartOf: { "@id": S + p.path + "#webpage" },
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.join(" ") } })),
});

function person(pid: string, name: string, job: string | null, desc: string, img: string, extra?: Node): Node {
  const n: Node = { "@type": "Person", "@id": S + "/about/#" + pid, name, jobTitle: job, description: desc, image: img, worksFor: { "@id": S + "/#organization" }, url: S + "/about/" };
  if (!job) delete n.jobTitle;
  return { ...n, ...extra };
}

const service = (sid: string, name: string, desc: string, audience: string, stype: string): Node => ({
  "@type": "Service", "@id": S + sid, name, serviceType: stype, description: desc, provider: { "@id": S + "/#organization" },
  areaServed: { "@type": "Country", name: "United States" }, audience: { "@type": "Audience", audienceType: audience },
});

const pad = (n: number) => String(n).padStart(2, "0");
/** Upcoming workshops as events. A workshop lasts one hour; times keep their own time zone offset. */
function eventNodes(): Node[] {
  return upcomingWorkshops().map((w) => {
    const end = new Date(Date.UTC(w.y, w.m - 1, w.d, w.hh + 1, w.mi, w.ss));
    const endIso = `${end.getUTCFullYear()}-${pad(end.getUTCMonth() + 1)}-${pad(end.getUTCDate())}T${pad(end.getUTCHours())}:${pad(end.getUTCMinutes())}:${pad(end.getUTCSeconds())}${w.offset}`;
    const id = w.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") + "-" + `${w.y}${pad(w.m)}${pad(w.d)}`;
    return {
      "@type": "EducationEvent", "@id": S + "/workshops/#" + id, name: `${w.title} | Free Virtual Workshop for Families`,
      description: "A free virtual workshop for parents of high school students on career-first college planning: choosing a career direction, the right educational pathway and a strategy to fund it.",
      startDate: w.iso, endDate: endIso, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: { "@type": "VirtualLocation", url: C.WORKSHOP_URL }, image: [C.WP + "2026/07/Webinars-image.jpg-1024x683.jpeg"],
      organizer: { "@id": S + "/#organization" }, performer: { "@id": S + "/about/#aaron-greene" }, isAccessibleForFree: true,
      audience: { "@type": "Audience", audienceType: "Parents of high school students" },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock", url: C.WORKSHOP_URL, validFrom: "2026-07-01T00:00:00-04:00" },
    };
  });
}

const PARENTS = "Parents of high school students and students in grades 9 to 12";
const ADVISING = "College admissions and career planning consulting";

export function schemaFor(p: Page): string {
  const g: Node[] = [org(), website()];
  const key = p.src;
  if (key === "index.html") {
    const svc = service("/#college-career-advising", "College & Career Advising",
      "1:1 virtual coaching for high school students and parents: career discovery, college selection, essays and applications, timeline management and financial aid strategy.", PARENTS, ADVISING);
    svc.hasOfferCatalog = { "@type": "OfferCatalog", name: "Pathfinders services", itemListElement: [
      { "@type": "Offer", price: "0", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "Complimentary Family Strategy Call" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "1:1 Virtual College & Career Coaching" } },
      { "@type": "Offer", itemOffered: { "@type": "Course", name: "The Pathfinders College & Career Planning Course", provider: { "@id": S + "/#organization" } } },
      { "@type": "Offer", price: "0", priceCurrency: "USD", itemOffered: { "@type": "Service", name: "Free Virtual College & Career Planning Workshops" } },
    ] };
    g.push(webpage(p), svc, faqNode(p));
  } else if (key === "educators.html") {
    g.push(webpage(p), breadcrumb(p), service("/educators/#service", "College & Career Planning Support for School Counselors",
      "Personalized career discovery and college planning for high school students, so counselors with large caseloads can focus where they make the most impact.",
      "High school counselors and educators", "College and career readiness support"));
  } else if (key === "financial-planners.html") {
    g.push(webpage(p), breadcrumb(p), service("/financial-planners/#service", "College Planning Partnership for Financial Planners",
      "A wealth-protection and education planning partner for financial advisors: career-first college selection and financial aid strategy that helps client families invest education dollars with discipline, reduce unnecessary student debt and maximize Return on Education (ROE).",
      "Financial planners and wealth advisors", "College financial aid planning"), faqNode(p, C.FP_FAQS));
  } else if (key === "workshops.html") {
    g.push(webpage(p), breadcrumb(p), ...eventNodes());
  } else if (key === "resources.html") {
    const page = webpage(p, "CollectionPage");
    page.mainEntity = { "@type": "ItemList", itemListElement: POSTS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${S}/${a.slug}/`, name: a.title })) };
    g.push(page, breadcrumb(p));
  } else if (key === "about.html") {
    g.push(webpage(p, "AboutPage"), breadcrumb(p),
      person("aaron-greene", "Aaron Greene", "Founder & Lead Advisor",
        "College planning advisor with 16 years of experience and a degree in mechanical engineering. Creator of the Pathfinders Career-First methodology.",
        C.WP + "2025/04/image3.png", { knowsAbout: ["College planning", "Career exploration", "Financial aid strategy"] }),
      person("susan-cornish", "Susan Cornish", null,
        "19 years in corporate America, a degree in economics and more than 15 years as an entrepreneur. Helps families tackle college and career planning with no regrets.",
        C.WP + "2025/04/image2.png"),
      person("aly-foster", "Aly Foster", null,
        "Degree in business administration and more than a decade of experience guiding families to personalized decisions.", C.WP + "2025/04/image4.png"),
      { "@type": "Course", "@id": S + "/about/#course", name: "The Pathfinders College & Career Planning Course",
        description: "A self-paced, online course that supports college applicants through every phase of finding a career and applying to the most suitable college.",
        provider: { "@id": S + "/#organization" }, inLanguage: "en-US" });
  } else if (key === "contact-us.html") {
    g.push(webpage(p, "ContactPage"), breadcrumb(p));
  } else if (key === "city") {
    const c = LOCATIONS.cities.find((x) => x.path === p.city_slug)!;
    const place = c.h1.replace("College & Career Planning in ", "").split(" College")[0];
    const svc = service(p.path + "#service", "College & Career Planning in " + place, p.desc, PARENTS, ADVISING);
    svc.areaServed = { "@type": "City", name: place };
    g.push(webpage(p), breadcrumb(p), svc);
    const faq = c.sections.find((x) => x.kind === "faq");
    if (faq) {
      g.push({ "@type": "FAQPage", "@id": S + p.path + "#faq", isPartOf: { "@id": S + p.path + "#webpage" },
        mainEntity: (faq.items || []).map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
    }
  } else if (key === "faq.html") {
    const page = webpage(p, "FAQPage");
    page.mainEntity = FAQ_PAGE.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a.join(" ") } }));
    g.push(page, breadcrumb(p));
  } else if (p.person) {
    const [pid, pname] = p.person;
    const page = webpage(p, "ProfilePage");
    page.mainEntity = { "@id": S + "/about/#" + pid };
    g.push(page, breadcrumb(p), person(pid, pname, null, p.desc, p.og));
  } else if (key === "post") {
    const x = POST_PAGES.find((y) => y.slug === p.post_slug)!;
    g.push(webpage(p), breadcrumb(p), {
      "@type": "BlogPosting", "@id": S + p.path + "#article", headline: x.title, description: p.desc, image: p.og,
      datePublished: x.published || x.date, dateModified: x.modified_time || x.published || x.date,
      author: { "@type": "Person", name: x.author || C.ORG_NAME }, publisher: { "@id": S + "/#organization" },
      mainEntityOfPage: { "@id": S + p.path + "#webpage" }, articleSection: x.section || "", keywords: (x.tags || []).join(", "), inLanguage: "en-US",
    });
  } else if (key === "category") {
    g.push(webpage(p, "CollectionPage"), breadcrumb(p));
  } else if (key !== "404.html") {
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

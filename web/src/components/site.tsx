// Page frame shared by every page: head, announcement bar, header, footer. Ported from layout(),
// announce_bar(), header() and footer() in build.py.
import { C, GLOBAL_SCHEMA, HEAD_META, LIVE, Page, POST_PAGES } from "../data.js";
import { esc, link } from "../html.js";
import { schemaFor } from "../schema.js";

export const NOW = new Date();
export const VERSION = NOW.toISOString().replace(/\D/g, "").slice(0, 14);

/** Where the vendor tracking snippets go in, after rendering, so they go out verbatim. React writes all
 *  meta and link tags first in the head and moves them out of the body, so the head snippet is placed
 *  right after the theme-color tag (as in the old layout) and the body one at a <template> placeholder. */
export const TRACKING_HEAD_AFTER = '<meta name="theme-color" content="#003D51"/>';
export const TRACKING_BODY_MARK = '<template data-pf-mark="tracking-body"></template>';

export const Icon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: C.ICONS[name] }} />
);

const ROUTE_INNER = C.ROUTE_SVG.trim().replace(/^<div class="hero-route route-draw" aria-hidden="true">/, "").replace(/<\/div>$/, "");
/** The drawn route line behind hero sections and CTA bands. */
export const Route = () => <div className="hero-route route-draw" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ROUTE_INNER }} />;

export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** Workshops still to come, with their date parts as written in their own time zone (the ISO offset). */
export function upcomingWorkshops() {
  return C.WORKSHOPS.filter(([, iso]) => Date.parse(iso) > NOW.getTime()).map(([title, iso, shown]) => {
    const [, y, m, d, hh, mi, ss, offset] = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})([+-]\d{2}:\d{2})$/)!.map((x, i) => (i && i < 7 ? Number(x) : x)) as [string, number, number, number, number, number, number, string];
    const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const text = (root: string) => `Free virtual workshop: <strong>${esc(title)}</strong>, ${DAYS[weekday].slice(0, 3)} ${MONTHS[m - 1].slice(0, 3)} ${d} at ${shown}. <a href="${root}workshops/">Reserve a seat</a>`;
    return { title, iso, shown, y, m, d, hh, mi, ss, offset, weekday, text };
  });
}

function AnnounceBar({ root }: { root: string }) {
  const items = upcomingWorkshops();
  const text = items.length ? items[0].text(root) : `Free virtual workshops for families. <a href="${root}workshops/">See upcoming dates</a>`;
  return (
    <div className="utility-bar"><div className="container">
      <p className="utility-announce" style={{ margin: 0 }}><span className="dot" aria-hidden="true"></span>
        <span data-announce="" data-fallback={`${root}workshops/`} dangerouslySetInnerHTML={{ __html: text }} /></p>
      {items.map((w) => <template key={w.iso} data-announce-item={w.iso} dangerouslySetInnerHTML={{ __html: w.text(root) }} />)}
      <nav className="utility-links" aria-label="Course account"><a href={`${C.SITE}/log-in/`}>Course login</a><a href={`${C.SITE}/register/`}>Register</a></nav>
    </div></div>
  );
}

function Header({ page, root }: { page: Page; root: string }) {
  return (
    <header className="site-header"><div className="container header-inner">
      <a className="brand" href={root} aria-label="Pathfinders Advisors home">
        <img src={`${root}assets/img/logo/pathfinders-horizontal-200.png`} srcSet={`${root}assets/img/logo/pathfinders-horizontal-200.png 200w, ${root}assets/img/logo/pathfinders-horizontal-400.png 400w, ${root}assets/img/logo/pathfinders-horizontal-600.png 600w, ${root}assets/img/logo/pathfinders-horizontal.png 934w`} sizes="(max-width: 1240px) 176px, 200px" width="200" height="42" alt="Pathfinders College & Career Advisors" /></a>
      <nav className="main-nav" id="main-nav" aria-label="Main">
        <button className="nav-close" type="button" aria-label="Close menu"><Icon name="close" /></button>
        <ul>
          {C.NAV.map(([key, label, href]) => <li key={key}><a href={root + href} aria-current={key === page.nav ? "page" : undefined}>{label}</a></li>)}
          <li className="desktop-hide"><a href={`${root}contact-us/`} aria-current={page.nav === "contact" ? "page" : undefined}>Contact</a></li>
          <li className="mobile-only"><a className="btn" href={`${root}contact-us/#book`}>Book a free strategy call</a></li>
          <li className="mobile-only nav-sub"><a href={`${C.SITE}/log-in/`}>Course login</a></li>
          <li className="mobile-only"><a href={`${C.SITE}/register/`} style={{ fontSize: ".95rem", color: "var(--muted)" }}>Register for the course</a></li>
        </ul>
      </nav>
      <div className="header-cta"><a className="btn btn-sm" href={`${root}contact-us/#book`}>Book a free call</a>
        <button className="nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Open menu"><Icon name="menu" /></button></div>
    </div></header>
  );
}

const socialName = (k: string) => (k === "youtube" ? "YouTube" : k[0].toUpperCase() + k.slice(1).toLowerCase());

function Footer({ root }: { root: string }) {
  return (
    <footer className="site-footer"><div className="container"><div className="footer-grid">
      <div className="footer-brand"><img src={`${root}assets/img/logo/pathfinders-horizontal-400.png`} srcSet={`${root}assets/img/logo/pathfinders-horizontal-200.png 200w, ${root}assets/img/logo/pathfinders-horizontal-400.png 400w, ${root}assets/img/logo/pathfinders-horizontal-600.png 600w, ${root}assets/img/logo/pathfinders-horizontal.png 934w`} sizes="210px" width="210" height="44" alt="Pathfinders College & Career Advisors" loading="lazy" />
        <p className="tagline">Career First. College Second.</p>
        <p>Education investment advisors helping families across the United States plan the right career, college and funding path since 2009.</p>
        <p>Join the Career First College Second movement.</p></div>
      <div><h2>Who we help</h2><ul><li><a href={root}>Families &amp; students</a></li><li><a href={`${root}educators/`}>School counselors &amp; educators</a></li><li><a href={`${root}financial-planners/`}>Financial planners</a></li></ul></div>
      <div><h2>Learn</h2><ul><li><a href={`${root}workshops/`}>Free workshops</a></li><li><a href={`${root}resources/`}>Knowledge base</a></li><li><a href={`${root}#free-guides`}>Free guides</a></li><li><a href={`${C.SITE}/log-in/`}>Course login</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href={`${root}about/`}>About us</a></li><li><a href={`${root}contact-us/`}>Contact</a></li><li><a href={`${root}contact-us/#book`}>Book a strategy call</a></li></ul></div>
      <div className="footer-social-row"><div className="socials">
        {Object.entries(C.SOCIAL).map(([k, u]) => (
          <a key={k} href={u} target="_blank" rel="noopener" aria-label={`Pathfinders on ${socialName(k)}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: C.SOCIAL_ICONS[k] }} /></a>))}
      </div><p className="footer-line">Career First. College Second. | Education Investment Advisors</p></div>
    </div>
      <div className="footer-bottom"><p style={{ margin: 0 }}>&copy; <span data-year="">{NOW.getUTCFullYear()}</span> Pathfinders College &amp; Career Advisors LLC. All rights reserved.</p>
        <nav aria-label="Legal"><a href={link("/privacy-policy/", root)}>Privacy Policy</a><a href={link("/terms-of-service/", root)}>Terms of Service</a><a href={link("/html-sitemap/", root)}>Sitemap</a></nav></div>
    </div></footer>
  );
}

/** The whole document. `main` is the page's own markup, already rendered and marked. */
export function Document({ page, root, main }: { page: Page; root: string; main: string }) {
  const canonical = C.SITE + (page.src !== "404.html" ? page.path : "/");
  // Same wording and order as Rank Math printed on the old site.
  const robots = !LIVE ? "noindex, nofollow" : page.noindex ? "follow, noindex" : "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large";
  // Social and date tags: the old page's values where there was one, otherwise the post's own data.
  const hm = HEAD_META[page.path] || {};
  const post = page.post_slug ? POST_PAGES.find((x) => x.slug === page.post_slug) : undefined;
  const ogDesc = page.desc || hm.og_description || "";
  const imageAlt = hm.og_image_alt || post?.og_alt;
  const published = post?.published || hm.published;
  const modified = post?.modified_time || hm.modified;
  const section = post?.section || hm.section;
  const tags = post?.tags || hm.tags || [];
  return (
    <html lang="en-US" className="no-js">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{page.title}</title>
        {page.desc ? <meta name="description" content={page.desc} /> : null}
        <meta name="robots" content={robots} />
        {page.canonical === false ? null : <link rel="canonical" href={canonical} />}
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content={hm.og_type || (page.path === "/" ? "website" : "article")} />
        <meta property="og:site_name" content="Pathfinders Advisors" />
        <meta property="og:title" content={page.title} />
        {ogDesc ? <meta property="og:description" content={ogDesc} /> : null}
        <meta property="og:url" content={canonical} />
        {tags.map((t) => <meta key={t} property="article:tag" content={t} />)}
        {section ? <meta property="article:section" content={section} /> : null}
        {hm.og_updated_time ? <meta property="og:updated_time" content={hm.og_updated_time} /> : null}
        <meta property="og:image" content={page.og} />
        <meta property="og:image:secure_url" content={page.og} />
        {hm.og_image_width ? <meta property="og:image:width" content={hm.og_image_width} /> : null}
        {hm.og_image_height ? <meta property="og:image:height" content={hm.og_image_height} /> : null}
        {imageAlt ? <meta property="og:image:alt" content={imageAlt} /> : null}
        {hm.og_image_type ? <meta property="og:image:type" content={hm.og_image_type} /> : null}
        {published ? <meta property="article:published_time" content={published} /> : null}
        {modified ? <meta property="article:modified_time" content={modified} /> : null}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={page.title} />
        {ogDesc ? <meta name="twitter:description" content={ogDesc} /> : null}
        <meta name="twitter:image" content={page.og} />
        <meta name="theme-color" content="#003D51" />
        <link rel="icon" href={`${C.WP}2025/01/cropped-Pathfinders_hor_RGB-32x32.png`} sizes="32x32" />
        <link rel="icon" href={`${C.WP}2025/01/cropped-Pathfinders_hor_RGB-192x192.png`} sizes="192x192" />
        <link rel="apple-touch-icon" href={`${C.WP}2025/01/cropped-Pathfinders_hor_RGB-180x180.png`} />
        <meta name="msapplication-TileImage" content={`${C.WP}2025/01/cropped-Pathfinders_hor_RGB-270x270.png`} />
        <link rel="alternate" type="application/rss+xml" title="Pathfinders Advisors » Feed" href={`${C.SITE}/feed/`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend+Deca:wght@300;400;500;600;700;800&display=swap" />
        <link rel="stylesheet" href={`${root}assets/css/style.css?v=${VERSION}`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n" + schemaFor(page) + "\n" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "\n" + JSON.stringify(GLOBAL_SCHEMA).replace(/</g, "\\u003c") + "\n" }} />
      </head>
      <body className={`page-${page.nav || "404"}`}>
        {LIVE ? <template data-pf-mark="tracking-body"></template> : null}
        <a className="skip-link" href="#main">Skip to content</a>
        <AnnounceBar root={root} />
        <Header page={page} root={root} />
        <div className="nav-backdrop" aria-hidden="true"></div>
        <main id="main" dangerouslySetInnerHTML={{ __html: main }} />
        <Footer root={root} />
        <div className="mobile-cta"><a className="btn" href={`${root}contact-us/#book`}>Schedule Your Consultation</a></div>
        <script src={`${root}assets/js/main.js?v=${VERSION}`} defer />
      </body>
    </html>
  );
}

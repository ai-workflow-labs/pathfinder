// Page sections that pages place by name, ported from the r_* renderers in build.py:
// quotes, reviews, article lists, topic filters, FAQ, workshop dates, guides, video,
// testimonials, the HTML sitemap and the location cards.
import type { CSSProperties } from "react";
import { C, FAQ_PAGE, LOCATIONS, OLD_SITEMAP, PAGES, POSTS, SITE_PAGES, TESTIMONIALS } from "../data.js";
import { initials, link } from "../html.js";
import { CardGrid, POST_BY_SLUG } from "./blocks.js";
import { DAYS, Icon, MONTHS, upcomingWorkshops } from "./site.js";

export function Quote({ id }: { id: string }) {
  const q = C.QUOTES[id];
  return (
    <figure className="featured-quote reveal"><div className="qmark" aria-hidden="true">“</div><div>
      <blockquote><p>{q.text}</p></blockquote>
      <figcaption className="who">{q.name}<span>{q.meta}</span></figcaption></div></figure>
  );
}

export function QuoteCards({ ids, clamp = false }: { ids: string; clamp?: boolean }) {
  return (
    <div className={clamp ? "grid-3 cards-wrap reviews-clamped" : "grid-3 cards-wrap"} data-reviews={clamp ? "" : undefined}>
      {ids.split(",").map((k) => {
        const q = C.QUOTES[k];
        return (
          <figure key={k} className="review reveal" style={{ margin: 0 }}><blockquote style={{ margin: 0 }}><p className={clamp ? "clamp" : undefined}>{q.text}</p></blockquote>
            <figcaption className="review-head" style={{ margin: "16px 0 0" }}><span className="avatar" aria-hidden="true">{initials(q.name)}</span>
              <div><div className="review-name">{q.name}</div><div className="review-source">{q.meta}</div></div></figcaption></figure>
        );
      })}
      {clamp ? <ReviewDialog /> : null}
    </div>
  );
}

/** The dialog that shows one full review; filled in by main.js from the card that was clicked. */
function ReviewDialog() {
  return (
    <dialog className="review-dialog" aria-labelledby="review-dialog-name">
      <div className="review-head"><span className="avatar" aria-hidden="true"></span>
        <div><div className="review-name" id="review-dialog-name"></div><div className="review-source"></div></div></div>
      <p className="review-dialog-text"></p>
      <form method="dialog"><button className="btn btn-sm" type="submit">Close</button></form>
    </dialog>
  );
}

/** Home page reviews as a slow right-to-left strip. The second copy is only for the seamless loop:
 *  hidden from screen readers, its buttons taken out of the tab order by main.js (not inert, so a
 *  mouse click on a copied card still works). A button pauses the motion (WCAG 2.2.2). Each card shows
 *  five lines; "Read full review" (added by main.js when the text is longer) opens the dialog below. */
export function ReviewMarquee({ ids }: { ids: string }) {
  const cards: [string, string, string][] = [
    ...ids.split(",").map((k) => [C.QUOTES[k].name, C.QUOTES[k].meta, C.QUOTES[k].text] as [string, string, string]),
    ...C.GOOGLE_REVIEWS.map(([name, text]) => [name, "Posted on Google", text] as [string, string, string]),
  ];
  const set = cards.map(([name, meta, text], i) => (
    <article key={i} className="review mq-card"><div className="review-head"><span className={`avatar av${i % 3}`} aria-hidden="true">{initials(name)}</span>
      <div><div className="review-name">{name}</div><div className="review-source">{meta}</div></div></div>
      <p className="clamp">{text}</p></article>
  ));
  return (
    <div className="marquee reveal" data-marquee="" style={{ "--mq-dur": `${(cards.length * 9 / 1.3).toFixed(1)}s` } as CSSProperties}>
      <button type="button" className="marquee-toggle" aria-pressed="false">Pause reviews</button>
      <div className="marquee-viewport"><div className="marquee-track">
        <div className="marquee-set" role="list" aria-label="Family reviews">{set}</div>
        <div className="marquee-set" aria-hidden="true">{set}</div>
      </div></div>
      <ReviewDialog />
    </div>
  );
}

/** Article cards: "latest:N", "planners", "topic:<name>:N", or "all" (searchable, for the knowledge base). */
export function Articles({ arg, root }: { arg: string; root: string }) {
  const [kind, a, b] = (arg || "all").split(":");
  if (kind === "latest") return <CardGrid items={POSTS.slice(0, Number(a))} root={root} searchable={false} />;
  if (kind === "planners") return <CardGrid items={C.PLANNER_ARTICLES.map((s) => POST_BY_SLUG.get(s)).filter((x) => x !== undefined)} root={root} searchable={false} />;
  if (kind === "topic") return <CardGrid items={POSTS.filter((x) => x.topics.includes(a)).slice(0, Number(b))} root={root} searchable={false} />;
  return <CardGrid items={POSTS} root={root} />;
}

export function Filters() {
  return (
    <div className="filter-bar" role="group" aria-label="Filter articles by topic">
      <button className="chip" type="button" data-filter="all" aria-pressed="true">All articles</button>
      {C.CATEGORIES.map((c) => <button key={c} className="chip" type="button" data-filter={c} aria-pressed="false">{c}</button>)}
    </div>
  );
}

/** FAQ accordion: the home page set, the financial planners set ("planners") or the FAQ page ("page"). */
export function Faq({ kind }: { kind: string }) {
  const faqs: [string, string[]][] = kind === "planners" ? C.FP_FAQS : kind === "page" ? FAQ_PAGE.map((x) => [x.q, x.a]) : C.FAQS;
  return (
    <div className="faq">
      {faqs.map(([q, answer], i) => (
        <details key={q} open={i === 0}><summary>{q}</summary><div className="answer">{answer.map((p, j) => <p key={j}>{p}</p>)}</div></details>))}
    </div>
  );
}

export function Workshops({ root }: { root: string }) {
  return (
    <div>
      <div className="event-list">
        {upcomingWorkshops().map((w) => (
          <article key={w.iso} className="event reveal" data-event-start={w.iso}>
            <div className="event-date" aria-hidden="true"><span className="m">{MONTHS[w.m - 1].slice(0, 3)}</span><span className="d">{w.d}</span></div>
            <div><h3>{w.title}<span className="tag next-label" hidden>Next up</span></h3>
              <p><time dateTime={w.iso}>{`${DAYS[w.weekday]}, ${MONTHS[w.m - 1]} ${w.d}, ${w.y} · ${w.shown}`}</time> · Free virtual workshop</p></div>
            <a className="btn btn-sm" href={C.WORKSHOP_URL} target="_blank" rel="noopener">Reserve a seat<span className="sr-only"> for {w.title}</span></a>
          </article>))}
      </div>
      <div className="events-empty card"><h3>New dates are on the way</h3>
        <p className="muted">Our next round of free workshops is being scheduled. <a href={C.WORKSHOP_URL} target="_blank" rel="noopener">Check the workshop page</a> or <a href={`${root}contact-us/#book`}>book a family strategy call</a> in the meantime.</p></div>
    </div>
  );
}

export function Guides({ arg }: { arg: string }) {
  return (
    <div className="grid-2">
      {C.GUIDES.map(([title, img, blurb]) => (
        <article key={title} className="guide-card reveal">
          {arg === "noimage" ? null : <img src={img} alt={`${title} preview`} loading="lazy" width="600" height="340" />}
          <div className="body"><span className="tag">Free download</span><h3>{title}</h3>
            <p className="muted" style={{ margin: "8px 0 0", fontSize: ".98rem" }}>{blurb}</p></div>
        </article>))}
    </div>
  );
}

export function Video({ kind }: { kind: string }) {
  const caption = ({ about: "Meet the Pathfinders team and hear from families who found their path.",
    workshop: "Watch this 2-minute overview before you reserve your seat." } as Record<string, string>)[kind] || "";
  const headline = kind === "home" ? "See how the Career First approach works for families like yours" : "See how Pathfinders has helped families like yours";
  return (
    <figure className="video-card">
      <video controls preload="metadata" playsInline src={`${C.VIDEO_URL}#t=0.8`} aria-label="See how Pathfinders has helped families like yours"></video>
      <figcaption><span className="video-badge" aria-hidden="true"><Icon name="play" /></span><span><strong>{headline}</strong>{caption}</span></figcaption>
    </figure>
  );
}

export function Testimonials() {
  return (
    <div className="reviews">
      {TESTIMONIALS.map((t, i) => (
        <figure key={i} className="review reveal"><blockquote style={{ margin: 0 }}><p>{t.text}</p></blockquote>
          <figcaption className="review-head" style={{ margin: "16px 0 0" }}><span className="avatar" aria-hidden="true">{initials(t.name)}</span>
            <div><div className="review-name">{t.name}</div>{t.meta ? <div className="review-source">{t.meta}</div> : null}</div></figcaption></figure>))}
    </div>
  );
}

/** HTML sitemap: every page (old sitemap names first) A to Z, then every post newest first. */
export function HtmlSitemap({ root }: { root: string }) {
  const posts = new Map(POSTS.map((a) => [`/${a.slug}/`, a.title]));
  const names = new Map(PAGES.filter((p) => p.src !== "404.html").map((p) => [p.path, p.name]));
  const entries = new Map<string, string>();
  const add = (path: string, name: string) => { if (!entries.has(path)) entries.set(path, name); };
  OLD_SITEMAP.forEach((x) => add(x.path, x.text));
  SITE_PAGES.forEach((x) => add(x.path, names.get(x.path) ?? x.title));
  names.forEach((name, path) => add(path, name));
  posts.forEach((title, path) => add(path, title));
  const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  const pageItems = [...entries].filter(([p]) => !posts.has(p)).map(([p, t]) => [t, p]).sort((x, y) => cmp(x[0].toLowerCase(), y[0].toLowerCase()));
  const postItems = [...posts.keys()].map((p) => [entries.get(p)!, p]);
  const list = (items: string[][]) => items.map(([t, p]) => <li key={p}><a href={link(p, root)}>{t}</a></li>);
  return (
    <>
      <div className="sitemap-group"><h2>Pages</h2><ul className="sitemap-list">{list(pageItems)}</ul></div>
      <div className="sitemap-group"><h2>Blog Posts</h2><ul className="sitemap-list">{list(postItems)}</ul></div>
    </>
  );
}

/** Location cards on the hub page, in the old page's order with its text. */
export function Locations({ root }: { root: string }) {
  const lines = LOCATIONS.hub.lines;
  const cards = [];
  for (let i = 0; i < lines.length; i++) {
    const [t, txt] = lines[i];
    if (t !== "h3") continue;
    const body = lines[i + 1]?.[0] === "p" ? lines[i + 1][1] : "";
    const linkText = lines[i + 2]?.[0] === "a" ? lines[i + 2][1] : "College planning in " + txt;
    const slug = LOCATIONS.cities.find((c) => c.h1.includes(txt.split(",")[0]))?.path ?? "";
    cards.push(
      <a key={i} className="card audience-card reveal" href={link(slug, root)}>
        <span className="icon-chip"><Icon name="map" /></span><h3>{txt}</h3><p>{body}</p>
        <span className="text-link">{linkText}</span></a>);
    i += 2;
  }
  return <div className="grid-3 cards-wrap">{cards}</div>;
}

// Blog post page, ported from post_body() in build.py: hero, three-column layout (contents and
// call to action on the left, article in the middle, sticky lead form on the right), related posts.
import { Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { C, PHOTOS, POST_PAGES, PostPage, TAG_PAGES } from "../data.js";
import { addHeadingIds, fillAlts, fmtDate, inBody, link, localLinks, unescapeHtml } from "../html.js";
import { AuthorBox, CardGrid, CtaBand, LeadForm, POST_BY_SLUG, PostCta } from "../components/blocks.js";
import { Icon, Route } from "../components/site.js";

/** Two call-to-action cards inside the article: before the 3rd and the 6th h2, or after the
 *  4th paragraph when a post has fewer than three h2 headings. Same output as with_ctas(). */
function withCtas(body: string, root: string) {
  const cta = renderToStaticMarkup(<PostCta root={root} />);
  const parts = body.split("<h2");
  const n = parts.length - 1;
  if (n >= 3) {
    const spots = n >= 7 ? [3, 6] : [3];
    return parts[0] + parts.slice(1).map((part, i) => (spots.includes(i + 1) ? cta : "") + "<h2" + part).join("");
  }
  const paras = body.split("</p>");
  if (paras.length > 6) {
    return paras.slice(0, 4).join("</p>") + "</p>" + cta + paras.slice(4).join("</p>");
  }
  return body;
}

/** Call-to-action boxes the old site added to single posts through WPCode, at the same spot in the text.
 *  Snippet 23262 (post 21393): before the "Looking Ahead" heading. */
const OLD_POST_CTAS: Record<string, { before: string; heading: string; text: string; button: string }> = {
  "an-easy-to-use-college-planning-checklist-for-sophomores": {
    before: "<h2><strong>Looking Ahead", heading: "Get Your Free College Planning Checklist",
    text: "Our advisors will walk you through a personalized checklist tailored to your student grade level, goals, and timeline.",
    button: "Get My Checklist",
  },
};

function withOldCta(body: string, slug: string, root: string) {
  const c = OLD_POST_CTAS[slug];
  if (!c) return body;
  if (body.split(c.before).length !== 2) throw new Error(`old CTA spot not found in ${slug}`);
  const box = renderToStaticMarkup(
    <aside className="post-cta" aria-label={c.heading}><div className="post-cta-icon" aria-hidden="true"><Icon name="arrow" /></div><div>
      <h3>{c.heading}</h3><p>{c.text}</p>
      <div className="btn-row"><a className="btn" href={`${root}contact-us/`}>{c.button} <Icon name="arrow" /></a></div></div></aside>);
  return body.replace(c.before, box + c.before);
}

/** The five newest posts, as in the old post sidebar's "Recent Posts" list. */
const recent = (x: PostPage) => [...POST_PAGES].filter((y) => y.slug !== x.slug).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

function related(x: PostPage) {
  const all = new Set((x.categories || []).map((c) => c.slug));
  const mine = new Set([...all].filter((s) => s !== "blog" && s !== "high-school"));
  const pick = mine.size ? mine : all;
  const out = POST_PAGES.filter((y) => y.slug !== x.slug && (y.categories || []).some((c) => pick.has(c.slug))).slice(0, 3);
  if (out.length < 3) out.push(...POST_PAGES.filter((y) => y.slug !== x.slug && !out.includes(y)).slice(0, 3 - out.length));
  return out.map((y) => POST_BY_SLUG.get(y.slug)).filter((a) => a !== undefined);
}

/** Featured image when the post has no licensed photo and the body does not already show it. */
function HeroImage({ x }: { x: PostPage }) {
  const img = x.og || "";
  if (img && !img.includes("Pathfinders_stack_RGB") && !img.toLowerCase().includes("logo") && !inBody(img, x.body)) {
    return <figure className="post-hero-img"><img src={img} alt={x.og_alt || x.title} width="1200" height="800" /></figure>;
  }
  return null;
}

export function PostPageView({ x, root, pagePath }: { x: PostPage; root: string; pagePath: string }) {
  const cats = x.categories || [];
  const known = C.AUTHORS[x.author || ""];
  const by = known ? known.name || x.author! : C.TEAM_AUTHOR.name;
  const [body, toc] = addHeadingIds(localLinks(fillAlts(withOldCta(x.body, x.slug, root)), root));
  const photo = PHOTOS.posts[x.slug];
  const base = photo ? `${root}assets/img/photos/${photo.name}` : "";
  const tagPaths = new Map(TAG_PAGES.map((t) => [t.name, t.path]));
  const tags = x.tags || [];
  const empty = x.body.trim() ? "" : `<p class="muted">This post has no written content yet. Browse related articles below, or <a href="${root}contact-us/#book">book a free strategy call</a>.</p>`;
  return (
    <>
      <section className="page-hero post-hero"><Route /><div className="container container-narrow">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href={root}>Home</a></li><li><a href={`${root}resources/`}>Knowledge Base</a></li><li aria-current="page">{x.title}</li></ol></nav>
        <div className="post-cats">{cats.map((c, i) => <Fragment key={c.slug}>{i ? " " : null}<a className="tag" href={link(`/category/${c.slug}/`, root)}>{c.name}</a></Fragment>)}</div>
        <h1>{x.h1 || x.title}</h1>
        <p className="post-byline"><time dateTime={x.date}>{fmtDate(x.date)}</time>{` · By ${unescapeHtml(by)}`}</p>
      </div></section>
      <div className="section post"><div className="container post-layout">
        <aside className="post-left">
          {toc.length >= 3 ? (
            <nav className="post-toc" aria-label="On this page"><h2>On this page</h2><ol>
              {toc.map(([a, t]) => <li key={a}><a href={`#${a}`} dangerouslySetInnerHTML={{ __html: t }} /></li>)}</ol></nav>) : null}
          <div className="post-side-cta"><h2>Talk to an advisor</h2><p>Get a clear next step for your student on a free strategy call.</p>
            <a className="btn btn-block" href={`${root}contact-us/#book`}>Book a free call</a></div>
        </aside>
        <article className="post-main">
          {photo ? (
            <figure className="post-hero-img"><img src={`${base}.jpg`} srcSet={`${base}-768x512.jpg 768w, ${base}.jpg 1200w`}
              sizes="(max-width: 820px) 100vw, 760px" alt={photo.alt} title={photo.title} width="1200" height="800" /></figure>
          ) : <HeroImage x={x} />}
          <div className="prose post-body" dangerouslySetInnerHTML={{ __html: withCtas(body, root) + empty }} />
          {tags.length ? (
            <div className="post-tags"><h2>Topics</h2><ul>
              {tags.map((t) => <li key={t}>{tagPaths.has(t) ? <a href={link(tagPaths.get(t)!, root)}>{t}</a> : t}</li>)}</ul></div>) : null}
          <AuthorBox post={x} root={root} />
          <nav className="post-recent" aria-label="Recent posts"><h2>Recent posts</h2><ul>
            {recent(x).map((y) => <li key={y.slug}><a href={link(y.path, root)}>{unescapeHtml(y.title)}</a><time dateTime={y.date}>{fmtDate(y.date)}</time></li>)}</ul></nav>
        </article>
        <aside className="post-right" id="post-form" aria-label="Contact form"><LeadForm /></aside>
      </div></div>
      <section className="section bg-cream"><div className="container"><div className="section-head reveal"><span className="eyebrow">Keep reading</span><h2>Related articles</h2></div>
        <CardGrid items={related(x)} root={root} searchable={false} /></div></section>
      <CtaBand root={root} />
    </>
  );
}

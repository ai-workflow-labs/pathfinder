// City landing pages (college planning in Columbus, Cincinnati and others), ported from city_body()
// in build.py: every section of the old page in its order, in the site's design.
import type { ReactElement } from "react";
import { City, CityItem } from "../data.js";
import { Icon, Route } from "../components/site.js";

/** Python's str.isupper() and str.title(), used for the old all-caps eyebrows. */
const isUpper = (s: string) => s === s.toUpperCase() && s !== s.toLowerCase();
const title = (s: string) => s.replace(/[A-Za-z]+/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());

function Stats({ stats, heading = true }: { stats: CityItem[]; heading?: boolean }) {
  return (
    <div className="city-stats reveal">
      {heading ? <h3 className="city-stats-title">Pathfinders by the numbers</h3> : null}
      <div className="stats" role="list">
        {stats.map((x, i) => <div key={i} className="stat" role="listitem"><div className="stat-value">{x.value}</div><div className="stat-label">{x.label}</div></div>)}
      </div>
    </div>
  );
}

export function CityPageView({ c, root }: { c: City; root: string }) {
  const book = `${root}contact-us/#book`;
  const crumb = c.h1.startsWith("Columbus") || c.h1.startsWith("Cincinnati") ? c.h1.split(" College")[0] : c.h1.replace("College & Career Planning in ", "");
  const out: ReactElement[] = [
    <section key="hero" className="page-hero"><Route /><div className="container">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href={root}>Home</a></li>
        <li><a href={`${root}college-planning-locations/`}>Locations</a></li><li aria-current="page">{crumb}</li></ol></nav>
      <span className="eyebrow">Available virtually</span><h1>{c.h1}</h1>
      <p className="lead">{c.lead}</p>
      <div className="btn-row hero-actions"><a className="btn" href={book}>{(c.hero_links || ["Book Your Free Strategy Call"])[0]} <Icon name="arrow" /></a></div>
    </div></section>,
  ];
  let alt = false;
  c.sections.forEach((sec, n) => {
    const eyebrow = sec.eyebrow ? <span className="eyebrow">{isUpper(sec.eyebrow) ? title(sec.eyebrow) : sec.eyebrow}</span> : null;
    const head = (
      <div className="section-head reveal">{eyebrow}<h2>{sec.heading}</h2>{(sec.intro || []).filter((x) => x).map((x, i) => <p key={i}>{x}</p>)}</div>
    );
    const bg = alt ? " bg-cream" : "";
    alt = !alt;
    const last = n === c.sections.length - 1;
    if (sec.kind === "text" && last) {
      out.push(
        <section key={n} className="section-tight"><div className="container"><div className="cta-band reveal"><Route />
          <div><h2>{sec.heading}</h2>{(sec.intro || []).map((x, i) => <p key={i}>{x}</p>)}</div>
          <div className="btn-row"><a className="btn" href={book}>{sec.button || "Book Your Free Strategy Call"} <Icon name="arrow" /></a></div></div></div></section>);
    } else if (sec.kind === "text") {
      out.push(
        <section key={n} className={`section${bg}`}><div className="container container-narrow">{head}
          {sec.button ? <a className="btn btn-outline" href={book}>{sec.button}</a> : null}</div></section>);
    } else if (sec.kind === "cards" || sec.kind === "colleges") {
      const cards = (sec.items || []).map((it, i) => {
        const more = (it.more || []).map((x, j) => <p key={j} className="muted" style={{ margin: "8px 0 0" }}>{x}</p>);
        if (sec.kind === "colleges" && it.title!.toLowerCase().startsWith("find the right")) {
          return (
            <div key={i} className="card reveal city-cta-card"><h3>{it.title}</h3><p>{it.text}</p>{more}
              <a className="btn btn-sm" href={book}>{sec.button || "Schedule Your Free Call"}</a></div>);
        }
        return (
          <div key={i} className="card reveal"><span className="icon-chip"><Icon name={sec.kind === "colleges" ? "school" : "check"} /></span>
            <h3>{it.title}</h3><p className="muted" style={{ margin: 0 }}>{it.text}</p>{more}</div>);
      });
      out.push(<section key={n} className={`section${bg}`}><div className="container">{head}<div className="grid-3 cards-wrap">{cards}</div></div></section>);
    } else if (sec.kind === "quotes") {
      const r = sec.ready;
      out.push(
        <section key={n} className={`section${bg}`}><div className="container">{head}
          <div className="grid-3 cards-wrap">
            {(sec.items || []).map((q, i) => (
              <figure key={i} className="review reveal" style={{ margin: 0 }}><div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote style={{ margin: 0 }}><p>{q.text}</p></blockquote>
                <figcaption className="review-name" style={{ marginTop: "12px" }}>{q.by}
                  {q.where ? <span className="review-source" style={{ display: "block" }}>{q.where}</span> : null}</figcaption></figure>))}
          </div>
          {r ? (
            <div className="card reveal city-ready"><div><h3>{r.heading}</h3><p className="muted" style={{ margin: 0 }}>{r.text}</p></div>
              <a className="btn" href={book}>{r.button || "Book Your Free Strategy Call"}</a></div>) : null}
          {sec.stats?.length ? <Stats stats={sec.stats} /> : null}
        </div></section>);
    } else if (sec.kind === "stats") {
      out.push(
        <section key={n} className={`section-tight${bg}`}><div className="container"><div className="section-head reveal"><h2>{sec.heading}</h2></div>
          <Stats stats={sec.items || []} heading={false} /></div></section>);
    } else if (sec.kind === "faq") {
      out.push(
        <section key={n} className={`section${bg}`}><div className="container faq-layout">
          <div className="sticky reveal">{eyebrow}<h2>{sec.heading}</h2><a className="btn btn-outline" href={book}>Talk to an advisor</a></div>
          <div className="reveal"><div className="faq">
            {(sec.items || []).map((x, i) => <details key={i} open={i === 0}><summary>{x.q}</summary><div className="answer"><p>{x.a}</p></div></details>)}
          </div></div></div></section>);
    }
  });
  return <>{out}</>;
}

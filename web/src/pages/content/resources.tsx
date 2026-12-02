// Page content for resources.html, converted from the build.py template (src/pages/resources.html).
import type { ContentProps } from "./types.js";
import { POSTS } from "../../data.js";
import { Route } from "../../components/site.js";
import { CtaBand, LeadForm } from "../../components/blocks.js";
import { Articles, Filters, Guides } from "../../components/sections.js";

export default function ResourcesPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href={`${root}`}>Home</a></li>
              <li aria-current="page">Knowledge Base</li>
            </ol>
          </nav>
          <span className="eyebrow">Knowledge base</span>
          <h1>Resources</h1>
          <h2 className="hero-sub">{"Resources & insights for college planning"}</h2>
          <p className="lead">
            Plain-language guidance on admissions, careers, testing and paying for college, written for US families and the professionals who support them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="kb-topic">
            <h2>Current Events</h2>
            <Articles arg="latest:3" root={root} />
          </div>
          <div className="kb-topic">
            <h2>Financial</h2>
            <Articles arg="topic:Financial:4" root={root} />
          </div>
          <div className="kb-topic">
            <h2>Careers</h2>
            <Articles arg="topic:Careers:2" root={root} />
          </div>
          <div className="kb-topic">
            <h2>ACT/SAT Resources</h2>
            <Articles arg="topic:ACT/SAT:2" root={root} />
          </div>
        </div>
      </section>
      <section className="section" id="browse" style={{ paddingTop: "0" }}>
        <div className="container">
          <h2>Browse Our Posts</h2>
          <form className="kb-search" role="search" data-kb-search="">
            <label htmlFor="kb-q" className="sr-only">Search the knowledge base</label>
            {" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="m20 20-3.5-3.5"></path>
            </svg>
            {" "}
            <input id="kb-q" type="search" name="q" placeholder="Search articles, e.g. sophomores, FAFSA, 529, scholarships" autoComplete="off" />
            {" "}
            <button type="button" className="kb-clear" aria-label="Clear search" hidden>×</button>
          </form>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
            <Filters />
            <p className="muted" style={{ margin: "0 0 32px" }} data-post-count="" aria-live="polite">
              {POSTS.length}
              {" "}articles
            </p>
          </div>
          <Articles arg="all" root={root} />
          <div className="card kb-empty" hidden>
            <h3>No articles match that search yet.</h3>
            <p className="muted" style={{ margin: "0" }}>
              Try a broader word like “scholarships”, “FAFSA” or “careers”, or{" "}
              <a href={`${root}contact-us/#book`}>ask an advisor directly</a>
              .
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-cream" id="free-guides">
        <div className="container split split-wide">
          <div className="reveal">
            <span className="eyebrow">Free downloads</span>
            <h2>Checklists to keep your family on track.</h2>
            <p className="lead" style={{ marginBottom: "28px" }}>Our two most-requested guides, free for every family.</p>
            <Guides arg="" />
          </div>
          <div className="reveal"><LeadForm root={root} pagePath={page.path} /></div>
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

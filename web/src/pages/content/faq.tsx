// Page content for faq.html, converted from the build.py template (src/pages/faq.html).
import type { ContentProps } from "./types.js";
import { Route } from "../../components/site.js";
import { CtaBand } from "../../components/blocks.js";
import { Faq } from "../../components/sections.js";

export default function FaqPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">FAQ</li>
              </ol>
            </nav>
            <span className="eyebrow">Questions families ask</span>
            <h1>Frequently Asked Questions</h1>
            <h2 className="hero-sub">We can help.</h2>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div className="sticky reveal">
            <span className="eyebrow">Still deciding?</span>
            <h2>Ask us anything about college and career planning.</h2>
            <p className="muted">A family strategy call costs nothing and gives you a clear next step.</p>
            <a className="btn btn-outline" href={`${root}contact-us/#book`}>Talk to an advisor</a>
          </div>
          <div className="reveal"><Faq kind="page" /></div>
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

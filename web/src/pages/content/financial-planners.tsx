// Page content for financial-planners.html, converted from the build.py template (src/pages/financial-planners.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand, LeadForm } from "../../components/blocks.js";
import { Articles, Faq, QuoteCards } from "../../components/sections.js";

export default function FinancialPlannersPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Financial Planners</li>
              </ol>
            </nav>
            <span className="eyebrow">{"For financial planners & wealth advisors"}</span>
            <h1>You want your clients to make the most of their assets.</h1>
            <p className="lead">
              <strong style={{ color: "#fff" }}>We can help.</strong>
              {" "}One of your clients’ largest planned expenditures isn’t retirement. It’s their children’s education. We help ensure those education dollars are used with the same discipline and intentionality you bring to managing their wealth.
            </p>
            <div className="btn-row hero-actions">
              <a className="btn" href="#partner">
                Explore a partnership{" "}
                <Icon name="arrow" />
              </a>
              {" "}
              <a className="btn btn-ghost-light" href="#advisor-faq">Common advisor questions</a>
            </div>
          </div>
          <div className="page-hero-media">
            <img src={`${root}assets/img/photos/financial-planner-preparing-family-plan.jpg`} srcSet={`${root}assets/img/photos/financial-planner-preparing-family-plan-768x512.jpg 768w, ${root}assets/img/photos/financial-planner-preparing-family-plan.jpg 1200w`} sizes="(max-width: 900px) 100vw, 560px" alt="Financial planner reviewing a client's financial plan with charts on a laptop and a calculator" title="Financial planners and college planning" width="1200" height="800" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">The opportunity</span>
            <h2>College funds are a huge part of their portfolios.</h2>
            <p className="lead">
              The average student takes six years to graduate with a typical four-year undergraduate degree. What could you do if you could free up 10%, 20% or even 30% of the 529 funds in their portfolio, just by making sure their student chooses a school that fits their interests and skills?
            </p>
            <p>
              At Pathfinders, we can help your clients help their students by following our proven process to choose the school to meet those needs and access appropriate financial aid that will add value to their portfolios.
            </p>
            <p>
              Pathfinders begins with career discovery, then evaluates every educational pathway (four-year universities, community colleges, trade schools, apprenticeships and more) on career goals, financial realities and long-term return. Education dollars get deployed strategically, not emotionally.
            </p>
          </div>
          <div className="reveal">
            <div className="pct-row" aria-label="Share of a college fund that better school selection can free up">
              <div className="pct">
                <strong>10%</strong>
                <span>of the college fund</span>
              </div>
              <div className="pct">
                <strong>20%</strong>
                <span>of the college fund</span>
              </div>
              <div className="pct">
                <strong>30%</strong>
                <span>of the college fund</span>
              </div>
            </div>
            <p className="muted" style={{ fontSize: ".95rem", marginTop: "14px" }}>
              Freed up through better school selection and financial aid strategy.
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Add to your toolbox.</span>
            <h2>A wealth-protection and education planning partner.</h2>
            <p>
              Getting and keeping your clients is getting harder every day. With Pathfinders, you can offer an added-value, premium solution for your clients with college-bound students.
            </p>
            <p>
              Our personalized service helps their student identify the right college based on their individual skills and strengths. Often, the right school is not the school they think it is, and college fund needs can get modified in the best possible way.
            </p>
            <p>
              Pathfinders is a strategic extension of your practice, not another vendor. We focus on career discovery and education strategy; you remain the family’s primary financial strategist.
            </p>
          </div>
          <div className="grid-3 cards-wrap value-grid">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="shield" /></span>
              <h3>Protect family wealth</h3>
              <p className="muted" style={{ margin: "0" }}>
                Reduce costly education decisions: the wrong school, repeated major changes, extended graduation timelines.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="heart" /></span>
              <h3>Strengthen client loyalty</h3>
              <p className="muted" style={{ margin: "0" }}>
                Offer proactive, family-centered planning at one of the most significant decisions a family faces.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="users" /></span>
              <h3>Reach the next generation</h3>
              <p className="muted" style={{ margin: "0" }}>Engage parents and their children together, long before wealth transfers occur.</p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="target" /></span>
              <h3>Differentiate your firm</h3>
              <p className="muted" style={{ margin: "0" }}>A career-first education planning resource few competitors offer.</p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="calendar" /></span>
              <h3>Meaningful touchpoints</h3>
              <p className="muted" style={{ margin: "0" }}>
                Show up during a pivotal life event and reinforce your role as the family’s primary financial guide.
              </p>
            </div>
            <div className="card reveal" style={{ background: "var(--navy)", borderColor: "var(--navy)" }}>
              <span className="icon-chip"><Icon name="dollar" /></span>
              <h3 style={{ color: "#fff" }}>Maximize Return on Education</h3>
              <p style={{ margin: "0", color: "#B9CFD6" }}>Align education spending with career outcomes, family values and long-term financial goals.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <span className="eyebrow">For clients who have already saved</span>
            <h2>Saving is only half the equation. Strategic spending matters just as much.</h2>
            <p className="lead">
              Your clients have funded 529 plans and saved diligently. As college approaches, the biggest remaining financial risk isn’t saving enough. It’s spending those savings on the wrong educational path.
            </p>
            <p>
              Pathfinders gives them confidence that every education dollar supports their child’s long-term success, while preserving the family’s financial plan.
            </p>
          </div>
          <div className="card reveal">
            <h3 style={{ marginBottom: "16px" }}>What we help families avoid</h3>
            <ul className="check-list">
              <li>Paying for the wrong school</li>
              <li>Changing majors repeatedly</li>
              <li>Extended time to graduation</li>
              <li>Funding degrees with limited career demand</li>
              <li>Unnecessary student loans</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What families say</span>
            <h2>The service your clients will thank you for.</h2>
          </div>
          <QuoteCards ids="devita,kathy,miranda" clamp />
        </div>
      </section>
      <section className="section" id="advisor-faq">
        <div className="container faq-layout">
          <div className="sticky reveal">
            <span className="eyebrow">Advisor questions</span>
            <h2>A partner that complements, never competes.</h2>
            <p className="muted">We know introducing a partner to your clients is a trust decision and that you value the relationship you’ve worked hard to build.</p>
          </div>
          <div className="reveal"><Faq kind="planners" /></div>
        </div>
      </section>
      <section className="section bg-cream" id="partner">
        <div className="container split split-wide split-pin">
          <div className="reveal">
            <span className="eyebrow">Partner with Pathfinders</span>
            <h2>Provide your clients with something they can’t get anywhere else.</h2>
            <p className="lead">Tell us about your practice and we’ll walk you through how a partnership with Pathfinders works.</p>
            <ul className="check-list" style={{ marginTop: "22px" }}>
              <li>Ideal for independent CFP® practices, RIAs, multi-family offices and wealth management firms</li>
              <li>Also a fit for CPA firms with advisory services and estate planning attorneys</li>
            </ul>
          </div>
          <div className="reveal"><LeadForm /></div>
        </div>
      </section>
      <section className="section" id="articles">
        <div className="container">
          <div className="section-head reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "20px", maxWidth: "none" }}>
            <div style={{ maxWidth: "640px" }}>
              <span className="eyebrow">Insights for planners</span>
              <h2 style={{ marginBottom: "0" }}>Recent articles for financial planners.</h2>
            </div>
            <a className="btn btn-outline" href={`${root}resources/`}>All articles</a>
          </div>
          <Articles arg="planners" root={root} />
        </div>
      </section>
      <CtaBand root={root} kind="planners" />
    </>
  );
}

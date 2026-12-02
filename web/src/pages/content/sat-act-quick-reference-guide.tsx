// Page content for sat-act-quick-reference-guide.html, converted from the build.py template (src/pages/sat-act-quick-reference-guide.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { LeadForm } from "../../components/blocks.js";

export default function SatActQuickReferenceGuidePage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">SAT/ACT Quick Reference Guide</li>
              </ol>
            </nav>
            <span className="eyebrow">Free guide</span>
            <h1>Feeling Confused About the SAT and ACT?</h1>
            <h2 className="hero-sub">You’re not alone.</h2>
            <p className="lead">Get your guide now. Just enter your information to get instant access.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="prose reveal">
            <h2>Our SAT/ACT Quick Reference Guide can help.</h2>
            <p className="lead">Many parents are unsure which test their child should take—or how to even begin preparing.</p>
            <p><strong>Should your teen take the SAT or the ACT? Does it matter? And what’s changing with the new online formats in 2025?</strong></p>
            <p>
              {"At Pathfinders College & Career Advisors, we’ve helped hundreds of families make smarter decisions about college admissions. We created this free, easy-to-follow guide to give you clarity and confidence."}
            </p>
            <img className="guide-illustration" src={`${C.WP}2025/05/Congrats-1024x1024.png`} alt="College Application Checklist Congrats" width="1024" height="1024" loading="lazy" />
          </div>
          <div className="reveal" id="get-guide">
            <LeadForm resource={"A Parent's Cheat Sheet to Standardized Tests"} />
            <p className="muted" style={{ fontSize: ".92rem", marginTop: "10px" }}>We respect your inbox. No spam—just helpful college prep tips.</p>
          </div>
        </div>
      </section>
      <section className="section bg-navy">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <h2>Our Quick Reference Guide Covers:</h2>
            <p>
              Choosing the right test can impact college admissions, scholarship opportunities, and your child’s confidence. This guide simplifies the process so you can support your student without the guesswork.
            </p>
            <p><strong style={{ color: "#fff" }}>This is the test prep tool every high school parent needs.</strong></p>
            <h2 style={{ marginTop: "28px" }}>Why it matters.</h2>
            <p>
              Choosing the right test can impact college admissions, scholarship opportunities, and your child’s confidence. This guide simplifies the process so you can support your student without the guesswork.
            </p>
          </div>
          <ul className="covers-list reveal">
            <li>Key differences between the SAT and ACT</li>
            <li>How to decide which test is best for your student</li>
            <li>What’s new in the 2025 SAT and ACT formats</li>
            <li>Prep strategies to improve scores</li>
            <li>When and how to get started</li>
          </ul>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <Route />
            <div>
              <h2>Want more personalized support?</h2>
              <p>
                This guide is just the beginning. If you’d like help creating a custom college prep plan—including test prep, career exploration, and admissions coaching—our expert advisors are here to help.
              </p>
            </div>
            <div className="btn-row">
              <a className="btn" href={`${root}contact-us/#book`}>
                Schedule a Free Intro Call{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

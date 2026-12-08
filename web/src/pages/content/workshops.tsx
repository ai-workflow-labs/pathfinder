// Page content for workshops.html, converted from the build.py template (src/pages/workshops.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { Video, Workshops } from "../../components/sections.js";

export default function WorkshopsPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero page-hero-compact">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Workshops</li>
              </ol>
            </nav>
            <span className="eyebrow">Free virtual workshops</span>
            <h1>Stop Guessing. Start Planning.</h1>
            <h2 className="hero-sub">Before You Invest $200,000+ in College, Make Sure Your Student Is Choosing the Right Career First.</h2>
            <p className="lead">
              Most families begin by asking:{" "}
              <em>“What college should my student attend?”</em>
              {" "}At Pathfinders, we ask a better question:{" "}
              <strong style={{ color: "#fff" }}>“What career will help your student thrive?”</strong>
            </p>
            <p className="lead">
              Join our{" "}
              <strong style={{ color: "#fff" }}>FREE Virtual Workshop</strong>
              {" "}and discover why successful families start with career discovery—before selecting a college, trade school, apprenticeship, or any educational pathway.
            </p>
            <div className="btn-row hero-actions">
              <a className="btn" href="#register">
                Reserve my seat, it’s free{" "}
                <Icon name="arrow" />
              </a>
            </div>
            <p className="hero-note">
              <Icon name="video" />
              {" "}Can’t make it? Register anyway — recordings are sent to all attendees.
            </p>
          </div>
          <div className="page-hero-media">
            <img src={`${C.WP}2026/07/Webinars-image.jpg-1024x683.jpeg`} alt="Parents attending a Pathfinders virtual college planning workshop" width="1024" height="683" style={{ aspectRatio: "3/2" }} />
          </div>
        </div>
      </section>
      <section className="section section-snug" id="register">
        <div className="container split split-wide split-pin-end">
          <div className="reveal">
            <span className="eyebrow">Upcoming dates</span>
            <h2>Upcoming free virtual workshops</h2>
            <p className="muted" style={{ marginBottom: "28px" }}>
              Each session runs live on Zoom with Aaron Greene, with time for your questions. All times are US Eastern.
            </p>
            <Workshops root={root} />
          </div>
          <aside className="card reveal" style={{ background: "var(--navy)", borderColor: "var(--navy)", color: "#D6E5EA" }}>
            <span className="eyebrow">Why this workshop matters</span>
            <h3 style={{ color: "#fff", fontSize: "1.45rem" }}>College is one of the largest investments your family will ever make.</h3>
            <p style={{ color: "#B9CFD6" }}>
              <em>What is my student actually preparing for?</em>
              {" "}Unfortunately, most families make this investment before answering that question. Choosing the wrong educational path can result in:
            </p>
            <ul className="risk-list">
              <li>Tens of thousands of dollars in unnecessary debt</li>
              <li>Multiple major changes and wasted semesters</li>
              <li>Extra years in college with no clear direction</li>
              <li>Delayed career success and confidence</li>
              <li>Stress and financial strain for the entire family</li>
            </ul>
            <p style={{ color: "#B9CFD6", margin: "18px 0 0" }}>
              Our process helps families avoid these costly mistakes by starting with the end in mind:{" "}
              <em>the career</em>
              .
            </p>
          </aside>
        </div>
      </section>
      <section className="section section-snug bg-cream">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Is this you?</span>
            <h2>If any of these sound familiar, this workshop is for you.</h2>
            <p className="lead">If you answered “yes” to any of these — you’re not alone. And this workshop was built for you.</p>
          </div>
          <ul className="pain-list reveal">
            <li>My student has no idea what they want to do after high school.</li>
            <li>We feel overwhelmed by the number of college options.</li>
            <li>I’m worried about paying too much for the wrong school.</li>
            <li>I want my student to choose a career they will actually enjoy.</li>
            <li>I want to maximize the return on our education investment.</li>
          </ul>
        </div>
      </section>
      <section className="section section-snug">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">What makes Pathfinders different</span>
            <h2>Most college planning starts in the wrong place.</h2>
            <p>There is a critical difference between how most families plan for college, and how Pathfinders families plan.</p>
          </div>
          <div className="compare compare-stacked">
            <div className="compare-col compare-old reveal">
              <span className="compare-tag">The usual way</span>
              <h3>Traditional planning</h3>
              <ol className="route">
                <li>Apply everywhere</li>
                <li>Choose a college</li>
                <li>Choose a major</li>
                <li>Hope it works</li>
              </ol>
            </div>
            <div className="compare-col compare-new reveal">
              <span className="compare-tag">The Pathfinders way</span>
              <h3>The Pathfinders Career-First Process</h3>
              <ol className="route">
                <li>Discover your student’s career direction</li>
                <li>Identify the best educational pathway</li>
                <li>Develop a funding strategy</li>
                <li>Launch with confidence</li>
              </ol>
            </div>
          </div>
          <blockquote className="pull-quote reveal">
            <p style={{ margin: "0" }}>
              We believe students should choose an education that supports their future, not choose a future based on the education they happened to select.
            </p>
            <cite>The Pathfinders philosophy</cite>
          </blockquote>
        </div>
      </section>
      <section className="section section-snug bg-navy">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <span className="eyebrow">What you’ll learn during the virtual workshop</span>
            <h2>After this workshop, you’ll know how to:</h2>
            <ul className="check-list" style={{ marginTop: "24px", color: "#DCE8EC" }}>
              <li>Help your student discover careers that fit their strengths, interests, and personality</li>
              <li>Determine whether college, vocational training, apprenticeships, or certifications are the best educational investment</li>
              <li>Evaluate colleges based on career outcomes — not rankings</li>
              <li>Build a strategy to reduce student loan debt</li>
              <li>Understand how scholarships fit into a complete funding plan</li>
              <li>Avoid the seven most common education planning mistakes families make</li>
            </ul>
            <div className="btn-row" style={{ marginTop: "32px" }}><a className="btn" href="#register">Reserve my seat, it’s free</a></div>
          </div>
          <div className="reveal">
            <span className="eyebrow">The real return on investment</span>
            <h3 style={{ color: "#fff", marginBottom: "6px" }}>Education Isn’t Just About Getting Accepted.</h3>
            <p style={{ color: "var(--orange-soft)", fontFamily: "var(--font-head)", fontWeight: "600", marginBottom: "10px" }}>
              It’s about making a smart, strategic investment.
            </p>
            <p style={{ color: "#B9CFD6", marginBottom: "18px" }}>
              During this workshop, you’ll learn how to evaluate every decision through a financial lens:
            </p>
            <div className="roi-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <Icon name="briefcase" />
                {" "}Career opportunities
              </div>
              <div>
                <Icon name="bar" />
                {" "}Degree ROI
              </div>
              <div>
                <Icon name="dollar" />
                {" "}College costs
              </div>
              <div>
                <Icon name="gift" />
                {" "}Scholarship availability
              </div>
              <div>
                <Icon name="chart" />
                {" "}Student loan impact
              </div>
              <div>
                <Icon name="target" />
                {" "}Long-term earning potential
              </div>
            </div>
            <p style={{ color: "#B9CFD6", marginTop: "18px" }}>
              Because choosing the right educational pathway can impact your family’s finances for decades.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-snug bg-cream">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Our Career-First roadmap</span>
            <h2>Our proven four-step process</h2>
          </div>
          <div className="mini-steps">
            <div className="mini-step reveal">
              <div className="n">1</div>
              <h3>Career discovery</h3>
              <p>Help students identify careers that align with who they are and where they want to go.</p>
            </div>
            <div className="mini-step reveal">
              <div className="n">2</div>
              <h3>Education strategy</h3>
              <p>Determine which educational pathway provides the best opportunity and return on investment.</p>
            </div>
            <div className="mini-step reveal">
              <div className="n">3</div>
              <h3>Funding strategy</h3>
              <p>Develop a plan that maximizes scholarships, minimizes debt, and protects your family’s financial future.</p>
            </div>
            <div className="mini-step reveal">
              <div className="n">4</div>
              <h3>Confident decision</h3>
              <p>Choose the right educational path knowing it supports your student’s long-term success.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-snug">
        <div className="container host-card">
          <img className="reveal" src={`${C.WP}2025/04/image3.png`} alt="Aaron Greene, founder and lead advisor at Pathfinders" width="600" height="750" loading="lazy" />
          <div className="reveal">
            <span className="eyebrow">Meet your host</span>
            <h2 style={{ marginBottom: "6px" }}>Aaron Greene</h2>
            <p style={{ fontFamily: "var(--font-head)", fontWeight: "700", color: "var(--orange)", marginBottom: "18px" }}>
              {"Founder & Lead Advisor · Pathfinders College & Career Advisors"}
            </p>
            <p className="lead">
              For more than{" "}
              <strong>16 years</strong>
              , Aaron Greene has helped families make smarter education decisions by starting with career development — not college selection.
            </p>
            <p>
              His Career-First methodology has helped families save millions in college costs while giving students greater clarity and confidence about their future.
            </p>
            <p className="step-motto" style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", color: "var(--navy)", fontSize: "1.2rem", marginTop: "20px" }}>
              “The best educational investment begins with understanding where a student is going, before deciding how to get there.”
            </p>
          </div>
        </div>
      </section>
      <section className="section section-snug bg-cream">
        <div className="container split">
          <div className="reveal"><Video kind="workshop" /></div>
          <div className="reveal">
            <span className="eyebrow">What families are saying</span>
            <h2>Real Results from Real Families</h2>
            <div style={{ display: "grid", gap: "14px", marginTop: "20px" }}>
              <figure className="review" style={{ margin: "0" }}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote style={{ margin: "0" }}>
                  <p>We finally had clarity. Instead of chasing colleges, we focused on our daughter’s future, and it completely changed everything.</p>
                </blockquote>
                <figcaption className="review-source" style={{ marginTop: "8px" }}>Verified workshop attendee</figcaption>
              </figure>
              <figure className="review" style={{ margin: "0" }}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote style={{ margin: "0" }}>
                  <p>Aaron made the process simple and helped us feel confident every step of the way. We knew exactly what to look for.</p>
                </blockquote>
                <figcaption className="review-source" style={{ marginTop: "8px" }}>Verified workshop attendee</figcaption>
              </figure>
              <figure className="review" style={{ margin: "0" }}>
                <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <blockquote style={{ margin: "0" }}>
                  <p>The workshop completely changed how we thought about college planning. We stopped guessing and started planning.</p>
                </blockquote>
                <figcaption className="review-source" style={{ marginTop: "8px" }}>Verified workshop attendee</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
      <section className="section section-snug">
        <div className="container">
          <div className="bonus reveal">
            <div className="bonus-body">
              <span className="eyebrow bonus-kicker"><Icon name="gift" />{" "}Exclusive bonus</span>
              <h2>Every Attending Family Receives</h2>
              <h3>A Complimentary Family Strategy Session</h3>
              <p>
                During this personalized 1-on-1 meeting with Aaron Greene, you’ll discuss your student’s goals, get answers to your biggest questions, and explore the next steps toward a customized education and career plan.
              </p>
              <div className="btn-row">
                <a className="btn" href="#register">
                  Reserve my seat, it’s free{" "}
                  <Icon name="arrow" />
                </a>
              </div>
            </div>
            <div className="bonus-panel">
              <Route />
              <span className="bonus-tag">Complimentary</span>
              <p className="bonus-big">1-on-1</p>
              <p className="bonus-with">
                Family strategy session with <strong>Aaron Greene</strong>, Founder {"&"} Lead Advisor
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <Route />
            <div>
              <h2 className="eyebrow cta-kicker">Your Student Only Gets One First Education Decision.</h2>
              <h2>Let’s make sure it’s the right one.</h2>
              <p>
                Join our{" "}
                <strong style={{ color: "#fff" }}>FREE Virtual Workshop</strong>
                {" "}and discover why families across the country are changing the question from “What college should we choose?” to…
              </p>
              <p className="cta-question">“What future are we building?”</p>
              <p style={{ marginTop: "10px" }}>No cost. No obligation. Seats are limited.</p>
            </div>
            <div className="btn-row">
              <a className="btn" href="#register">
                Reserve your seat today{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

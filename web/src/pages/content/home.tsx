// Page content for index.html, converted from the build.py template (src/pages/index.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand, LeadForm } from "../../components/blocks.js";
import { Articles, Faq, Guides, Quote, ReviewMarquee, Video } from "../../components/sections.js";

export default function HomePage({ root, page }: ContentProps) {
  return (
    <>
      <section className="hero">
        <Route />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Education Investment Advisors</span>
            <h1>
              Career First.
              <br />
              <span className="accent">College Second.</span>
            </h1>
            <p className="lead">
              <strong style={{ color: "#fff", fontWeight: "600" }}>The smartest college decision starts long before choosing a college.</strong>
              {" "}We help planning-oriented families make smarter education investments by discovering the right career before choosing the right educational pathway.
            </p>
            <div className="btn-row hero-actions">
              <a className="btn" href={`${root}contact-us/#book`}>
                Book a free family strategy call{" "}
                <Icon name="arrow" />
              </a>
              {" "}
              <a className="btn btn-ghost-light" href={`${root}workshops/`}>Join a free workshop</a>
            </div>
            <p className="hero-note">
              <Icon name="shield" />
              {" "}1:1 virtual guidance for families across the United States
            </p>
          </div>
          <div className="hero-visual"><Video kind="home" /></div>
        </div>
      </section>
      <div className="stats-wrap">
        <div className="container">
          <div className="stats" role="list">
            <div className="stat" role="listitem">
              <div className="stat-value">
                30
                <span className="unit">+</span>
              </div>
              <div className="stat-label">Years combined experience</div>
            </div>
            <div className="stat" role="listitem">
              <div className="stat-value">
                <span className="unit">~</span>
                $56,000
              </div>
              <div className="stat-label">Average family savings</div>
            </div>
            <div className="stat" role="listitem">
              <div className="stat-value">Thousands</div>
              <div className="stat-label">Of families served</div>
            </div>
            <div className="stat stat-wide" role="listitem">
              <div className="stat-value">ROE</div>
              <div className="stat-label">Return on Education guides<br />every recommendation</div>
            </div>
            <div className="stat" role="listitem">
              <div className="stat-value">Career-First</div>
              <div className="stat-label">Methodology</div>
            </div>
          </div>
        </div>
      </div>
      <div className="tagline-strip" aria-label="What we stand for">
        <div className="container">
          <ul>
            <li>Clarity Before College</li>
            <li>Confidence Before Commitment</li>
            <li>Purpose Before Prestige</li>
          </ul>
          <p className="tagline-sub">Invest in their future. Not just their education.</p>
        </div>
      </div>
      <section className="section-tight" id="your-path">
        <div className="container">
          <div className="section-head center reveal" style={{ marginBottom: "0" }}>
            <h2>Finding the path you were always meant to be on.</h2>
            <p>
              Choosing the right path forward after High School is not just about test scores and essay writing (though they can be important, too). It’s really about finding the path you were always meant to be on.
            </p>
            <p>Our team of experts will lead you on the journey of self-discovery that starts in early High School.</p>
            <p>This includes discovery for both student and parent on where your interest is strongest and the right school to support those dreams.</p>
          </div>
        </div>
      </section>
      <section className="section" id="career-first">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Why career first</span>
            <h2>The most expensive college mistake happens before applications begin.</h2>
            <p>
              Most families spend months researching colleges before helping their student discover the career they actually want. That’s backwards. Before investing hundreds of thousands of dollars, students deserve career clarity, and parents deserve confidence that they’re making one of the smartest investments of their lives.
            </p>
          </div>
          <div className="compare">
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
              <h3>Career-first planning</h3>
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
              We’re changing the way families think about college by replacing prestige-driven decisions with career clarity, intentional planning, and Return on Education.
            </p>
            <cite>The Pathfinders movement</cite>
          </blockquote>
        </div>
      </section>
      <section className="section bg-cream" id="how-it-works">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">It starts with four easy steps</span>
            <h2>Stop choosing colleges. Start choosing futures.</h2>
            <p>
              The best college isn’t the highest-ranked one. It’s the one that prepares your student for the future they truly want. Our career-first process builds confidence before your family chooses an educational pathway, whether that’s a university, community college, trade school, apprenticeship or military service, and it reduces costly detours, unnecessary debt and family stress.
            </p>
          </div>
          <ol className="steps">
            <li className="step reveal">
              <span className="step-marker" aria-hidden="true">
                <small>Step</small>
                1
              </span>
              <div className="step-card">
                <div>
                  <h3>Complimentary family strategy call</h3>
                  <p className="step-intro">
                    We start with a strategy call to meet your family where you are in the college and career journey. In this conversation, we:
                  </p>
                  <p className="step-motto">You can’t plan the path without knowing where you’re starting.</p>
                </div>
                <ul className="check-list">
                  <li>Learn about your child’s interests, strengths, and aspirations</li>
                  <li>Uncover common blind spots that derail many students</li>
                  <li>Answer the big question: “What should we do next?”</li>
                </ul>
              </div>
            </li>
            <li className="step reveal">
              <span className="step-marker" aria-hidden="true">
                <small>Step</small>
                2
              </span>
              <div className="step-card">
                <div>
                  <h3>{"Career exploration & student discovery"}</h3>
                  <p className="step-intro">
                    Find the “
                    <em>why</em>
                    ” before choosing the “
                    <em>where</em>
                    .” 1:1 coaching with an expert advisor using assessments, exploratory conversations, and tools, to:
                  </p>
                  <p className="step-motto">Purpose before prestige. We help your child start with purpose.</p>
                </div>
                <ul className="check-list">
                  <li>Help your student discover the career paths aligned to their interests</li>
                  <li>Outline what those paths look like in real life (education, lifestyle, income)</li>
                  <li>Build motivation and clarity so your student owns the process</li>
                </ul>
              </div>
            </li>
            <li className="step reveal">
              <span className="step-marker" aria-hidden="true">
                <small>Step</small>
                3
              </span>
              <div className="step-card">
                <div>
                  <h3>{"Educational pathway & college strategy"}</h3>
                  <p className="step-intro">Utilizing 24 academic strategy calls to help your student every step of the way. Your advisor will:</p>
                  <p className="step-motto">We take the pressure off you, and your teen, by managing the complex timeline and guiding every step.</p>
                </div>
                <ul className="check-list">
                  <li>Identify colleges (or alternative paths) that support career goals</li>
                  <li>Research schools aligned with your student’s academic and financial needs</li>
                  <li>Guide your student through essays, applications, deadlines, and decisions</li>
                </ul>
              </div>
            </li>
            <li className="step reveal">
              <span className="step-marker" aria-hidden="true">
                <small>Step</small>
                4
              </span>
              <div className="step-card">
                <div>
                  <h3>{"Final decision & financial strategy"}</h3>
                  <p className="step-intro">
                    <em>Choose with confidence. Plan with clarity.</em>
                    {" "}By the end of your journey, your family will be equipped to:
                  </p>
                  <p className="step-motto">
                    Confidence before commitment. You’ll walk away with a clear plan, confident choice, and peace of mind knowing your teen is headed down the right path.
                  </p>
                </div>
                <ul className="check-list">
                  <li>Compare acceptances, aid packages, and academic programs</li>
                  <li>Understand the short and long-term implications of each choice</li>
                  <li>Make a decision based on both heart and logic</li>
                </ul>
              </div>
            </li>
          </ol>
          <div className="btn-row reveal" style={{ marginTop: "44px", justifyContent: "center" }}>
            <a className="btn" href={`${root}contact-us/#book`}>
              Schedule an education investment consultation{" "}
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="reviews">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What families are saying</span>
            <h2>Families come back with younger siblings, and send their friends.</h2>
            <p>Less stress for parents, fewer arguments at home, and students who know where they’re headed.</p>
          </div>
          <Quote id="doug" />
          <ReviewMarquee ids="miranda,kathy,devita" />
        </div>
      </section>
      <section className="section bg-navy" id="who-we-help">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Who we help</span>
            <h2>A proven roadmap instead of guessing.</h2>
            <p>Families come to us directly, and so do the professionals who support them.</p>
          </div>
          <div className="grid-3 cards-wrap">
            <a className="card audience-card reveal" href={`${root}contact-us/#book`}>
              {" "}
              <span className="icon-chip"><Icon name="users" /></span>
              <h3>{"Families & students"}</h3>
              <p>
                For parents who want certainty, not more conflicting advice: career discovery, the right educational pathway and a plan to pay for it, with an advisor guiding the whole family.
              </p>
              <span className="text-link">Book a family strategy call</span>
              {" "}
            </a>
            {" "}
            <a className="card audience-card reveal" href={`${root}educators/`}>
              {" "}
              <span className="icon-chip"><Icon name="school" /></span>
              <h3>{"School counselors & educators"}</h3>
              <p>
                With 250 to 300 students that you’re responsible for, we help students through the details to find the right next step so you can focus on where you make the most impact.
              </p>
              <span className="text-link">Support for educators</span>
              {" "}
            </a>
            {" "}
            <a className="card audience-card reveal" href={`${root}financial-planners/`}>
              {" "}
              <span className="icon-chip"><Icon name="chart" /></span>
              <h3>Financial advisors</h3>
              <p>
                Help clients invest education dollars with the same discipline you bring to managing their wealth. We plan the education; you stay the family’s financial strategist.
              </p>
              <span className="text-link">Partner with Pathfinders</span>
              {" "}
            </a>
          </div>
        </div>
      </section>
      <section className="section bg-cream" id="free-guides">
        <div className="container split split-wide">
          <div className="reveal">
            <span className="eyebrow">Free resources</span>
            <h2>Two guides every parent should keep handy.</h2>
            <p className="lead" style={{ marginBottom: "28px" }}>
              Download our most-requested checklists and stay ahead of every deadline, test and decision.
            </p>
            <Guides arg="noimage" />
          </div>
          <div className="reveal"><LeadForm root={root} pagePath={page.path} /></div>
        </div>
      </section>
      <section className="section" id="faq">
        <div className="container faq-layout">
          <div className="sticky reveal">
            <span className="eyebrow">Questions families ask</span>
            <h2>Before you invest, ask the hard questions.</h2>
            <p className="muted">
              These are the questions parents ask us most. Still unsure where to start? A family strategy call costs nothing and gives you a clear next step.
            </p>
            <a className="btn btn-outline" href={`${root}contact-us/#book`}>Talk to an advisor</a>
          </div>
          <div className="reveal"><Faq kind="" /></div>
        </div>
      </section>
      <section className="section bg-cream" id="latest">
        <div className="container">
          <div className="section-head reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "20px", maxWidth: "none" }}>
            <div style={{ maxWidth: "640px" }}>
              <span className="eyebrow">From the knowledge base</span>
              <h2 style={{ marginBottom: "0" }}>Fresh guidance for college-bound families.</h2>
            </div>
            <a className="btn btn-outline" href={`${root}resources/`}>Browse all articles</a>
          </div>
          <Articles arg="latest:3" root={root} />
        </div>
      </section>
      <CtaBand root={root} kind="home" />
    </>
  );
}

// Page content for get-college-right.html, converted from the build.py template (src/pages/get-college-right.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { QuoteCards, Video } from "../../components/sections.js";

export default function GetCollegeRightPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Get College Right</li>
              </ol>
            </nav>
            <span className="eyebrow">For families of sophomores and juniors</span>
            <h1>You've Done Everything Right. Now Let's Get College Right Too.</h1>
            <h2 className="hero-sub">
              At Pathfinders Advisors, we help families of high school Sophomores and Juniors make informed, confident choices about college.
            </h2>
            <div className="btn-row hero-actions">
              <a className="btn" href={`${root}contact-us/#book`}>
                Schedule a Free Consultation{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="page-hero-media">
            <img src={`${C.WP}2023/09/pexels-george-pak-7972481-683x1024.jpg`} alt="George Pak portrait photo" width="683" height="1024" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <h2>You’ve guided them this far. Now the decisions get bigger.</h2>
            <p>Choosing the right major and college can feel overwhelming. With rising costs and confusing admissions systems, it’s no wonder:</p>
          </div>
          <div className="stat-callout reveal">
            <p>
              <strong>6 out of 10 families</strong>
              {" "}waste college funds on the wrong school or program
            </p>
            <p>
              <strong>The average degree</strong>
              {" "}now takes 6.2 years and costs $167,000+ per child
            </p>
          </div>
          <p className="center muted" style={{ marginTop: "22px" }}>
            You’ve invested years in your child’s success. Let’s make sure that investment leads to the right future.
          </p>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <h2>Start with the career. Choose the right school. Minimize debt.</h2>
            <p>
              We guide families through every stage of the decision-making process with a personalized plan that aligns education with purpose and financial wisdom.
            </p>
          </div>
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="compass" /></span>
              <h3>Personalized Career Mapping</h3>
              <p className="muted" style={{ margin: "0" }}>Identify your child’s strengths, interests, and career direction before choosing a college.</p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="school" /></span>
              <h3>Strategic College Selection</h3>
              <p className="muted" style={{ margin: "0" }}>
                Target schools that fit academically, socially, and financially, without paying for prestige that doesn’t pay off.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="dollar" /></span>
              <h3>Debt-Minimizing Financial Planning</h3>
              <p className="muted" style={{ margin: "0" }}>Understand true costs, aid options, and strategies to graduate without unnecessary debt.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Testimonials from parents</span>
            <h2>We’ve helped families save over $120 million in potential student debt.</h2>
            <p>Our students graduate with clarity, confidence, and a career path they’re excited about.</p>
          </div>
          <QuoteCards ids="miranda,kathy,devita" />
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container split">
          <div className="reveal">
            <h2>See how Pathfinders has helped families like yours.</h2>
            <p className="lead">Here's what families like yours have experienced with Pathfinders.</p>
          </div>
          <div className="reveal"><Video kind="about" /></div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <Route />
            <div>
              <span className="eyebrow">Every choice your child makes now shapes the life waiting for them after graduation.</span>
              <h2>Schedule your complimentary family planning session today.</h2>
              <p>Take the first step toward a clear, affordable, and purpose-driven college plan.</p>
              <p>Let’s build your child’s future with intention, not guesswork.</p>
            </div>
            <div className="btn-row">
              <a className="btn" href={`${root}contact-us/#book`}>
                Schedule a Free Consultation{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

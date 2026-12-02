// Page content for educators.html, converted from the build.py template (src/pages/educators.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand, LeadForm } from "../../components/blocks.js";

export default function EducatorsPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Educators</li>
              </ol>
            </nav>
            <span className="eyebrow">{"For school counselors & educators"}</span>
            <h1>You want all your students to be successful.</h1>
            <p className="lead">
              We can help. Pathfinders gives every student a personalized path to the right next step, so your time goes where you make the most difference.
            </p>
            <div className="btn-row hero-actions">
              <a className="btn" href="#partner">
                Ask us about free workshops{" "}
                <Icon name="arrow" />
              </a>
            </div>
            <p className="hero-note">Ask us how you can share these workshops with your families, or invite us to speak to your students at no charge.</p>
          </div>
          <div className="page-hero-media">
            <img src={`${root}assets/img/photos/teacher-helping-high-school-student.jpg`} srcSet={`${root}assets/img/photos/teacher-helping-high-school-student-768x512.jpg 768w, ${root}assets/img/photos/teacher-helping-high-school-student.jpg 1200w`} sizes="(max-width: 900px) 100vw, 560px" alt="High school teacher working one on one with a smiling student in a school library" title="Educators helping students plan for college" width="1200" height="800" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">The caseload problem</span>
            <h2>Managing every student the same way is just not possible.</h2>
            <p className="lead">We get it. There are anywhere between 250 to 300 students on your plate.</p>
            <p>
              You are managing the struggling students, the stellar students, and everything in between. We can help you by helping them figure out the necessary next step on the road to college or other options.
            </p>
            <p>Our curated and personalized student journey will set them up for success when they leave high school.</p>
          </div>
          <div className="reveal">
            <div className="card" style={{ padding: "clamp(26px,4vw,40px)" }}>
              <div className="stat-value" style={{ fontSize: "clamp(2.6rem,6vw,4rem)" }}>
                250
                <span className="unit">–</span>
                300
              </div>
              <p className="muted" style={{ margin: "6px 0 22px" }}>students on a typical counselor’s caseload</p>
              <ul className="check-list">
                <li>Struggling students who need a reason to engage and a goal to graduate</li>
                <li>Stellar students who need the right-fit challenge</li>
                <li>Struggling students and parents who have questions about classes, course load, and college</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How we partner</span>
            <h2>Help all your students achieve their path.</h2>
            <p>
              We are here to make your support for your students that much stronger. Our tailored process of identifying their strengths and skills, aligned with an in-depth analysis of school or options, will get them across the finish line.
            </p>
            <p>
              This lets you maximize your time and efforts on the students where you can make the most impact. We are not here to replace you. We are here to make your job just a bit easier.
            </p>
          </div>
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="compass" /></span>
              <h3>{"Strengths & skills discovery"}</h3>
              <p className="muted" style={{ margin: "0" }}>
                Career assessments and 1:1 conversations help each student see which paths fit who they are.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="map" /></span>
              <h3>In-depth analysis of options</h3>
              <p className="muted" style={{ margin: "0" }}>
                We match those strengths to colleges, or to trade school, apprenticeship and certification options.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="target" /></span>
              <h3>Across the finish line</h3>
              <p className="muted" style={{ margin: "0" }}>
                We guide essays, applications, deadlines, and aid decisions so students leave high school with a clear plan and confident.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="partner">
        <div className="container split split-wide">
          <div className="reveal">
            <span className="eyebrow">Let’s talk</span>
            <h2>Give every student your guidance and support.</h2>
            <p className="lead">
              Tell us about your school, district or program. We’ll share how families you refer are supported, and how our free virtual workshops can serve your parent community.
            </p>
            <ul className="check-list" style={{ marginTop: "24px" }}>
              <li>A career-first process that complements your counseling program</li>
              <li>Virtual 1:1 coaching for students and parents</li>
              <li>Free monthly workshops on careers, admissions and financial aid</li>
            </ul>
          </div>
          <div className="reveal"><LeadForm root={root} pagePath={page.path} /></div>
        </div>
      </section>
      <CtaBand root={root} kind="educators" />
    </>
  );
}

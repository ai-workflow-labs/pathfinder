// Page content for college-application-checklist.html, converted from the build.py template (src/pages/college-application-checklist.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { LeadForm } from "../../components/blocks.js";

export default function CollegeApplicationChecklistPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">College Application Checklist</li>
              </ol>
            </nav>
            <span className="eyebrow">Free checklist</span>
            <h1>Free College Application Checklist</h1>
            <h2 className="hero-sub">Take the stress out of college planning with this simple, step-by-step guide.</h2>
            <p className="lead">Get your free checklist. Just enter your name and email to get instant access.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="prose reveal">
            <h2>Applying for College? You’ve got this.</h2>
            <p className="lead">
              Whether you’re a parent or a student, starting the college application process can feel overwhelming. Our checklist makes it easier.
            </p>
            <img className="guide-illustration" src={`${C.WP}2025/05/Congrats-1024x1024.png`} alt="College Application Checklist Congrats" width="1024" height="1024" loading="lazy" />
          </div>
          <div className="reveal" id="get-checklist">
            <LeadForm resource={"College Application Timeline & Checklist"} />
            <p className="muted" style={{ fontSize: ".92rem", marginTop: "10px" }}>We respect your inbox. No spam—just helpful college prep tips.</p>
          </div>
        </div>
      </section>
      <section className="section bg-navy">
        <div className="container split" style={{ alignItems: "center" }}>
          <div className="media-frame reveal">
            <img src={`${C.WP}2025/11/unnamed.png`} alt="College Application Checklist." width="900" height="600" loading="lazy" />
          </div>
          <div className="reveal">
            <h2>Navigating the College Application Journey</h2>
            <p className="lead" style={{ color: "#DCE8EC" }}>
              {"Pathfinders College & Career Advisors, we provide 1 on 1 comprehensive college and career support. Our checklists are designed as a high level guide for high school students and their families through each stage, from freshman year to the final decision. This roadmap ensures the necessary steps are not missed."}
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="year-grid">
            <div className="card reveal year-card">
              <h2>Freshman Year: Building a Strong Academic Foundation</h2>
              <ul className="check-list">
                <li>
                  <strong>Focus on Academics:</strong>
                  {" "}Establish a solid GPA by dedicating time to studies and seeking help when needed.
                </li>
                <li>
                  <strong>Explore Extracurricular Activities:</strong>
                  {" "}Join clubs, sports, or volunteer opportunities to discover interests and build a well-rounded resume.
                </li>
                <li>
                  <strong>Develop Good Study Habits:</strong>
                  {" "}Cultivate effective time management and study skills that will benefit throughout high school.
                </li>
              </ul>
            </div>
            <div className="card reveal year-card">
              <h2>Sophomore Year: Expanding Horizons and Preparing Ahead</h2>
              <ul className="check-list">
                <li>
                  <strong>Take Challenging Courses:</strong>
                  {" "}Enroll in honors or advanced placement (AP) classes to demonstrate academic rigor.
                </li>
                <li>
                  <strong>Begin Career Exploration:</strong>
                  {" "}Utilize career assessment tools to identify potential interests and strengths.
                </li>
                <li>
                  <strong>Attend College Fairs:</strong>
                  {" "}Start exploring college options and understanding what different institutions offer.
                </li>
              </ul>
            </div>
            <div className="card reveal year-card">
              <h2>Junior Year: Laying the Groundwork for Applications</h2>
              <ul className="check-list">
                <li>
                  <strong>Take Challenging Courses:</strong>
                  {" "}Enroll in honors or advanced placement (AP) classes to demonstrate academic rigor.
                </li>
                <li>
                  <strong>Begin Career Exploration:</strong>
                  {" "}Utilize career assessment tools to identify potential interests and strengths.
                </li>
                <li>
                  <strong>Attend College Fairs:</strong>
                  {" "}Start exploring college options and understanding what different institutions offer.
                </li>
                <li>
                  <strong>Craft a Resume:</strong>
                  {" "}Document academic achievements, extracurricular activities, and volunteer work to showcase your experiences
                </li>
              </ul>
            </div>
            <div className="year-media reveal">
              <img src={`${C.WP}2025/11/unnamed-1.png`} alt="College Application Checklist Item" width="900" height="600" loading="lazy" />
              <img src={`${C.WP}2025/11/unnamed-1-1.png`} alt="College Application Checklist Item." width="900" height="600" loading="lazy" />
            </div>
            <div className="card reveal year-card">
              <h2>Senior Year: Finalizing Applications and Making Decisions</h2>
              <ul className="check-list">
                <li>
                  <strong>Finalize College List:</strong>
                  {" "}Narrow down your list to a manageable number of colleges, considering factors like location, size, and programs offered.
                </li>
                <li>
                  <strong>Complete Applications:</strong>
                  {" "}Fill out application forms accurately and thoroughly. Pay attention to deadlines and required materials.
                </li>
                <li>
                  <strong>Write Personal Essays:</strong>
                  {" "}Reflect on personal experiences and articulate your motivations and goals in compelling essays.
                </li>
                <li>
                  <strong>Submit Transcripts and Test Scores:</strong>
                  {" "}Ensure that official transcripts and standardized test scores are sent to all colleges on your list.
                </li>
                <li>
                  <strong>Apply for Financial Aid:</strong>
                  {" "}Complete the Free Application for Federal Student Aid (FAFSA) and any other required financial aid forms.
                </li>
                <li>
                  <strong>Prepare for Interviews:</strong>
                  {" "}Practice common interview questions and present yourself confidently to admissions committees.
                </li>
              </ul>
            </div>
            <div className="card reveal year-card">
              <h2>Post-Application: Making Informed Decisions</h2>
              <ul className="check-list">
                <li>
                  <strong>Review Acceptance Letters:</strong>
                  {" "}Evaluate offers from different colleges, considering factors like financial aid packages, campus culture, and program offerings.
                </li>
                <li>
                  <strong>Make Your Choice:</strong>
                  {" "}Select the college that best aligns with your goals and aspirations.
                </li>
                <li>
                  <strong>Notify Other Colleges:</strong>
                  {" "}Inform other institutions of your decision to decline their offers.
                </li>
                <li>
                  <strong>Prepare for College Life:</strong>
                  {" "}Begin planning for housing, orientation, and other aspects of college life to ensure a smooth transition.
                </li>
              </ul>
            </div>
            <div className="year-media reveal">
              <img src={`${C.WP}2025/11/unnamed-2.png`} alt="College Application Checklist Steps" width="900" height="600" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container container-narrow">
          <div className="section-head reveal" style={{ marginBottom: "20px" }}>
            <h2>Conclusion: Your Pathway to College Success.</h2>
            <p>
              {"Embarking on the college application journey is a significant step toward your future. By following this checklist, you can approach each stage with confidence and clarity. At Pathfinders College & Career Advisors, we are committed to supporting you every step of the way, ensuring that you are well-prepared to make informed decisions and achieve your college aspirations."}
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container faq-layout">
          <div className="sticky reveal">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2>Questions about the application process.</h2>
          </div>
          <div className="reveal">
            <div className="faq">
              <details open>
                <summary>1. When should I start preparing for college applications ?</summary>
                <div className="answer">
                  <p>It’s beneficial to begin planning as early as freshman year to build a strong academic and extracurricular foundation.</p>
                </div>
              </details>
              <details>
                <summary>2. How many colleges should I apply to ?</summary>
                <div className="answer"><p>Aim for a balanced list of reach, match, and safety schools to maximize your options.</p></div>
              </details>
              <details>
                <summary>3. What should I include in my college application essay ?</summary>
                <div className="answer"><p>Focus on personal experiences, challenges overcome, and your motivations for pursuing higher education.</p></div>
              </details>
              <details>
                <summary>4. How can I stay organized during the application process ?</summary>
                <div className="answer"><p>Utilize tools like calendars, checklists, and spreadsheets to track deadlines and required materials.</p></div>
              </details>
              <details>
                <summary>5. What if I miss an application deadline ?</summary>
                <div className="answer"><p>Contact the admissions office immediately to inquire about possible extensions or alternative options.</p></div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <Route />
            <div>
              <h2>Need personalized help?</h2>
              <p>
                If you’d like expert support choosing the right schools, crafting essays, or staying on track—our 1:1 sessions are here for you. Learn more about our college and career advising services.
              </p>
            </div>
            <div className="btn-row">
              <a className="btn" href={`${root}contact-us/#book`}>
                Book a Free Call{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

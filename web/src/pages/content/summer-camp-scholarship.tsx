// Page content for summer-camp-scholarship.html, converted from the build.py template (src/pages/summer-camp-scholarship.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";

export default function SummerCampScholarshipPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Summer Camp Scholarship</li>
              </ol>
            </nav>
            <span className="eyebrow">Career Exploration Summer Camp Scholarship</span>
            <h1>Summer Camp Scholarship</h1>
            <h2 className="hero-sub">Career Exploration Summer Camp Scholarship helps students discover interests and develop future-ready skills.</h2>
            <div className="btn-row hero-actions">
              <a className="btn" href="https://forms.gle/4ZxTwDPafZndii7g6" target="_blank" rel="noopener">
                Apply Now{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="page-hero-media">
            <img src={`${C.WP}2026/01/Image_2025-12-31_at_2.48.17_AM-1024x682.jpeg`} alt="Summer Camp Scholarship Opportunity" width="1024" height="682" style={{ aspectRatio: "3/2" }} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container container-narrow prose reveal">
          <span className="eyebrow">Career Exploration Summer Camp Scholarship</span>
          <h2>Introduction</h2>
          <p className="lead">
            {"Not sure what you want to do after high school? You’re not alone, but winging it is risky and expensive. Pathfinders College & Career Advisors Boot Camp helps you figure out who you are and where you’re headed before making big decisions about college, trades, or any other path. We’ll help you connect your strengths to real careers, explore your options with experts, and build a game plan that actually makes sense for your future and your wallet. The best part? We’re offering full scholarships to cover the entire $895 program cost. This is our way of ensuring that every ambitious student, regardless of financial circumstances, has access to the life-changing insights that come from genuine career exploration."}
          </p>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <h2>Learning Outcomes</h2>
            <p>
              By the end of the Career Exploration Summer Camp, you’ll leave with far more than just a certificate. You’ll have concrete answers to the questions that matter most.
            </p>
          </div>
          <div className="grid-2">
            <div className="card reveal">
              <h3>Discover Who You Are</h3>
              <ul className="check-list">
                <li>Uncover your natural strengths through fun and insightful assessments.</li>
                <li>Find out what motivates you, what lights you up, and what drains you.</li>
                <li>See how your personality fits with different careers so you can play to your strengths.</li>
                <li>Gain real self-awareness that makes future choices easier and smarter.</li>
              </ul>
            </div>
            <div className="card reveal">
              <h3>Explore Future-Proof Careers</h3>
              <ul className="check-list">
                <li>Check out high-growth careers that match your vibe.</li>
                <li>Learn what it really takes: education, skills, salary, and daily life in each job.</li>
                <li>No more guessing Get the real deal, not just what your friends or TikTok say.</li>
                <li>See the ROI of different paths: college, trades, military, or entrepreneurship.</li>
              </ul>
            </div>
            <div className="card reveal">
              <h3>Hear From People Doing The Work</h3>
              <ul className="check-list">
                <li>Day 1: Young professionals share what it’s like just starting out.</li>
                <li>Day 2: Mid-career pros talk about growth and challenges.</li>
                <li>Day 3: Executives and entrepreneurs show you what’s possible.</li>
                <li>Ask real questions and get honest answers from real people.</li>
              </ul>
            </div>
            <div className="card reveal">
              <h3>Build Your Game Plan</h3>
              <ul className="check-list">
                <li>Walk away with a career roadmap tailored to YOU.</li>
                <li>Know exactly what to do next: courses, clubs, work experience, internships.</li>
                <li>Turn stress into strategy: you’ll have a plan and a purpose.</li>
                <li>Start making moves now that will actually matter later.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="prose reveal">
            <h2>Program Overview</h2>
            <p>
              Our Career Exploration Summer Camp is a comprehensive, three-day intensive program designed to jumpstart your journey of self-discovery. Unlike traditional summer camps that focus solely on academic subjects, this program is structured around you, your interests, your strengths, and your unique potential.
            </p>
          </div>
          <div className="card reveal">
            <h3>Program Format</h3>
            <ul className="check-list">
              <li>Duration: 3 Full Days (9:00 a.m. – 3:00 p.m. daily)</li>
              <li>Target Audience: Rising sophomores, juniors, and seniors (ages 15–17)</li>
              <li>Location: Hosted on or near local college campuses (specific locations available by January 1, 2026)</li>
              <li>
                Setting: Each day includes interactive workshops, one-on-one coaching sessions, group discussions, and hands-on activities that bring career exploration to life.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section bg-navy">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <h2>Scholarship Details</h2>
            <p className="lead" style={{ color: "#DCE8EC" }}>
              We’re thrilled to offer full scholarships to exceptional high school students who demonstrate a genuine commitment to exploring their future.
            </p>
            <p>
              Scholarship Eligibility: All rising sophomores, juniors, and seniors (ages 15–17) are welcome to apply. While we offer full scholarships to qualified candidates, we also have the option to discuss alternative arrangements for families with specific financial circumstances.
            </p>
          </div>
          <div className="card reveal">
            <h3>What’s Included:</h3>
            <ul className="check-list">
              <li>Three full days of expert-led instruction and career exploration</li>
              <li>Access to interactive assessments and career exploration tools</li>
              <li>One-on-one coaching sessions with career advisors</li>
              <li>Personalized Career Roadmap document</li>
              <li>Certificate of Completion</li>
              <li>All materials and resources provided during the program</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head reveal"><h2>Benefits for Students Like You</h2></div>
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <h3>Self-Discovery That Leads to Purpose-Driven Decisions</h3>
              <p className="muted" style={{ margin: "0" }}>
                Too many high school students drift through their years without real clarity about their direction. This program changes that. By understanding your authentic interests and strengths, you’ll make decisions about classes, activities, and colleges that align with your true self, not what you think you “should” do.
              </p>
            </div>
            <div className="card reveal">
              <h3>Expert Guidance in a Supportive Environment</h3>
              <p className="muted" style={{ margin: "0" }}>
                Our advisors are not just knowledgeable; they’re trained to meet students where they are and help them see possibilities they may not have considered. You’ll be guided by professionals who have dedicated their careers to helping students like you succeed.
              </p>
            </div>
            <div className="card reveal">
              <h3>Real-World Career Insights</h3>
              <p className="muted" style={{ margin: "0" }}>
                Forget outdated career stereotypes. You’ll learn what real careers look like, the education paths that lead to them, and how to evaluate whether a particular path is right for you. This knowledge is invaluable as you approach college selection.
              </p>
            </div>
            <div className="card reveal">
              <h3>Networking with Peers Who Share Your Drive</h3>
              <p className="muted" style={{ margin: "0" }}>
                One often-overlooked benefit of the summer camp is the community you’ll join. You’ll meet other ambitious students, exchange ideas, and build connections with people who understand the pressure and excitement of planning your future.
              </p>
            </div>
            <div className="card reveal">
              <h3>A Practical Roadmap You Can Actually Use</h3>
              <p className="muted" style={{ margin: "0" }}>
                Theory is fine, but what matters is action. Your personalized Career Roadmap gives you specific next steps to take throughout the rest of high school, making it easier to stay on track and make progress toward your goals.
              </p>
            </div>
            <div className="card reveal">
              <h3>Peace of Mind for Your Family</h3>
              <p className="muted" style={{ margin: "0" }}>
                This program isn’t just for you; it benefits your entire family. When students have clarity about their direction, families experience less stress around college and career decisions. Your parents will appreciate the confidence and focus the program provides.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <span className="eyebrow">Eligibility Criteria</span>
            <h2>Who Should Apply?</h2>
            <p className="lead">Our program is ideal for you if you:</p>
            <ul className="check-list">
              <li>Are a rising sophomore, junior, or senior (ages 15–17)</li>
              <li>Are curious about your future and interested in exploring different career possibilities</li>
              <li>Want to understand your natural strengths and how they connect to career options</li>
              <li>Are looking for clarity on what comes next, whether that's college selection, course choices, or activities to pursue</li>
              <li>Are ready to take ownership of your future and make intentional decisions</li>
              <li>Believe that early exploration and planning lead to better outcomes</li>
            </ul>
            <p style={{ marginTop: "18px" }}>
              You don’t need to be a straight A student or have it all figured out. In fact, students who feel uncertain about their direction often benefit the most from this program. What matters is your willingness to engage, reflect, and take action.
            </p>
          </div>
          <div className="card reveal">
            <h3>Application Requirements:</h3>
            <p className="muted">To apply for the Career Exploration Summer Camp Scholarship, you’ll need to:</p>
            <ul className="check-list">
              <li>Complete the Application Form: Tell us a bit about yourself, your interests, and what you hope to get from the program.</li>
              <li>
                Submit an Essay: Write a short essay (250-500 words) explaining why you're interested in attending the Career Exploration Summer Camp in 2026. Share what questions you have about your future, what you're curious about, and why you believe this program would be valuable for you.
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head center reveal">
            <h2>How to Apply</h2>
            <p>Ready to take control of your future? Applying is simple and straightforward.</p>
          </div>
          <div className="mini-steps mini-steps-5">
            <div className="mini-step reveal">
              <div className="n">
                <span className="sr-only">Step{" "}</span>
                1
                <span className="sr-only">:</span>
              </div>
              <h3>Review Program Details</h3>
              <p>
                Make sure the program dates, location, and format work for your schedule. Remember, specific campus locations will be announced by January 1, 2026.
              </p>
            </div>
            <div className="mini-step reveal">
              <div className="n">
                <span className="sr-only">Step{" "}</span>
                2
                <span className="sr-only">:</span>
              </div>
              <h3>Complete the Online Application Form</h3>
              <p>
                Visit our website and fill out the application form. We’ll ask about your background, interests, academic focus, and what you hope to gain from the program.
              </p>
            </div>
            <div className="mini-step reveal">
              <div className="n">
                <span className="sr-only">Step{" "}</span>
                3
                <span className="sr-only">:</span>
              </div>
              <h3>Write Your Essay</h3>
              <p>
                Reflect on why you’re interested in career exploration and what you want to discover about yourself. This is your opportunity to tell us your story and show us why you’re a great fit for the program. Keep your essay between 250-500 words.
              </p>
            </div>
            <div className="mini-step reveal">
              <div className="n">
                <span className="sr-only">Step{" "}</span>
                4
                <span className="sr-only">:</span>
              </div>
              <h3>Upload Your Essay</h3>
              <p>Submit your essay along with your completed application form.</p>
            </div>
            <div className="mini-step reveal">
              <div className="n">
                <span className="sr-only">Step{" "}</span>
                5
                <span className="sr-only">:</span>
              </div>
              <h3>We’ll Review and Notify You</h3>
              <p>
                Our team will review all applications and notify you of the scholarship decision. Successful applicants will receive details about program logistics, including specific campus location, final schedule, and next steps.
              </p>
            </div>
          </div>
          <div className="btn-row reveal" style={{ justifyContent: "center", marginTop: "40px" }}>
            <a className="btn" href="https://forms.gle/4ZxTwDPafZndii7g6" target="_blank" rel="noopener">
              Apply Now{" "}
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

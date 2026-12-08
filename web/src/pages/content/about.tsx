// Page content for about.html, converted from the build.py template (src/pages/about.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand } from "../../components/blocks.js";
import { Video } from "../../components/sections.js";

export default function AboutPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">About Us</li>
              </ol>
            </nav>
            <span className="eyebrow">About Pathfinders</span>
            <h1>We Are Education Investment Advisors</h1>
            <p className="lead">There are a lot of great programs out there. Let us help you find the right one for you.</p>
            <div className="btn-row hero-actions">
              <a className="btn" href={`${root}contact-us/#book`}>
                Get started now{" "}
                <Icon name="arrow" />
              </a>
              {" "}
              <a className="btn btn-ghost-light" href="#team">Meet the team</a>
            </div>
          </div>
          <div className="page-hero-media">
            <img src={`${C.WP}2025/01/iStock-488580160-modified-392d6dff-f811-4327-91dc-fea3f0286496-1024x940.jpg`} alt="College student on campus" width="1024" height="940" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="prose reveal">
            <span className="eyebrow">Our story</span>
            <h2>Helping students find their best-fit career and college since 2009.</h2>
            <p className="lead">
              {"At Pathfinders College & Career Advisors we have been helping students find their best-fit career path and college for over a decade."}
            </p>
            <p>
              We started Pathfinders, then named College Liftoff, back in 2009. We were a small group of people, passionate about helping high school students find their footing on a pathway to a fulfilling career. Working with families, we quickly realized the need for assistance in the college decision-making process, especially with the rise in college costs. College fees have risen at an astronomical rate of 200%+ over the past 25 years and the trend continues. We saw how a lack of expertise in choosing an appropriate school and major costs families thousands of hard-earned dollars and time, a resource even more irreplaceable. So we tailored a service to avoid such losses and offer much-needed personalized support to students and their parents for the entire career planning, college application and securing of financial aid journey.
            </p>
            <p>
              Over the years, we have adapted, tested, improved, and proven our services based on the feedback of our students and families. And the outcomes of the college and financial aid applications they submit under our guidance. Today, many years and many satisfied clients later, we continue to improve and update our services to ensure students get the best possible, most up-to-date assistance in their college and career journey.
            </p>
            <p>
              To date, Pathfinders has graduated over 1500 seniors, successfully working with each student and their parent or parents on one-to-one educational, financial, and fit plans for getting the best Return on Education in higher education.
            </p>
            <p>We genuinely love what we do and have confidence in the service that we offer.</p>
            <div className="timeline-facts">
              <div>
                <strong>2009</strong>
                <span>Founded as College Liftoff</span>
              </div>
              <div>
                <strong>1,500+</strong>
                <span>Seniors graduated with a 1:1 plan</span>
              </div>
              <div>
                <strong>200%+</strong>
                <span>Rise in college costs over 25 years</span>
              </div>
            </div>
          </div>
          <aside className="reveal" style={{ position: "sticky", top: "120px" }}>
            <div className="card" style={{ background: "var(--navy)", borderColor: "var(--navy)", padding: "clamp(28px,4vw,44px)" }}>
              <div className="qmark" aria-hidden="true" style={{ fontFamily: "var(--font-serif)", fontSize: "5rem", lineHeight: ".6", color: "var(--orange-soft)" }}>
                “
              </div>
              <blockquote style={{ margin: "10px 0 0", fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: "1.4rem", lineHeight: "1.45", color: "#fff" }}>
                Education is one of the largest investments a family will ever make. It deserves the same thoughtful planning as retirement, investing, or buying a home.
              </blockquote>
            </div>
            <div className="media-frame" style={{ marginTop: "18px" }}>
              <img src={`${C.WP}2023/09/pexels-george-pak-7972481-scaled.jpg`} alt="George Pak portrait photo" width="1707" height="2560" loading="lazy" style={{ aspectRatio: "4/3", objectFit: "cover" }} />
            </div>
          </aside>
        </div>
      </section>
      <section className="section bg-navy" id="what-we-believe">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What we believe</span>
            <h2>We don’t sell college coaching. We help families make one of the largest investments of their lives.</h2>
          </div>
          <div className="grid-3 cards-wrap belief-grid">
            <div className="belief reveal">
              <span className="belief-label">Our category</span>
              <p className="belief-text">Education Investment Advisors.</p>
              <p>Not another admissions consultant. We bring the discipline of financial planning to the education decision.</p>
            </div>
            <div className="belief reveal">
              <span className="belief-label">Our promise</span>
              <p className="belief-text">Career first. College second.</p>
              <p>
                We help planning-oriented families make smarter education investments by discovering the right career before choosing the right educational pathway.
              </p>
            </div>
            <div className="belief reveal">
              <span className="belief-label">Our movement</span>
              <p className="belief-text">Purpose before prestige.</p>
              <p>We’re replacing prestige-driven decisions with career clarity, intentional planning, and Return on Education (ROE).</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our services</span>
            <h2>Three ways to work with us.</h2>
            <p>Every option is built on the same career-first approach and the same goal: the best Return on Education (ROE) for your family.</p>
          </div>
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="users" /></span>
              <h3>1:1 coaching</h3>
              <p className="muted">
                1:1 coaching, where we assist with the highly individual process of selecting a career and college. An advisor stays beside your student from discovery to decision.
              </p>
              <a className="text-link" href={`${root}contact-us/#book`}>Book a strategy call</a>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="book" /></span>
              <h3>{"College & Career Planning Course"}</h3>
              <p className="muted">
                {"The Pathfinders College & Career Planning Course: A self-paced, online course, created from our cumulative decades of experience. The course supports college applicants through all the phases of finding a career and applying to the most suitable college."}
              </p>
              <a className="text-link" href={`${C.SITE}/register/`}>Register for the course</a>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="video" /></span>
              <h3>Free virtual workshops</h3>
              <p className="muted">
                Live monthly sessions on career discovery, admissions, financial aid and education investment planning, with recordings for registrants.
              </p>
              <a className="text-link" href={`${root}workshops/`}>See upcoming dates</a>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="team">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Our team</span>
            <h2>The people beside your family.</h2>
          </div>
          <div className="team-grid">
            <article className="team-card reveal">
              <div className="photo"><img src={`${C.WP}2025/04/image3.png`} alt="Aaron Greene" width="600" height="600" loading="lazy" /></div>
              <div className="body">
                <h3 style={{ marginBottom: "4px" }}>Aaron Greene</h3>
                <div className="role">{"Founder & Lead Advisor"}</div>
                <div className="team-text" id="team-aaron-greene">
                  <p>
                    With 16 years in college planning and an engineering mindset, Aaron brings a rigorous, people-first approach to connecting students and families with real opportunities.
                  </p>
                  <p>
                    He holds a degree in mechanical engineering, which shows in his solution-based, rigorous and methodical approach to career and college planning. But that is where the engineering mindset ends: Aaron is a people person, with a heart as big as his knowledge of the US college system.
                  </p>
                  <p>He works with families, connecting students with their dreams and helping families make solid investments in their own futures.</p>
                  <div className="fun-fact">
                    <strong>Fun fact</strong>
                    Aaron earned over $40k in financial aid attending college in his chosen path, and he is keen to share his strategies for funding your education.
                  </div>
                </div>
                <div className="team-actions">
                  <button type="button" className="read-more team-toggle" aria-expanded="false" aria-controls="team-aaron-greene" hidden>Read more</button>
                </div>
              </div>
            </article>
            <article className="team-card reveal">
              <div className="photo"><img src={`${C.WP}2025/04/image2.png`} alt="Susan Cornish" width="600" height="600" loading="lazy" /></div>
              <div className="body">
                <h3 style={{ marginBottom: "4px" }}>Susan Cornish</h3>
                <div className="role">Pathfinders team</div>
                <div className="team-text" id="team-susan-cornish">
                  <p>
                    With over 19 years in corporate America and 15+ years as an entrepreneur, Sue brings real-world insight to every family she guides. She’s passionate about helping young people step into the world confident and equipped for their chosen path.
                  </p>
                  <p>She holds a degree in economics.</p>
                  <div className="fun-fact">
                    <strong>Fun fact</strong>
                    Sue has not spent a single year using her degree, yet she would not change a thing if she could choose a major again. She loves equipping families to tackle college and career planning with no regrets.
                  </div>
                </div>
                <div className="team-actions">
                  <button type="button" className="read-more team-toggle" aria-expanded="false" aria-controls="team-susan-cornish" hidden>Read more</button>
                  <a className="text-link team-link" href={`${root}susan-cornish/`}>
                    View full profile
                    <span className="sr-only">{" "}of Susan Cornish</span>
                  </a>
                </div>
              </div>
            </article>
            <article className="team-card reveal">
              <div className="photo photo-round"><img src={`${C.WP}2026/03/Amy-Wisdom-300x300.webp`} alt="Amy Wisdom" width="600" height="600" loading="lazy" /></div>
              <div className="body">
                <h3 style={{ marginBottom: "4px" }}>Amy Wisdom</h3>
                <div className="role">Pathfinders team</div>
                <div className="team-text" id="team-amy-wisdom">
                  <p>
                    Amy is a dedicated Realtor and proud mom who knows firsthand what it takes to balance a busy career with big family milestones. She brings warmth, organization, and real-world perspective to every family she works with.
                  </p>
                </div>
                <div className="team-actions">
                  <button type="button" className="read-more team-toggle" aria-expanded="false" aria-controls="team-amy-wisdom" hidden>Read more</button>
                  <a className="text-link team-link" href={`${root}amy-wisdom/`}>
                    View full profile
                    <span className="sr-only">{" "}of Amy Wisdom</span>
                  </a>
                </div>
              </div>
            </article>
            <article className="team-card reveal">
              <div className="photo"><img src={`${C.WP}2025/04/image4.png`} alt="Aly Foster" width="600" height="600" loading="lazy" /></div>
              <div className="body">
                <h3 style={{ marginBottom: "4px" }}>Aly Foster</h3>
                <div className="role">Pathfinders team</div>
                <div className="team-text" id="team-aly-foster">
                  <p>
                    With a decade of experience guiding families, Aly holds a degree in business administration and knows how to help parents and students make confident, personalized decisions along the way.
                  </p>
                  <div className="fun-fact">
                    <strong>Fun fact</strong>
                    Aly moved across the country in her junior year to a new college and major. She knows the stress of big decisions and loves easing the burden for parents when the road ahead seems unclear.
                  </div>
                </div>
                <div className="team-actions">
                  <button type="button" className="read-more team-toggle" aria-expanded="false" aria-controls="team-aly-foster" hidden>Read more</button>
                  <a className="text-link team-link" href={`${root}aly-foster/`}>
                    View full profile
                    <span className="sr-only">{" "}of Aly Foster</span>
                  </a>
                </div>
              </div>
            </article>
            <article className="team-card reveal">
              <div className="photo photo-round">
                <img src={`${C.WP}2026/11/Alyssa-Rader-300x300.webp`} alt="Alyssa Rader" width="600" height="600" loading="lazy" />
              </div>
              <div className="body">
                <h3 style={{ marginBottom: "4px" }}>Alyssa Rader</h3>
                <div className="role">Pathfinders team</div>
                <div className="team-text" id="team-alyssa-rader">
                  <p>
                    Alyssa knows firsthand that the college path isn’t always a straight line, after changing her own major three times. She’s passionate about helping students and families navigate their journey with confidence and support.
                  </p>
                </div>
                <div className="team-actions">
                  <button type="button" className="read-more team-toggle" aria-expanded="false" aria-controls="team-alyssa-rader" hidden>Read more</button>
                  <a className="text-link team-link" href={`${root}alyssa-rader/`}>
                    View full profile
                    <span className="sr-only">{" "}of Alyssa Rader</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">See it for yourself</span>
            <h2>See how Pathfinders has helped families like yours.</h2>
            <p className="lead">Meet the Pathfinders team — and hear from families who found their path.</p>
            <a className="btn btn-outline" href={`${root}contact-us/#book`} style={{ marginTop: "12px" }}>Book a free family strategy call</a>
          </div>
          <div className="reveal"><Video kind="about" /></div>
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

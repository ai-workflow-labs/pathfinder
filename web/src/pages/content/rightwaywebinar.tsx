// Page content for rightwaywebinar.html, converted from the build.py template (src/pages/rightwaywebinar.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand } from "../../components/blocks.js";

export default function RightwaywebinarPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container page-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Webinar</li>
              </ol>
            </nav>
            <span className="eyebrow">Free 30 minute webinar</span>
            <h1>There is a Right Way to Plan for College</h1>
            <p className="lead">
              Watch this 30 minute webinar to learn how to find the right college at the right cost for your high school sophomore or junior!
            </p>
            <div className="btn-row hero-actions">
              <a className="btn" href={`${root}workshops/#register`}>
                Register now{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="page-hero-media">
            <img src={`${root}assets/img/photos/father-daughter-using-tablet-at-home.jpg`} srcSet={`${root}assets/img/photos/father-daughter-using-tablet-at-home-768x512.jpg 768w, ${root}assets/img/photos/father-daughter-using-tablet-at-home.jpg 1200w`} sizes="(max-width: 900px) 100vw, 560px" alt="Father and teenage daughter using a tablet together at home" title="College and career planning webinar for families" width="1200" height="800" style={{ aspectRatio: "3/2" }} />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head center reveal"><h2>What Will We Cover</h2></div>
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="bar" /></span>
              <h3>Calculating ROI on an Education</h3>
              <p className="muted" style={{ margin: "0" }}>
                There's a way to see if that expensive degree will be worth it in the long run... or leave you or your child in debt for years to come.
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="compass" /></span>
              <h3>Choosing the Right Majors</h3>
              <p className="muted" style={{ margin: "0" }}>
                There are hundreds of college majors out there. How do you figure out which one is right for your child?
              </p>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="dollar" /></span>
              <h3>Saving on College Costs</h3>
              <p className="muted" style={{ margin: "0" }}>
                There are many options for offsetting the cost of college. (Not to mention, college tuition is actually negotiable.)
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container host-card">
          <img className="reveal" src={`${C.WP}2020/11/Aaron-logo-removed-circle.png`} alt="Aaron Greene photo" width="600" height="600" loading="lazy" style={{ aspectRatio: "1/1", borderRadius: "50%" }} />
          <div className="reveal">
            <h2>About The Speaker</h2>
            <p className="lead">
              Aaron Greene is the President and CEO of{" "}
              <a href={`${root}`}>IN College Planning</a>
              , Ohio’s premier college planning agency. His team of college planning professionals is committed to making college more accessible and planning for it less intimidating. They have helped nearly a thousand students—and counting—identify their ideal career paths and get into their perfect colleges while saving them more than $50 million in the process.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head reveal"><h2>Testimonials</h2></div>
          <div className="grid-3 cards-wrap">
            <figure className="review reveal" style={{ margin: "0" }}>
              <blockquote style={{ margin: "0" }}>
                <p>
                  When my family and I came to IN College Planning, I was in a state of constant anxiety and confusion in regard to the college planning process. As a sophomore in high school, I had no idea what I wanted to do or where I wanted to go to school. After just one meeting with Aaron Greene, my situation started to make a complete transformation. The entire IN College Planning team has the college planning process down to a science.
                </p>
              </blockquote>
              <figcaption className="review-name" style={{ marginTop: "12px" }}>Collin, Class of '18</figcaption>
            </figure>
            <figure className="review reveal" style={{ margin: "0" }}>
              <blockquote style={{ margin: "0" }}>
                <p>
                  IN College Planning saved our family over $80,000 on our daughter’s education She graduated in two years with no debt and was able to get a job in her field right away making over $40,000 per year. I tell all of our friends who have kids in high school that it is a great investment in your kids future and your pocketbook. Highly recommend their program.
                </p>
              </blockquote>
              <figcaption className="review-name" style={{ marginTop: "12px" }}>Barry, Parent</figcaption>
            </figure>
            <figure className="review reveal" style={{ margin: "0" }}>
              <blockquote style={{ margin: "0" }}>
                <p>
                  If we could give IN 10 stars we would. They are simply the best at what they do and no other college planning program is as comprehensive. The services they provide include, but are not limited to, Career Planning, How to Find the School with the Best Fit, Admissions Support and College Funding. Each student’s experience is unique.
                </p>
              </blockquote>
              <figcaption className="review-name" style={{ marginTop: "12px" }}>Jackie, Parent</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

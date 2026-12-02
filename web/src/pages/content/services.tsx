// Page content for services.html, converted from the build.py template (src/pages/services.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand } from "../../components/blocks.js";

export default function ServicesPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Services</li>
              </ol>
            </nav>
            <span className="eyebrow">How we help</span>
            <h1>Services</h1>
            <p className="lead">
              Every option is built on the same career-first approach and the same goal: the best Return on Education (ROE) for your family.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid-3 cards-wrap">
            <div className="card reveal">
              <span className="icon-chip"><Icon name="users" /></span>
              <h2 className="card-title">1:1 coaching</h2>
              <p className="muted">
                1:1 coaching, where we assist with the highly individual process of selecting a career and college. An advisor stays beside your student from discovery to decision.
              </p>
              <a className="text-link" href={`${root}contact-us/#book`}>Book a strategy call</a>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="book" /></span>
              <h2 className="card-title">{"College & Career Planning Course"}</h2>
              <p className="muted">
                {"The Pathfinders College & Career Planning Course: A self-paced, online course, created from our cumulative decades of experience. The course supports college applicants through all the phases of finding a career and applying to the most suitable college."}
              </p>
              <a className="text-link" href={`${C.SITE}/register/`}>Register for the course</a>
            </div>
            <div className="card reveal">
              <span className="icon-chip"><Icon name="video" /></span>
              <h2 className="card-title">Free virtual workshops</h2>
              <p className="muted">
                Live monthly sessions on career discovery, admissions, financial aid and education investment planning, with recordings for registrants.
              </p>
              <a className="text-link" href={`${root}workshops/`}>See upcoming dates</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

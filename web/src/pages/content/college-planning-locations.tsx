// Page content for college-planning-locations.html, converted from the build.py template (src/pages/college-planning-locations.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";
import { Locations } from "../../components/sections.js";

export default function CollegePlanningLocationsPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href={`${root}`}>Home</a></li>
              <li aria-current="page">Locations</li>
            </ol>
          </nav>
          <span className="eyebrow">Available virtually</span>
          <h1>College Planning Locations</h1>
          <h2 className="hero-sub">{"College & Career Planning Near You"}</h2>
          <p className="lead">
            Pathfinders Advisors helps students and families across the country navigate the college planning process. Explore our local guides to find personalized support in your area.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Available Virtually</span>
            <h2>Locations We Serve</h2>
            <p>Coaching, the online course and our workshops are all virtual, so we work with families across the United States.</p>
          </div>
          <Locations root={root} />
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="cta-band reveal">
            <Route />
            <div>
              <h2>Ready to Start Planning?</h2>
              <p>
                No matter where you are, Pathfinders can help your family navigate the college planning journey. Start with a free strategy call today.
              </p>
            </div>
            <div className="btn-row">
              <a className="btn" href={`${root}contact-us/#book`}>
                Book Your Free Strategy Call{" "}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

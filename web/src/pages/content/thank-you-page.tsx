// Page content for thank-you-page.html, converted from the build.py template (src/pages/thank-you-page.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";

export default function ThankYouPagePage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <Route />
        <div className="container">
          <h1>Thank you</h1>
          <h2 className="hero-sub">Our College Admission Planner will be in touch with you.</h2>
          <div className="btn-row hero-actions">
            <a className="btn" href={`${root}`}>
              Back to home{" "}
              <Icon name="arrow" />
            </a>
            {" "}
            <a className="btn btn-ghost-light" href={`${root}resources/`}>Browse the knowledge base</a>
          </div>
        </div>
      </section>
    </>
  );
}

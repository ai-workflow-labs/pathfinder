// Page content for 404.html, converted from the build.py template (src/pages/404.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";

export default function NotFoundPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <Route />
        <div className="container">
          <span className="eyebrow">Off the path</span>
          <h1>We couldn’t find that page.</h1>
          <p className="lead">The page may have moved. Let’s get you back on track.</p>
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

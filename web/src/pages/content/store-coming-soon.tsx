// Page content for store-coming-soon.html, converted from the build.py template (src/pages/store-coming-soon.html).
import type { ContentProps } from "./types.js";
import { Icon, Route } from "../../components/site.js";

export default function StoreComingSoonPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <Route />
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href={`${root}`}>Home</a></li>
              <li aria-current="page">{page.name}</li>
            </ol>
          </nav>
          <span className="eyebrow">Store</span>
          <h1>Great things are on the horizon</h1>
          <p className="lead">Something big is brewing! Our store is in the works and will be launching soon!</p>
          <div className="btn-row hero-actions">
            <a className="btn" href={`${root}contact-us/#book`}>
              Book a free strategy call{" "}
              <Icon name="arrow" />
            </a>
            {" "}
            <a className="btn btn-ghost-light" href={`${root}workshops/`}>See upcoming workshops</a>
          </div>
        </div>
      </section>
    </>
  );
}

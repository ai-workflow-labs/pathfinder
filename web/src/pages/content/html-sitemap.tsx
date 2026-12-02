// Page content for html-sitemap.html, converted from the build.py template (src/pages/html-sitemap.html).
import type { ContentProps } from "./types.js";
import { Route } from "../../components/site.js";
import { HtmlSitemap } from "../../components/sections.js";

export default function HtmlSitemapPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">HTML Sitemap</li>
              </ol>
            </nav>
            <h1>HTML Sitemap</h1>
            <p className="lead">Every page and article on the Pathfinders site.</p>
          </div>
        </div>
      </section>
      <section className="section"><div className="container"><HtmlSitemap root={root} /></div></section>
    </>
  );
}

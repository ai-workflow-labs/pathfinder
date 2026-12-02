// Page content for testimonials.html, converted from the build.py template (src/pages/testimonials.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Route } from "../../components/site.js";
import { CtaBand } from "../../components/blocks.js";
import { Testimonials } from "../../components/sections.js";

export default function TestimonialsPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Testimonials</li>
              </ol>
            </nav>
            <span className="eyebrow">What families say</span>
            <h1>Testimonials</h1>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide">
          <div className="prose reveal">
            <h2>We Want What's Best for Your Student</h2>
            <p className="lead">
              The college selection process is an exciting journey filled with opportunities. It’s a moment that carries significant financial considerations, but it also offers a chance for personal and academic growth. While it may seem overwhelming, especially for families navigating this path for the first time, we are here to provide guidance and support. nothing short of a perfect storm. A highly-charged moment triggering unprecedented financial implications all wrapped in a blanket of confusion. For most families, these are uncharted waters.
            </p>
            <p>
              We serve as a beacon of wisdom and our families come to us to help them balance an emotional decision with discipline, logic, and expertise. They want what’s best for their student. We want what’s best for their child. Together, we are Pathfinders.
            </p>
          </div>
          <div className="reveal">
            <img className="testimonial-photo" src={`${C.WP}2020/11/female-student-1.png`} alt="Female Student Testimonial Photo" width="600" height="600" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="section bg-cream">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">In their words</span>
            <h2>Families who found their path.</h2>
          </div>
          <Testimonials />
        </div>
      </section>
      <CtaBand root={root} kind="" />
    </>
  );
}

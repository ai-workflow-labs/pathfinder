// Page content for contact-us.html, converted from the build.py template (src/pages/contact-us.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Route } from "../../components/site.js";
import { LeadForm } from "../../components/blocks.js";

export default function ContactUsPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href={`${root}`}>Home</a></li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <span className="eyebrow">Let us help you!</span>
          <h1>Contact us</h1>
          <h2 className="hero-sub">Get in touch for all the support you need on your path to a bright future.</h2>
          <p className="lead">Pick a time for a free family strategy call, or send us a message.</p>
        </div>
      </section>
      <section className="section" id="book">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal">
            <span className="eyebrow">Book a free strategy call</span>
            <h2>Want to have a chat? Schedule your meeting with our team now.</h2>
            <p className="muted">
              Choose a time that works for your family. Your advisor will learn about your student, point out common blind spots and help you decide what to do next.
            </p>
            <div className="card call-card">
              <h3>What happens on the call</h3>
              <ul className="call-facts" aria-label="About the call">
                <li>Complimentary</li>
                <li>About 1 hour</li>
                <li>Virtual, for families across the United States</li>
              </ul>
              <p className="muted">
                We’ll learn more about your student, where your family is today, and what questions or concerns you have about the road ahead. In this conversation, we:
              </p>
              <ul className="check-list">
                <li>Learn about your child’s interests, strengths, and aspirations</li>
                <li>Uncover common blind spots that derail many students</li>
                <li>Answer the big question: “What should we do next?”</li>
              </ul>
              <p className="call-note">
                Most families leave that conversation having learned more about their student’s career thoughts than they knew before the call.
              </p>
            </div>
            <div className="card qr-card">
              <img src={`${root}assets/img/booking-qr.png`} alt="QR code to book a Pathfinders advising session" width="120" height="120" loading="lazy" />
              <div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>On your phone?</h3>
                <p className="muted" style={{ margin: "0", fontSize: ".98rem" }}>
                  Click{" "}
                  <a href={`${C.BOOK_URL}`} target="_blank" rel="noopener">here</a>
                  {" "}or scan the QR code to open our booking calendar.
                </p>
              </div>
            </div>
          </div>
          <div className="contact-aside">
            <div className="reveal"><LeadForm root={root} pagePath={page.path} /></div>
            <div className="card reveal">
              <h3 style={{ fontSize: "1.05rem" }}>Follow us on social media</h3>
              <p className="muted" style={{ fontSize: ".98rem" }}>College and career tips, workshop dates and family stories.</p>
              <div className="socials" style={{ marginTop: "6px" }}>
                <a href="https://www.instagram.com/pathfindersadvisors/" target="_blank" rel="noopener" aria-label="Pathfinders on Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"></rect>
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"></circle>
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"></circle>
                  </svg>
                </a>
                {" "}
                <a href="https://www.facebook.com/incollegeplanning" target="_blank" rel="noopener" aria-label="Pathfinders on Facebook">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M14 8.5V6.8c0-.8.5-1 .9-1h2.4V2.1L14 2c-3.6 0-4.4 2.7-4.4 4.4v2.1H7.5v3.8h2.1V22h4.4v-9.7h3l.4-3.8H14z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

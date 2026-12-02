// Page content for aly-foster.html, converted from the build.py template (src/pages/aly-foster.html).
import type { ContentProps } from "./types.js";
import { C } from "../../data.js";
import { Icon, Route } from "../../components/site.js";
import { CtaBand, LeadForm } from "../../components/blocks.js";

export default function AlyFosterPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li><a href={`${root}about/`}>About Us</a></li>
                <li aria-current="page">Aly Foster</li>
              </ol>
            </nav>
            <span className="eyebrow">Pathfinders team</span>
            <h1>Aly Foster</h1>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="prose reveal">
            <h2>My Story</h2>
            <p>
              Aly holds a degree in business administration and has spent more than sixteen years guiding parents and their children through big decisions. Her focus is always on what’s right for each student and each family, not on a one-size-fits-all answer.
            </p>
            <p>
              Her path to that work wasn’t a straight line. Aly started college without a clear plan. She first considered nursing, then switched to business. She even moved across the country to a new college for the new major. She came out of it with a career she loves, but she also knows how much time, money and stress earlier career clarity could have saved her.
            </p>
            <p>
              That experience is why she believes in Pathfinders’ approach: career first, college second. When a student understands who they want to become, each decision after that feels less like a guess and more like a plan.
            </p>
            <p>
              Aly makes sure every family gets a clear, organized and personal experience from the first conversation to the last. Her favorite part of the work is watching parents go from feeling overwhelmed to feeling confident, and seeing students get excited about their first job offer…not just their college acceptances.
            </p>
          </div>
          <div className="reveal profile-aside">
            <div className="profile-photo"><img src={`${C.WP}2025/04/image4.png`} alt="Aly Foster" width="600" height="600" /></div>
            <a className="btn" href="#contact_form">
              Contact me for college planning{" "}
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      </section>
      <section className="section bg-cream" id="contact_form">
        <div className="container split split-wide" style={{ alignItems: "start" }}>
          <div className="reveal"><LeadForm root={root} pagePath={page.path} /></div>
          <div className="contact-aside">
            <div className="card qr-card reveal">
              <img src={`${C.WP}2026/10/pf-advising-session-qr.png`} alt="QR code to book a Pathfinders advising session" width="120" height="120" loading="lazy" />
              <div>
                <h2 style={{ fontSize: "1.15rem", marginBottom: "6px" }}>Want to have a chat? Schedule your meeting with our team now.</h2>
                <p className="muted" style={{ margin: "0", fontSize: ".98rem" }}>
                  Click{" "}
                  <a href={`${C.BOOK_URL}`} target="_blank" rel="noopener">here</a>
                  {" "}or scan the QR code to open our booking calendar.
                </p>
              </div>
            </div>
            <div className="card reveal">
              <h2 style={{ fontSize: "1.15rem" }}>Follow us on social media.</h2>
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
      <CtaBand root={root} kind="" />
    </>
  );
}

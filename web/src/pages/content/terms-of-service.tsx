// Page content for terms-of-service.html, converted from the build.py template (src/pages/terms-of-service.html).
import type { ContentProps } from "./types.js";
import { Route } from "../../components/site.js";

export default function TermsOfServicePage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Terms of Service</li>
              </ol>
            </nav>
            <h1>Terms of Service</h1>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container container-narrow prose legal">
          <h2>{"SMS Terms & Conditions"}</h2>
          <p>
            {"Pathfinders College & Career Advisors LLC may offer text-message communications for clients, prospective clients, parents, students, and others who expressly choose to receive them."}
          </p>
          <p>
            Depending on the consent you provide, messages may include appointment and scheduling reminders, advising and client-service updates, educational information, event information, program or service announcements, and promotional communications.
          </p>
          <p>Message frequency varies. Message and data rates may apply.</p>
          <p>Consent to receive SMS messages is not a condition of purchasing Pathfinders services.</p>
          <p>
            You may opt out at any time by replying STOP. For assistance, reply HELP, call{" "}
            <a href="tel:+16149638471">614-963-8471</a>
            , or email{" "}
            <a href="mailto:scornish@pathfindersadvisors.com">scornish@pathfindersadvisors.com</a>
            .
          </p>
          <p>Wireless carriers are not responsible for delayed or undelivered messages.</p>
          <p>
            For information about how Pathfinders collects and uses personal information, please review our{" "}
            <a href={`${root}privacy-policy/`}>Privacy Policy</a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

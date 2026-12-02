// Page content for privacy-policy.html, converted from the build.py template (src/pages/privacy-policy.html).
import type { ContentProps } from "./types.js";
import { Route } from "../../components/site.js";

export default function PrivacyPolicyPage({ root, page }: ContentProps) {
  return (
    <>
      <section className="page-hero">
        <Route />
        <div className="container">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><a href={`${root}`}>Home</a></li>
                <li aria-current="page">Privacy Policy</li>
              </ol>
            </nav>
            <h1>Privacy Policy</h1>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container container-narrow prose legal">
          <p>
            Your privacy is very important to us. Accordingly, we have developed this Policy in order for you to understand how we collect, use, communicate and disclose and make use of personal information. The following outlines our privacy policy.
          </p>
          <ul>
            <li>Before or at the time of collecting personal information, we will identify the purposes for which information is being collected.</li>
            <li>
              We will collect and use personal information solely with the objective of fulfilling those purposes specified by us and for other compatible purposes, unless we obtain the consent of the individual concerned or as required by law.
            </li>
            <li>We will only retain personal information as long as necessary for the fulfillment of those purposes.</li>
            <li>
              We will collect personal information by lawful and fair means and, where appropriate, with the knowledge or consent of the individual concerned.
            </li>
            <li>
              Personal data should be relevant to the purposes for which it is to be used, and, to the extent necessary for those purposes, should be accurate, complete, and up-to-date.
            </li>
            <li>
              We will protect personal information by reasonable security safeguards against loss or theft, as well as unauthorized access, disclosure, copying, use or modification.
            </li>
            <li>
              We will make readily available to customers information about our policies and practices relating to the management of personal information.
            </li>
          </ul>
          <p>
            We are committed to conducting our business in accordance with these principles in order to ensure that the confidentiality of personal information is protected and maintained.
          </p>
          <h2>Text Messaging (SMS)</h2>
          <p>
            {"If you choose to receive text messages from Pathfinders College & Career Advisors LLC, we may use the mobile number you provide to send the categories of messages for which you have given consent."}
          </p>
          <p>
            Consent to receive marketing text messages is separate from consent to receive non-marketing or client-service messages. You may choose to receive either, both, or neither.
          </p>
          <p>
            We do not sell, rent, or share mobile phone numbers, SMS opt-in information, or SMS consent information with third parties or affiliates for their marketing or promotional purposes.
          </p>
          <p>
            {"Message frequency may vary. Message and data rates may apply. You may opt out of text messages at any time by replying STOP. For assistance, reply HELP or contact Pathfinders College & Career Advisors at"}{" "}
            <a href="mailto:scornish@pathfindersadvisors.com">scornish@pathfindersadvisors.com</a>
            {" "}or{" "}
            <a href="tel:+16149638471">614-963-8471</a>
            .
          </p>
          <p>Your decision whether to consent to text messaging does not affect your ability to inquire about or purchase Pathfinders services.</p>
        </div>
      </section>
    </>
  );
}

// Which content component renders which page (PAGES[].src). Generated with the page components.
import type { ReactElement } from "react";
import type { ContentProps } from "./types.js";
import NotFoundPage from "./404.js";
import AboutPage from "./about.js";
import AlyFosterPage from "./aly-foster.js";
import AlyssaRaderPage from "./alyssa-rader.js";
import AmyWisdomPage from "./amy-wisdom.js";
import CollegeApplicationChecklistPage from "./college-application-checklist.js";
import CollegePlanningLocationsPage from "./college-planning-locations.js";
import ContactUsPage from "./contact-us.js";
import EducatorsPage from "./educators.js";
import FaqPage from "./faq.js";
import FinancialPlannersPage from "./financial-planners.js";
import GetCollegeRightPage from "./get-college-right.js";
import HtmlSitemapPage from "./html-sitemap.js";
import HomePage from "./home.js";
import PrivacyPolicyPage from "./privacy-policy.js";
import ResourcesPage from "./resources.js";
import RightwaywebinarPage from "./rightwaywebinar.js";
import SatActQuickReferenceGuidePage from "./sat-act-quick-reference-guide.js";
import ServicesPage from "./services.js";
import StoreComingSoonPage from "./store-coming-soon.js";
import SummerCampScholarshipPage from "./summer-camp-scholarship.js";
import SusanCornishPage from "./susan-cornish.js";
import TermsOfServicePage from "./terms-of-service.js";
import TestimonialsPage from "./testimonials.js";
import ThankYouPagePage from "./thank-you-page.js";
import WorkshopsPage from "./workshops.js";

export const CONTENT: Record<string, (p: ContentProps) => ReactElement> = {
  "404.html": NotFoundPage,
  "about.html": AboutPage,
  "aly-foster.html": AlyFosterPage,
  "alyssa-rader.html": AlyssaRaderPage,
  "amy-wisdom.html": AmyWisdomPage,
  "college-application-checklist.html": CollegeApplicationChecklistPage,
  "college-planning-locations.html": CollegePlanningLocationsPage,
  "contact-us.html": ContactUsPage,
  "educators.html": EducatorsPage,
  "faq.html": FaqPage,
  "financial-planners.html": FinancialPlannersPage,
  "get-college-right.html": GetCollegeRightPage,
  "html-sitemap.html": HtmlSitemapPage,
  "index.html": HomePage,
  "privacy-policy.html": PrivacyPolicyPage,
  "resources.html": ResourcesPage,
  "rightwaywebinar.html": RightwaywebinarPage,
  "sat-act-quick-reference-guide.html": SatActQuickReferenceGuidePage,
  "services.html": ServicesPage,
  "store-coming-soon.html": StoreComingSoonPage,
  "summer-camp-scholarship.html": SummerCampScholarshipPage,
  "susan-cornish.html": SusanCornishPage,
  "terms-of-service.html": TermsOfServicePage,
  "testimonials.html": TestimonialsPage,
  "thank-you-page.html": ThankYouPagePage,
  "workshops.html": WorkshopsPage,
};

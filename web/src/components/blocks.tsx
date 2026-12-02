// Building blocks used inside pages: the lead form, post cards, call-to-action bands and the author box.
// Ported from r_form(), post_card(), r_cta(), post_cta() and author_box() in build.py.
import { C, PHOTOS, POSTS, PostPage, PostSummary } from "../data.js";
import { fmtDate, link, unescapeHtml } from "../html.js";
import { Icon, NOW, Route } from "./site.js";

const year = NOW.getUTCFullYear();
const GRAD_YEARS = [...Array.from({ length: 6 }, (_, i) => String(year + i)), "Other / not sure"];

type FieldProps = { id: string; name: string; label: string; type?: string; required?: boolean; full?: boolean; auto?: string; options?: string[]; rows?: number; ph?: string };
/** A form field. The label text shows as the placeholder (a shorter form); the label itself stays
 *  in the markup, visually hidden, so screen readers and autofill still name the field. */
function Field({ id, name, label, type = "text", required, full, auto, options, rows, ph }: FieldProps) {
  const fid = `f-${name}-${id}`;
  const shown = ph ?? (required ? `${label} *` : label);
  const control = options ? (
    <select id={fid} name={name} required={required}><option value="">{shown}</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
  ) : rows ? (
    <textarea id={fid} name={name} rows={rows} autoComplete={auto} placeholder={shown} required={required}></textarea>
  ) : (
    <input id={fid} name={name} type={type} autoComplete={auto} placeholder={shown} required={required} />
  );
  return (
    <div className={full ? "field full" : "field"}>
      <label className="sr-only" htmlFor={fid}>{label}{required ? " (required)" : null}</label>{control}
    </div>
  );
}

const SMS = [
  ["sms_service", "sms1", "I agree to receive non-marketing text messages from Pathfinders College & Career Advisors LLC regarding appointments, scheduling, advising services and other communications related to services I have requested. Message frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to opt out."],
  ["sms_marketing", "sms2", "I agree to receive marketing text messages from Pathfinders College & Career Advisors LLC regarding educational resources, events, programs, services and promotions. Message frequency may vary. Message and data rates may apply. Reply HELP for help or STOP to opt out."],
];

let formCount = 0;
/** The site's single lead form. Every page uses this one; ids are unique per page build. */
export function LeadForm({ root, pagePath }: { root: string; pagePath: string }) {
  const id = `lead${++formCount}`;
  return (
    <form className="form-panel" data-pf-form="contact" data-success="Thank you. A member of our team will reply soon." noValidate>
      <input type="hidden" name="form_name" value="Website contact" />
      <input type="hidden" name="page_path" value={pagePath} />
      <h3>Send us a message</h3><p>Questions about coaching, the course or workshops? We’ll reply by email.</p>
      <div className="form-grid">
        <Field id={id} name="full_name" label="Full name" required full auto="name" />
        <Field id={id} name="email" label="Email" type="email" required auto="email" />
        <Field id={id} name="phone" label="Phone" type="tel" required auto="tel" />
        <Field id={id} name="student_name" label="Student name" />
        <Field id={id} name="grad_year" label="Student graduation year" ph="Graduation year" options={GRAD_YEARS} />
        <Field id={id} name="message" label="How can we help?" full rows={3} ph="How can we help? Tell us about your student." />
        <div className="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {SMS.map(([name, n, text]) => (
          <div key={name} className="full consent consent-sms">
            <label><input type="checkbox" name={name} value="yes" /> <span className="consent-text" id={`${id}-${n}`}>{text}</span></label>
            <button type="button" className="read-more consent-more" aria-expanded="false" aria-controls={`${id}-${n}`}>Read more</button>
          </div>))}
        <p className="full consent" style={{ margin: 0 }}>SMS consent is optional and is not a condition of purchasing or receiving services. See our <a href={link("/privacy-policy/", root)}>Privacy Policy</a> and <a href={link("/terms-of-service/", root)}>Terms of Service</a>.</p>
        <p className="full consent" style={{ margin: 0 }} dangerouslySetInnerHTML={{ __html: C.CONSENT }} />
        <div className="full"><button className="btn btn-block" type="submit">Send message</button></div>
      </div>
      <div className="form-status" role="status" aria-live="polite"></div>
    </form>
  );
}

export const POST_BY_SLUG = new Map(POSTS.map((a) => [a.slug, a]));

/** Article card. Cards on listing pages carry data for the topic filter and search box. */
export function PostCard({ a, root, searchable = true }: { a: PostSummary; root: string; searchable?: boolean }) {
  let img = a.image, alt = a.alt;
  const photo = PHOTOS.posts[a.slug];
  if (photo) { img = `${root}assets/img/photos/${photo.name}-768x512.jpg`; alt = photo.alt; }
  img = img || C.LOGO_STACK;
  const data = searchable ? {
    "data-cats": a.topics.join("|"),
    "data-search": [a.title, a.excerpt, a.topics.join(" "), (C.ARTICLE_KEYWORDS[a.slug] || []).join(" ")].join(" ").toLowerCase(),
  } : {};
  return (
    <a className="post-card reveal" href={link(`/${a.slug}/`, root)} {...data}>
      <div className={img.includes("Pathfinders_stack_RGB") ? "thumb thumb-logo" : "thumb"}><img src={img} alt={alt} loading="lazy" width="768" height="480" /></div>
      <div className="body"><div className="post-meta"><span className="tag">{a.topics[0] || "Blog"}</span><time dateTime={a.date}>{fmtDate(a.date)}</time></div>
        <h3>{a.title}</h3><p>{a.excerpt}</p><span className="text-link">Read article</span></div>
    </a>
  );
}

export const CardGrid = ({ items, root, searchable = true }: { items: PostSummary[]; root: string; searchable?: boolean }) => (
  <div className="grid-3 cards-wrap">{items.map((a) => <PostCard key={a.slug} a={a} root={root} searchable={searchable} />)}</div>
);

/** Closing call-to-action band (the {{CTA}} token). */
export function CtaBand({ root, kind = "" }: { root: string; kind?: string }) {
  const [eyebrow, head, para] = C.CTA_COPY[kind] || C.CTA_COPY[""];
  return (
    <section className="section-tight"><div className="container"><div className="cta-band reveal"><Route />
      <div><span className="eyebrow" dangerouslySetInnerHTML={{ __html: eyebrow }} /><h2 dangerouslySetInnerHTML={{ __html: head }} /><p dangerouslySetInnerHTML={{ __html: para }} /></div>
      <div className="btn-row"><a className="btn" href={`${root}contact-us/#book`}>{C.CTA_BUTTON[kind] || "Book a free strategy call"} <Icon name="arrow" /></a></div>
    </div></div></section>
  );
}

/** Call-to-action card placed inside a blog post. */
export const PostCta = ({ root }: { root: string }) => (
  <aside className="post-cta" aria-label="Talk to an advisor"><div className="post-cta-icon" aria-hidden="true"><Icon name="arrow" /></div><div>
    <h3>Want help with this for your family?</h3><p>Talk to a Pathfinders advisor. The strategy call is free and there is no commitment.</p>
    <div className="btn-row"><a className="btn" href={`${root}contact-us/#book`}>Book a free strategy call <Icon name="arrow" /></a>
      <a className="btn btn-outline" href="#post-form">Send us a message</a></div></div></aside>
);

/** Author box under a post. Bylines that are not team members show the team instead. */
export function AuthorBox({ post, root }: { post: PostPage; root: string }) {
  const known = C.AUTHORS[post.author || ""];
  const a = known ? { ...known, name: known.name || post.author! } : C.TEAM_AUTHOR;
  return (
    <aside className="author-box" aria-label="About the author">
      <div className={known ? "author-photo" : "author-photo author-logo"}><img src={C.WP + a.img} alt={unescapeHtml(a.name)} width="120" height="120" loading="lazy" /></div>
      <div><span className="eyebrow">About the author</span><h2 dangerouslySetInnerHTML={{ __html: a.name }} /><p className="author-role" dangerouslySetInnerHTML={{ __html: a.role }} /><p dangerouslySetInnerHTML={{ __html: a.bio }} />
        <a className="text-link" href={link(a.page, root)}>{a.page !== "/about/" ? "View full profile" : "About Pathfinders"}</a></div>
    </aside>
  );
}

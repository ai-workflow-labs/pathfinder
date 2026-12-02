// Building blocks used inside pages: the contact form (client CRM embed), post cards, call-to-action bands and the author box.
// Ported from r_form(), post_card(), r_cta(), post_cta() and author_box() in build.py.
import { C, PHOTOS, POSTS, PostPage, PostSummary } from "../data.js";
import { fmtDate, link, unescapeHtml } from "../html.js";
import { Icon, Route } from "./site.js";

/** The client's contact form, built and stored in their CRM (InsiderHub, "PF Website Contact / Enquiry").
 *  It is the same form as on the old contact page, so every lead lands in the CRM with its email and
 *  SMS consents. The CRM's embed script sizes the iframe to the form's height. One form per page. */
const CRM_FORM_ID = "6sSRbOWGGlZ1oG7xRyPJ";
export function LeadForm() {
  return (
    <div className="form-panel crm-panel">
      <h3>Send us a message</h3><p>Questions about coaching, the course or workshops? We’ll reply by email.</p>
      <div className="crm-frame">
        <iframe src={`https://link.insiderhub.co/widget/form/${CRM_FORM_ID}`} id={`inline-${CRM_FORM_ID}`} title="Contact form"
          style={{ width: "100%", height: "1400px", border: "none", borderRadius: "8px" }}
          data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated"
          data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value=""
          data-form-name="PF · Website Contact / Enquiry" data-height="1280" data-layout-iframe-id={`inline-${CRM_FORM_ID}`}
          data-form-id={CRM_FORM_ID} data-cookie-consent="true" data-cookie-consent-provider="auto"></iframe>
      </div>
      <script src="https://link.insiderhub.co/js/form_embed.js" defer></script>
    </div>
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

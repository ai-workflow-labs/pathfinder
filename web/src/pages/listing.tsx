// Category, tag and full blog listing pages, ported from category_body() in build.py.
import { POST_PAGES, POSTS, Page } from "../data.js";
import { CardGrid, CtaBand } from "../components/blocks.js";
import { Route } from "../components/site.js";

type Listing = NonNullable<Page["cat"]>;

function itemsFor(c: Listing) {
  if (c.posts) {
    const want = new Set(c.posts);
    return POSTS.filter((a) => want.has(a.slug)); // tag archive
  }
  if (c.slug === "__all__") return POSTS;
  return POSTS.filter((a) => (POST_PAGES.find((y) => y.slug === a.slug)?.categories || []).some((k) => k.slug === c.slug));
}

export function ListingPageView({ c, root }: { c: Listing; root: string }) {
  const items = itemsFor(c);
  return (
    <>
      <section className="page-hero"><Route /><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href={root}>Home</a></li><li><a href={`${root}resources/`}>Knowledge Base</a></li><li aria-current="page">{c.name}</li></ol></nav>
        <span className="eyebrow">{c.kind || "Category"}</span><h1>{c.name}</h1>
        {c.description ? <p className="lead">{c.description}</p> : null}
        <p className="hero-note">{items.length} article{items.length !== 1 ? "s" : ""}</p>
      </div></section>
      <section className="section"><div className="container">
        {items.length ? <CardGrid items={items} root={root} /> : (
          <div className="grid-3 cards-wrap"><p className="muted">No articles under this topic yet. <a href={`${root}resources/`}>Browse the knowledge base</a>.</p></div>)}
      </div></section>
      <CtaBand root={root} />
    </>
  );
}

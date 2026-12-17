import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/blog";
import { pageMeta } from "@/content/meta";
import { absoluteUrl, site } from "@/content/site";

export const metadata = pageMeta(
  "Blog: Farmland, Pomegranate & Investing Guides",
  "Plain-English guides on managed farmland near Bangalore, buying agricultural land in Andhra Pradesh, agricultural income tax, pomegranate farming profit and more.",
  "/blog",
);

export default function BlogIndex() {
  const posts = getAllPosts();
  const [first, ...rest] = posts;
  const categories = Array.from(new Set(posts.map((p) => p.category)));

  return (
    <>
      <PageHero
        eyebrow="The orchard journal"
        title={<>Straight answers on <em>farmland and fruit</em></>}
        lead="Guides on buying agricultural land, tax, pomegranate economics and how to judge a managed-farmland offer, written without the hype."
        crumbs={[{ name: "Blog", href: "/blog" }]}
        image="/images/pom/arils-dark.jpg"
      />
      <section className="section">
        <div className="container">
          <nav className="faq-nav" aria-label="Topics">
            {categories.map((c) => (
              <a key={c} href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="chip">{c}</a>
            ))}
          </nav>
          {first ? <PostCard post={first} featured /> : <p>Articles are on their way.</p>}

          {categories.map((c) => {
            const list = rest.filter((p) => p.category === c);
            if (!list.length) return null;
            return (
              <section key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} className="mt-3" aria-labelledby={`cat-${c}`}>
                <h2 id={`cat-${c}`} className="blog-cat">{c}</h2>
                <div className="grid post-grid m-carousel">
                  {list.map((p) => (<PostCard key={p.slug} post={p} />))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} journal`,
          url: absoluteUrl("/blog"),
          publisher: { "@id": `${site.url}/#organization` },
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}`), datePublished: p.date })),
        }}
      />
    </>
  );
}

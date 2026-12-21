import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { PostCard } from "@/components/PostCard";
import { formatDate, getAllPosts, getPost, relatedPosts } from "@/lib/blog";
import { absoluteUrl, site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const seoTitle = post.seoTitle ?? post.title;
  return {
    // Absolute: blog titles are long enough without the "| Exora Orchards" suffix.
    title: { absolute: seoTitle },
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: seoTitle,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      section: post.category,
      tags: post.keywords,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
    twitter: { card: "summary_large_image", title: seoTitle, description: post.description, images: [post.cover] },
  };
}

export default async function BlogPost({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = relatedPosts(post);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        lead={post.description}
        crumbs={[{ name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]}
        image={post.cover}
        imagePos={post.coverPos}
      >
        <p className="post-meta">
          By the {site.name} team · {formatDate(post.date)} · {post.readingMinutes} min read
        </p>
      </PageHero>

      <section className="section">
        <div className="container post-layout">
          <aside className="post-aside">
            {post.toc.length > 2 ? (
              <details className="toc" open>
                <summary>On this page</summary>
                <ol>
                  {post.toc.map((t) => (<li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>))}
                </ol>
              </details>
            ) : null}
            <div className="form-card post-form">
              <LeadForm source={`blog-${post.slug}`} compact title="Talk to our team" cta="Get a call back" />
            </div>
          </aside>

          <article className="prose-article">
            <div dangerouslySetInnerHTML={{ __html: post.html }} />

            {post.faqs.length ? (
              <section className="post-faqs" aria-labelledby="post-faqs">
                <h2 id="post-faqs">Frequently asked questions</h2>
                <FaqList items={post.faqs} />
              </section>
            ) : null}

            <div className="post-disclaimer">
              General information, not legal, tax or investment advice. Farm income figures are projections, not assured returns. Confirm your own position with a lawyer or chartered accountant.
            </div>

            <div className="post-nav">
              <Link href="/blog" className="text-link">← All articles</Link>
              <Link href="/contact" className="text-link">Book a site visit →</Link>
            </div>
          </article>
        </div>
      </section>

      {related.length ? (
        <section className="section section--cream" aria-labelledby="related-title">
          <div className="container">
            <h2 id="related-title" className="blog-cat">Keep reading</h2>
            <div className="grid post-grid m-carousel">
              {related.map((p) => (<PostCard key={p.slug} post={p} />))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: [absoluteUrl(post.cover)],
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          keywords: post.keywords.join(", "),
          articleSection: post.category,
          wordCount: post.readingMinutes * 220,
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          author: { "@type": "Organization", name: `${site.name} team`, url: site.url },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      {post.faqs.length ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      ) : null}
    </>
  );
}

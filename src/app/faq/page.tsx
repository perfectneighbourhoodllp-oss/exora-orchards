import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { allFaqs, faqGroups } from "@/content/faqs";
import { pageMeta } from "@/content/meta";

export const metadata = pageMeta(
  "FAQs: Managed Pomegranate Farmland",
  "Straight answers on land title, the 70:30 share, projected income, tax, water, blight, lock-in and exit at Exora Orchards, Penukonda.",
  "/faq",
);

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title={<>Straight answers, <em>plainly written</em></>}
        lead={`${allFaqs.length} questions on the crop, the land, the money, the water and the risks.`}
        crumbs={[{ name: "FAQs", href: "/faq" }]}
        image="/images/pom/arils-dark.jpg"
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <nav className="faq-nav" aria-label="FAQ topics">
            {faqGroups.map((g) => (<a key={g.id} href={`#${g.id}`} className="chip">{g.title}</a>))}
          </nav>
          {faqGroups.map((g) => (
            <section className="faq-group" id={g.id} key={g.id} aria-labelledby={`${g.id}-h`}>
              <h2 id={`${g.id}-h`}>{g.title}</h2>
              <FaqList items={g.items} />
            </section>
          ))}
        </div>
      </section>
      <CtaBand title={<>Still have a question? <em>Ask us directly.</em></>} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </>
  );
}

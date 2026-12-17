import type { Faq } from "@/content/faqs";
import { JsonLd } from "./JsonLd";

export function FaqList({ items, schema = false }: { items: Faq[]; schema?: boolean }) {
  return (
    <div>
      {items.map((f) => (
        <details className="faq" key={f.q}>
          <summary>{f.q}</summary>
          <div className="faq__body">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
      {schema ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      ) : null}
    </div>
  );
}

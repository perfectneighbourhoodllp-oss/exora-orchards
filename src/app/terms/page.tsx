import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta(
  "Terms of Use",
  "The terms that apply when you use the Exora Orchards website, including projections, contact consent, content ownership and governing law.",
  "/terms",
);

export default function Terms() {
  const a = site.contact.address;
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" crumbs={[{ name: "Terms of Use", href: "/terms" }]} />
      <section className="section">
        <div className="container prose">
          <p>
            This website is operated by {site.company} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), {a.street}, {a.city}, {a.region} {a.postalCode}. By using
            this website you agree to these terms. If you do not agree, please do not use the website.
          </p>

          <h2>1. Information only, not an offer</h2>
          <p>
            The content on this website is general information about Exora Orchards. It is not an offer, invitation or solicitation to buy land or
            any other product, and it is not investment, legal or tax advice. A purchase is governed only by the registered sale deed and the farm
            management agreement you sign. If anything on this website differs from those documents, the signed documents prevail.
          </p>

          <h2>2. Projections and risks</h2>
          <p>
            Yields, prices, incomes and percentages shown on this website are planning projections. They are not assured, guaranteed or minimum
            returns, and actual results may be lower, including no payout in a severe year. Please read our <Link href="/disclaimer">disclaimer</Link>{" "}
            for the risks involved.
          </p>

          <h2>3. Eligibility</h2>
          <p>
            Under FEMA, NRIs, OCIs and foreign nationals cannot buy agricultural land in India. The offering is open to resident Indians only.
          </p>

          <h2>4. Your enquiries and contact consent</h2>
          <p>
            When you submit a form, you confirm that the details are yours and accurate, and you agree that our team may contact you about Exora
            Orchards by call, SMS, WhatsApp or email, even if your number is registered on the DND list. You can ask us to stop at any time by
            replying &ldquo;STOP&rdquo; on WhatsApp or writing to {site.contact.email}. How we handle your data is explained in our{" "}
            <Link href="/privacy">privacy policy</Link>.
          </p>

          <h2>5. Content and trademarks</h2>
          <p>
            The text, photographs, videos, master plans, brochures, logos and design of this website belong to {site.company} or are used with
            permission. You may view and share pages for personal use, but you may not copy, reproduce or use them commercially without our written
            consent. Third-party names and logos, such as those of sales channels, belong to their respective owners.
          </p>

          <h2>6. Images and accuracy</h2>
          <p>
            Some images and footage are representative or illustrative. Distances, timelines and nearby developments are indicative and based on
            public sources at the time of writing. We try to keep the website accurate and current, but we do not warrant that it is complete or
            error-free.
          </p>

          <h2>7. Links to other websites</h2>
          <p>
            This website links to services we do not control, such as Google Maps and WhatsApp. We are not responsible for their content or
            practices.
          </p>

          <h2>8. Acceptable use</h2>
          <p>
            Do not misuse the website, including by submitting false enquiries, attempting to disrupt or gain unauthorised access to it, or scraping
            its content.
          </p>

          <h2>9. Limitation of liability</h2>
          <p>
            To the extent permitted by law, we are not liable for any loss arising from your use of, or reliance on, this website. This does not
            affect any rights you have under the sale deed or farm management agreement.
          </p>

          <h2>10. Changes to these terms</h2>
          <p>We may update these terms from time to time. The version on this page applies from the date it is published.</p>

          <h2>11. Governing law</h2>
          <p>These terms are governed by the laws of India, and the courts at Bengaluru have jurisdiction over any dispute arising from them.</p>

          <h2>12. Contact</h2>
          <p>
            Questions about these terms? Write to {site.contact.email} or call {site.contact.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}

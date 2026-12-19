import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta("Disclaimer", "Important information about projections, risks and the legal structure of Exora Orchards.", "/disclaimer");

export default function Disclaimer() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Disclaimer" crumbs={[{ name: "Disclaimer", href: "/disclaimer" }]} />
      <section className="section">
        <div className="container prose">
          <h2>Projections, not guarantees</h2>
          <p>All yields, prices, incomes and percentages on this website are planning projections based on published Indian orchard data and our own cost estimates. They are not assured, guaranteed or minimum returns. Actual farm income depends on weather, pests, disease, water availability, market prices and farm management, and in some years there may be no payout.</p>
          <h2>Nature of the arrangement</h2>
          <p>Buyers purchase identified agricultural land directly from the landowning farmer under a registered sale deed, and separately engage {site.company} under a farm management agreement to cultivate it. Exora Orchards is not a collective investment scheme, deposit, chit fund or mutual fund, and is not registered with or backed by SEBI or any government body.</p>
          <h2>Eligibility</h2>
          <p>Under FEMA, NRIs, OCIs and foreign nationals cannot purchase agricultural land in India. The offering is open to resident Indians only.</p>
          <h2>Tax</h2>
          <p>Statements about tax are general information only. Agricultural income is exempt under Section 10(1) of the Income-tax Act but may be aggregated for rate purposes. Consult a qualified tax adviser.</p>
          <h2>Images and content</h2>
          <p>Aerial footage and images may be representative. Distances are indicative road distances from Penukonda town. Site-specific details are shared with the survey map and legal documents.</p>
          <h2>Take independent advice</h2>
          <p>Please read the sale deed and farm management agreement carefully and take independent legal, tax and financial advice before purchasing.</p>
        </div>
      </section>
    </>
  );
}

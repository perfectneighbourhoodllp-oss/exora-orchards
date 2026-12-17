import { CtaBand } from "@/components/CtaBand";
import { IconDeed } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Process, Timeline } from "@/components/Sections";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta(
  "How It Works",
  "Buy agricultural land directly from the farmer in your name, sign a farm management agreement, and receive 70% of pooled farm profit from Year 2. Payments, documents, lock-in and exit explained.",
  "/how-it-works",
);

const steps = [
  { t: "Visit & choose", b: "Walk the land, review the survey, soil and water reports, and pick your plot." },
  { t: "Book", b: "Pay a booking amount and sign the agreement to sell together with the farm management agreement." },
  { t: "Register", b: "The sale deed is registered farmer-to-you. You pay the land price, stamp duty and registration." },
  { t: "Develop", b: "You pay the orchard development and two-year care fee. We fence, dig ponds, lay drip and plant." },
  { t: "Earn", b: "From Year 2, pooled net profit is shared 70:30 by acreage, with an audited statement every year." },
];

const docs = [
  "Registered sale deed in your name",
  "Encumbrance certificate",
  "Pattadar passbook & title deed (or AP equivalents)",
  "Mutation entries in revenue records",
  "Land tax receipts",
  "Survey sketch of your plot",
  "Signed farm management agreement",
];

export default function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title={<>Your investment, <em>in plain terms</em></>}
        lead="Two payments, one registered title, one agreement. Here is exactly what happens, from first visit to first harvest."
        crumbs={[{ name: "How it works", href: "/how-it-works" }]}
        image="/images/aerial-3.jpg"
      />

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Five steps</span>
            <h2 id="steps-title">From site visit to harvest share</h2>
          </Reveal>
          <div className="steps m-list">
            {steps.map((s, i) => (
              <Reveal className="step" key={s.t} delay={i * 80}>
                <span className="step__num">0{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="terms-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">The terms</span>
            <h2 id="terms-title">Three numbers to understand</h2>
          </Reveal>
          <div className="grid grid-3 m-list">
            <Reveal className="card">
              <div className="usp__value">70 : 30</div>
              <h3>Profit share</h3>
              <p>70% to landowners, 30% to the operator. Net profit is pooled across the project and shared by acreage, so no one is hurt by a weak patch.</p>
            </Reveal>
            <Reveal className="card" delay={80}>
              <div className="usp__value">2</div>
              <h3>Payments, then none</h3>
              <p>Land to the farmer; development and the first two years of care to us. From Year 3, farm costs come out of harvest proceeds, not your pocket.</p>
            </Reveal>
            <Reveal className="card" delay={160}>
              <div className="usp__value">{site.farm.lockInYears} yrs</div>
              <h3>Lock-in &amp; exit</h3>
              <p>After five years: continue at 70:30, resell to a third party with our help, or use the buy-back option on the terms in your agreement.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="profit-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Definition of profit</span>
            <h2 id="profit-title">Exactly how your share is calculated</h2>
            <p className="lead">No hidden head-office charges. Marketing, sales and overheads are borne by the operator, never the farm.</p>
          </Reveal>
          <Reveal className="card">
            <dl className="calc__rows" style={{ margin: 0 }}>
              {[
                ["Pooled sales proceeds", "All fruit, all grades"],
                ["less direct farm costs", "Inputs, labour, power, harvest, grading, packing, freight, supervision, insurance"],
                ["less crop reserve", "5% of sales, capped at one year's fixed cost"],
                ["= distributable profit", "70% to landowners by acreage · 30% to operator"],
              ].map(([a, b]) => (
                <div key={a} style={{ borderColor: "var(--cream-200)", flexDirection: "column", gap: 4 }}>
                  <dt style={{ color: "var(--wine-800)", fontWeight: 800 }}>{a}</dt>
                  <dd style={{ color: "var(--ink-700)", fontWeight: 500 }}>{b}</dd>
                </div>
              ))}
            </dl>
            <p className="footnote">Any year's deficit is met from the reserve and carried forward, never billed to owners. Accounts are audited annually and shared.</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="ops-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Operations</span>
            <h2 id="ops-title">What we do on your land</h2>
          </Reveal>
          <Process />
          <div className="mt-3">
            <Timeline />
          </div>
        </div>
      </section>

      <section className="section" id="documents" aria-labelledby="docs-title">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Documents</span>
            <h2 id="docs-title">Everything you receive, in your name</h2>
            <p className="lead">Perfect Neighbourhood LLP completes a 30-year title search, survey and boundary fixing before any plot is offered.</p>
          </Reveal>
          <Reveal className="grid" style={{ gap: ".75rem" }}>
            {docs.map((d) => (
              <div key={d} className="card" style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.25rem" }}>
                <span className="icon-badge" style={{ margin: 0, width: 40, height: 40 }}><IconDeed width={20} height={20} /></span>
                <strong style={{ color: "var(--wine-800)" }}>{d}</strong>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={<>Read the documents <em>before you commit</em></>} text="Ask for the draft sale deed and farm management agreement. We'll walk you through every clause on your site visit." />
    </>
  );
}

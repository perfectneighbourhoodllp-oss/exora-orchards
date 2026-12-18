import type { CSSProperties, ReactNode } from "react";
import { IconLeaf } from "./Icons";
import { Reveal } from "./Reveal";
import { site } from "@/content/site";

const ico = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>
);

type Metric = { label: string; pct: number | null };
type Asset = { key: string; name: string; sub: string; icon: ReactNode; growth: Metric; income: Metric; tax: string; featured?: boolean };

/** Bar widths scale to 14% a year. */
const SCALE = 14;
const assets: Asset[] = [
  {
    key: "property", name: "Real estate", sub: "Flat or plot",
    icon: ico(<><path d="M4 21V9l8-5 8 5v12" /><path d="M9 21v-6h6v6" /></>),
    growth: { label: "5–7%", pct: 6 }, income: { label: "2–3%", pct: 2.5 }, tax: "Rent is taxable",
  },
  {
    key: "exora", name: "Managed farmland", sub: "Exora Orchards", icon: <IconLeaf />, featured: true,
    growth: { label: "6–10%", pct: 8 }, income: { label: site.claims.incomeRange, pct: 12.5 }, tax: "Tax-efficient farm income",
  },
  {
    key: "funds", name: "Mutual funds", sub: "Equity funds",
    icon: ico(<><path d="M21 12a9 9 0 1 1-9-9v9z" /><path d="M14 3.2A9 9 0 0 1 20.8 10H14z" /></>),
    growth: { label: "10–12%", pct: 11 }, income: { label: "~1%", pct: 1 }, tax: "Gains are taxable",
  },
  {
    key: "gold", name: "Gold", sub: "Physical or digital",
    icon: ico(<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />),
    growth: { label: "8–10%", pct: 9 }, income: { label: "0%", pct: 0 }, tax: "Gains are taxable",
  },
];

function Bar({ title, m }: { title: string; m: Metric }) {
  return (
    <div className="asset__metric">
      <div className="asset__metric-row">
        <span>{title}</span>
        <strong>{m.label}</strong>
      </div>
      <span className={`asset__bar${m.pct === null ? " asset__bar--open" : ""}`}>
        {m.pct ? <i style={{ "--w": `${Math.min(100, (m.pct / SCALE) * 100)}%` } as CSSProperties} /> : null}
      </span>
    </div>
  );
}

/** Homepage: where managed farmland sits next to the ways most Indians already invest. */
export function AssetClasses() {
  return (
    <section className="section" id="asset-classes" aria-labelledby="assets-title">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">How it compares</span>
          <h2 id="assets-title">Investment <em className="accent">asset classes</em></h2>
          <p>How Indians usually invest, and where income-earning farmland in your own name fits in.</p>
        </Reveal>

        <div className="assets">
          {assets.map((a, i) => (
            <Reveal key={a.key} className={`asset${a.featured ? " asset--featured" : ""}`} delay={i * 80}>
              {a.featured ? <span className="asset__ribbon">Tax-efficient<span className="m-hide"> income</span></span> : null}
              <div className="asset__head">
                <span className="asset__icon">{a.icon}</span>
                <div>
                  <h3>{a.name}</h3>
                  <span className="asset__sub">{a.sub}</span>
                </div>
              </div>
              <Bar title="Yearly income" m={a.income} />
              <Bar title="Value growth" m={a.growth} />
              <p className="asset__tax">{a.tax}</p>
              {a.featured ? <span className="asset__pill">Farm Income + Land Appreciation</span> : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

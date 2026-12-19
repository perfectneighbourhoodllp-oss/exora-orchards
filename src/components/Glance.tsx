import { IconArrow, IconCheck, IconLeaf, IconPin, IconShield } from "./Icons";
import { Reveal } from "./Reveal";
import { site } from "@/content/site";

const plotSizes = ["1 acre", "2 acres", "5 acres"];
const orchard = [
  { k: "Location", v: "Penukonda, NH-44" },
  { k: "Bengaluru Airport", v: "120 km" },
  { k: "Crop", v: "Bhagwa pomegranate" },
  { k: "Harvest seasons", v: "Three a year" },
  { k: "Trees", v: "~300 an acre" },
  { k: "First harvest", v: `Year ${site.farm.firstHarvestYear}` },
  { k: "Land development", v: "Thaliance Farms" },
];
const support = [
  "Land development and farm infrastructure",
  "Planting, crop care and harvest",
  "Packing and selling through quick commerce, vendors and export",
  "Access to the eco-village stay",
];

/** Homepage summary: ownership, the orchard and what we handle, in three cards. */
export function Glance() {
  return (
    <section className="section section--cream" id="at-a-glance" aria-labelledby="glance-title">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">At a glance</span>
          <h2 id="glance-title">Your orchard <em className="accent">at a glance</em></h2>
          <p>Registered land in your name, farmed and sold for you by one team.</p>
        </Reveal>

        <div className="glance">
          <Reveal className="glance__card">
            <div className="glance__head">
              <span className="glance__icon"><IconPin /></span>
              <h3>Land ownership</h3>
            </div>
            <p className="glance__lead">Sale deed, passbook &amp; khata in your name.</p>
            <ul className="glance__rows">
              {plotSizes.map((s) => (
                <li key={s}>
                  <span>{s}</span>
                  <span className="glance__muted">Price on request</span>
                </li>
              ))}
            </ul>
            <a href="#hero-form" className="btn glance__cta">Get the price sheet <IconArrow /></a>
          </Reveal>

          <Reveal className="glance__card" delay={80}>
            <div className="glance__head">
              <span className="glance__icon"><IconLeaf /></span>
              <h3>The orchard</h3>
            </div>
            <p className="glance__lead">Operated by Perfect Neighbourhood LLP.</p>
            <dl className="glance__rows">
              {orchard.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="glance__card" delay={160}>
            <div className="glance__head">
              <span className="glance__icon"><IconShield /></span>
              <h3>What we handle</h3>
            </div>
            <p className="glance__lead"><strong>Model:</strong> Orchard as a Service</p>
            <ul className="glance__rows glance__rows--check">
              {support.map((s) => (<li key={s}><IconCheck /> {s}</li>))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { IconLeaf, IconShield, IconSun } from "./Icons";
import { Reveal } from "./Reveal";

const ico = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{d}</svg>
);

/** Raw pomegranate arils, per 100 g: USDA FoodData Central (FDC 169134). %DV uses US FDA reference values. */
const facts: { k: string; v: string; dv?: string; sub?: boolean }[] = [
  { k: "Energy", v: "83 kcal" },
  { k: "Carbohydrates", v: "18.7 g" },
  { k: "of which sugars", v: "13.7 g", sub: true },
  { k: "Dietary fibre", v: "4.0 g", dv: "14%" },
  { k: "Protein", v: "1.7 g" },
  { k: "Fat", v: "1.2 g" },
  { k: "Vitamin C", v: "10.2 mg", dv: "11%" },
  { k: "Vitamin K", v: "16.4 µg", dv: "14%" },
  { k: "Folate", v: "38 µg", dv: "10%" },
  { k: "Potassium", v: "236 mg", dv: "5%" },
];

const benefits = [
  {
    icon: <IconShield />,
    title: "Rich in antioxidants",
    body: "Polyphenols such as punicalagins and anthocyanins give the arils their deep red colour. Antioxidants help protect the body's cells from damage.",
  },
  {
    icon: <IconLeaf />,
    title: "A good source of fibre",
    body: "About 4 g in every 100 g of arils, which supports digestion and helps you feel full for longer.",
  },
  {
    icon: <IconSun />,
    title: "Vitamins C and K, and folate",
    body: "Vitamin C supports immunity, vitamin K plays a part in blood clotting and bone health, and folate is needed for healthy cell growth.",
  },
  {
    icon: ico(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />),
    title: "Potassium for the heart",
    body: "Potassium helps keep blood pressure in a healthy range. Research on pomegranate and heart health is promising, though still limited.",
  },
  {
    icon: ico(<><circle cx="12" cy="13" r="7" /><path d="M12 6V3M10 3h4" /></>),
    title: "Naturally sweet, low in fat",
    body: "Around 83 kcal and just over 1 g of fat per 100 g: a fruit snack that satisfies a sweet tooth.",
  },
  {
    icon: ico(<><path d="M4 11h16a8 8 0 0 1-16 0z" /><path d="M9 7c0-1.5 1-2.5 2-3M14 7c0-1.5 1-2.5 2-3" /></>),
    title: "At home in Indian kitchens",
    body: "Eaten fresh, juiced, or stirred into raita, salads and chaat, while dried anardana is a staple souring spice.",
  },
];

/** /pomegranate: what the fruit offers the people who eat it, and why demand keeps growing. */
export function Nutrition() {
  return (
    <section className="section section--cream" id="nutrition" aria-labelledby="nutrition-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Health &amp; nutrition</span>
          <h2 id="nutrition-title">Small arils, <em className="accent">a lot of goodness</em></h2>
          <p>Pomegranate is low in fat and rich in fibre, vitamins and natural plant compounds. It is one reason more households, juice makers and exporters want the fruit every year.</p>
        </Reveal>

        <div className="nutri">
          <Reveal className="nutri__panel">
            <div className="nutri__panel-head">
              <h3>Nutrition facts</h3>
              <span>Per 100 g of fresh arils</span>
            </div>
            <dl className="nutri__rows">
              {facts.map((f) => (
                <div key={f.k} className={f.sub ? "is-sub" : undefined}>
                  <dt>{f.k}</dt>
                  <dd>
                    {f.v}
                    {f.dv ? <small>{f.dv} DV</small> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <ul className="nutri__benefits m-list">
            {benefits.map((b, i) => (
              <Reveal as="li" className="nutri__benefit" key={b.title} delay={(i % 2) * 80}>
                <span className="icon-badge">{b.icon}</span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <p className="footnote">
          Values for raw pomegranate arils from{" "}
          <a href="https://fdc.nal.usda.gov/food-details/169134/nutrients" target="_blank" rel="noopener noreferrer" className="text-link" style={{ borderBottomWidth: 1 }}>USDA FoodData Central</a>
          ; DV is the share of the daily value for an adult. General information, not medical advice.
        </p>
      </div>
    </section>
  );
}

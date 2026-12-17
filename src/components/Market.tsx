import Image from "next/image";
import Link from "next/link";
import { exportDestinations, exportGrowth, exportMilestones, marketSources, marketStats, pomegranateReasons, priceLadder } from "@/content/data";
import { IconArrow, IconChart, IconDrop, IconLeaf, IconPin, IconSun, IconTruck } from "./Icons";
import { Reveal } from "./Reveal";

const reasonIcons = [<IconLeaf key="a" />, <IconDrop key="b" />, <IconChart key="c" />, <IconTruck key="d" />, <IconPin key="e" />, <IconSun key="f" />];

export function MarketStats() {
  return (
    <div className="stats">
      {marketStats.map((s, i) => (
        <Reveal className="stat" key={s.value} delay={i * 70}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </div>
  );
}

/** Homepage section: why this crop, with the headline market numbers. */
export function WhyPomegranate({ tone = "" }: { tone?: "" | "cream" }) {
  return (
    <section className={`section${tone ? ` section--${tone}` : ""}`} id="why-pomegranate" aria-labelledby="whypom-title">
      <div className="container">
        <div className="split whypom-head">
          <Reveal>
            <span className="eyebrow">Why pomegranate</span>
            <h2 id="whypom-title">
              A fruit the world is <em className="accent">buying more of</em>, from a country that grows the most
            </h2>
            <p className="lead">India grows more pomegranates than any other country but exports less than 3% of them. Export-grade fruit is scarce, and that gap is where a professionally run orchard earns its premium.</p>
          </Reveal>
          <Reveal className="fruit-collage">
            <div className="fruit-collage__main">
              <Image src="/images/pom/cut-dark.jpg" alt="Ripe pomegranate split open to show deep red arils" fill sizes="(max-width: 960px) 100vw, 520px" />
            </div>
            <div className="fruit-collage__small">
              <Image src="/images/orchard/orchard-1.jpg" alt="Ripe Bhagwa pomegranates hanging from a branch" fill sizes="240px" />
            </div>
            <span className="fruit-collage__tag">Bhagwa: saffron skin, ruby arils</span>
          </Reveal>
        </div>
        <div className="mt-3"><MarketStats /></div>
        <div className="grid grid-3 mt-3 m-list">
          {pomegranateReasons.map((r, i) => (
            <Reveal className="card" key={r.title} delay={(i % 3) * 80}>
              <div className="icon-badge">{reasonIcons[i]}</div>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="btn-row mt-2">
          <Link href="/pomegranate" className="btn btn--ghost">See the crop story <IconArrow /></Link>
        </div>
        <p className="footnote">Sources: APEDA, PIB, ICAR-NRCP. Full references on the <Link href="/pomegranate#sources" className="text-link" style={{ borderBottomWidth: 1 }}>crop page</Link>.</p>
      </div>
    </section>
  );
}

/** Export section, currently not shown on /pomegranate. */
export function ExportStory() {
  const max = Math.max(...exportGrowth.map((e) => e.usd));
  return (
    <>
      <section className="section section--wine" id="export" aria-labelledby="export-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">The export angle</span>
            <h2 id="export-title">India's pomegranate exports are growing, and new doors just opened</h2>
            <p>Exports grew by double digits two years running, and both the US and Australia now take Indian pomegranates by sea.</p>
          </Reveal>

          <div className="split" style={{ alignItems: "start" }}>
            <Reveal className="chart-card">
              <h3>Export value, USD million</h3>
              <ul className="bars" aria-label="India pomegranate export value by year">
                {exportGrowth.map((e) => (
                  <li key={e.year}>
                    <span className="bars__label">{e.year}</span>
                    <span className="bars__track">
                      <span className={`bars__fill${e.projected ? " bars__fill--proj" : ""}`} style={{ width: `${(e.usd / max) * 100}%` }} />
                    </span>
                    <span className="bars__value">
                      {e.projected ? "70+" : e.usd.toFixed(2)}
                      <small>{e.tonnes}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="footnote">* FY 2024–25 is a trade projection; April–January alone reached USD 59.76 M, up 21% year on year.</p>
            </Reveal>

            <Reveal className="chart-card">
              <h3>What a kilo earns, by grade (₹/kg)</h3>
              <ul className="ladder" aria-label="Price realised per kilo by grade">
                {priceLadder.map((p) => (
                  <li key={p.label}>
                    <span className="ladder__label">{p.label}</span>
                    <span className="ladder__track">
                      <span className="ladder__fill" style={{ width: `${(p.low / 250) * 100}%` }} />
                      {p.high > p.low ? <span className="ladder__range" style={{ left: `${(p.low / 250) * 100}%`, width: `${((p.high - p.low) / 250) * 100}%` }} /> : null}
                    </span>
                    <span className="ladder__value">₹{p.low}{p.high > p.low ? `–${p.high}` : ""}</span>
                  </li>
                ))}
              </ul>
              <p className="footnote">Export-grade Bhagwa can fetch 2–3× the blended price. Our projections assume a conservative blended ₹70/kg and no export premium.</p>
            </Reveal>
          </div>

          <div className="mt-3">
            <Reveal><h3>Market access milestones</h3></Reveal>
            <div className="steps mt-2 m-list" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))" }}>
              {exportMilestones.map((m, i) => (
                <Reveal className="step step--dark" key={m.title} delay={i * 80}>
                  <span className="step__num" style={{ fontSize: "1.6rem" }}>{m.when}</span>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-3">
            <h3>Where Indian pomegranates go</h3>
            <ul className="chips">
              {exportDestinations.map((d) => (<li key={d}>{d}</li>))}
            </ul>
          </Reveal>
        </div>
      </section>

      <MarketSources />
    </>
  );
}

/** Sources for the market figures on /pomegranate. */
export function MarketSources() {
  return (
    <section className="section section--tight" id="sources" aria-labelledby="sources-title">
      <div className="container">
        <h2 id="sources-title" style={{ fontSize: "var(--fs-xl)" }}>Sources</h2>
        <ul className="sources">
          {marketSources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-link" style={{ borderBottomWidth: 1, fontWeight: 600 }}>{s.label}</a></li>
          ))}
        </ul>
        <p className="footnote">Market data are third-party estimates current to 2025 and are shown for context only. They are not projections of Exora Orchards' income.</p>
      </div>
    </section>
  );
}

export function BaharSystem() {
  return (
        <Reveal className="mt-3">
          <h3>Three harvest seasons</h3>
          <p>Bahar is the planned flowering cycle used to time a pomegranate crop. The orchard is planned across all three Bahars, so fruit reaches the market in three seasons of the year, with each crop timed for market demand, water availability and orchard health.</p>
          <div className="grid grid-3">
            {[
              { name: "Ambe Bahar", months: "Jun–Aug" },
              { name: "Mrig Bahar", months: "Nov–Jan" },
              { name: "Hasta Bahar", months: "Feb–Apr" },
            ].map((season) => (
              <article className="card" key={season.name}>
                <h4>{season.name}</h4>
                <p>Harvest: {season.months}</p>
              </article>
            ))}
          </div>
          <p className="footnote">Indicative harvest windows; timing varies with local conditions. <a href="https://epubs.icar.org.in/index.php/IndHort/article/download/156072/59782/460094" target="_blank" rel="noopener noreferrer" className="text-link">Source: ICAR</a>.</p>
        </Reveal>
  );
}

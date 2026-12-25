import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Team } from "@/components/Sections";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta(
  "About Us",
  "Aurchards is the second managed-farmland project from Perfect Neighbourhood LLP, after Exora Farms, which we delivered and executed, 100% sold out. Meet our leadership and microbiologist.",
  "/about",
);

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>A team that has <em>done this before</em></>}
        lead={`Aurchards is the second managed-farmland project from ${site.company}. We have delivered and executed ${site.sisterProject.name} before, and it is 100% sold out.`}
        crumbs={[{ name: "About", href: "/about" }]}
        image="/images/pom/harvest-table.jpg"
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 id="story-title">Farmland people can trust again</h2>
          </Reveal>
          <Reveal>
            <p className="lead">
              Managed farmland in India has a mixed history: schemes that sold units instead of land, promised returns the crop could never pay, and disappeared before the first harvest.
            </p>
            <p>
              We delivered and executed {site.sisterProject.name}, a date-palm farm at Palasamudram, Andhra Pradesh, now 100% sold out, to prove there was a better way: land registered in the buyer's name, one professionally run farm, and income that comes from what the orchard actually grows.
            </p>
            <p>
              Aurchards takes that model to pomegranate, a higher-value, faster-bearing crop that suits the dry Deccan belt. We lead with ownership, harvests across three seasons and honesty about risk, because in a category full of 18% promises, transparency is the premium.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="name-title">
        <div className="container split" style={{ alignItems: "center" }}>
          <Reveal className="name-tile-wrap">
            <div className="name-tile" aria-hidden="true">
              <span className="name-tile__num">79</span>
              <span className="name-tile__sym">Au</span>
              <span className="name-tile__label">Gold</span>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">The name</span>
            <h2 id="name-title">Aura + Orchards = <em className="accent">Aurchards</em></h2>
            <p className="lead">
              <strong>Au</strong> is the chemical symbol for gold. Land has always been the gold Indian families hold on to: something real,
              in your own name, to pass on.
            </p>
            <p>
              <strong>Aura</strong> is the feeling of the place: rows of pomegranate trees, quiet weekends in the eco-village, and the calm of
              knowing your acre is being looked after. Put together, that is Aurchards.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Leadership</span>
            <h2 id="team-title">The people behind the orchard</h2>
          </Reveal>
          <Team />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="values-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">What we stand for</span>
            <h2 id="values-title">Three promises we can keep</h2>
          </Reveal>
          <div className="grid grid-3 m-list">
            <Reveal className="card"><h3>Your title, always</h3><p>We never own your land. If we could not continue, owners could appoint another operator or farm the land themselves.</p></Reveal>
            <Reveal className="card" delay={80}><h3>Open books</h3><p>Quarterly reports, monthly updates in season and an audited farm account every year, with harvest weights from our own weighbridge.</p></Reveal>
            <Reveal className="card" delay={160}><h3>Plain language</h3><p>Honest projections. We show the conservative and severe years alongside the good ones.</p></Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

import Image from "next/image";
import { Amenities } from "@/components/Amenities";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RiskList, UspBand } from "@/components/Sections";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta(
  "Why Exora Orchards",
  "100% registered land ownership, projected 10–15% farm income from Year 3, IIM Mumbai alumnus leadership and 15+ years of pomegranate expertise. See why Exora Orchards is built differently, and the risks we manage.",
  "/why-exora",
);

export default function WhyExora() {
  return (
    <>
      <PageHero
        eyebrow="Why Exora"
        title={<>Premium farmland, <em>honestly managed</em></>}
        lead="Four things set Exora Orchards apart. Each one exists to protect the person who owns the land."
        crumbs={[{ name: "Why Exora", href: "/why-exora" }]}
        image="/images/aerial-1.jpg"
      />
      <div style={{ height: "clamp(2rem, 1.5rem + 3vw, 4rem)" }} />
      <UspBand />

      <section className="section" aria-labelledby="diff-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Not a 1990s plantation scheme</span>
            <h2 id="diff-title">What you get here that older schemes never gave</h2>
            <p>Teak and plantation schemes sold units, promised fixed returns and waited decades for one harvest. We built Exora Orchards to be the opposite.</p>
          </Reveal>
          <Reveal className="compare">
            <div className="compare__col compare__col--them">
              <h3>Typical plantation schemes</h3>
              <ul>
                <li>Units or certificates, often with no identified land</li>
                <li>Fixed &ldquo;assured&rdquo; returns the crop could never fund</li>
                <li>One harvest, decades away</li>
                <li>Annual maintenance bills chased from investors</li>
                <li>No accounts, no visits, no control</li>
              </ul>
            </div>
            <div className="compare__col compare__col--us">
              <h3>Exora Orchards</h3>
              <ul>
                <li>A specific, surveyed plot registered in your name</li>
                <li>Income is a 70% share of what the orchard actually earns</li>
                <li>A harvest every year from Year {site.farm.firstHarvestYear}</li>
                <li>Farm costs recovered from harvest proceeds, never billed</li>
                <li>Quarterly reports, audited accounts and open site visits</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="premium-title">
        <div className="container split">
          <Reveal>
            <div className="media-frame">
              <Image src="/images/aerial-4.jpg" alt="Orchard rows and internal roads at Exora Orchards" fill sizes="(max-width: 960px) 100vw, 600px" />
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">The premium is in the detail</span>
            <h2 id="premium-title">Run like an export orchard, from day one</h2>
            <ul className="check-list">
              <li><span>Certified disease-free tissue-culture Bhagwa, the variety exporters ask for by name</span></li>
              <li><span>Wide 4.5 m × 3 m spacing on raised beds to keep blight pressure low</span></li>
              <li><span>One managed crop a year, timed to the dry season and away from the Maharashtra glut</span></li>
              <li><span>On-farm packhouse, weighbridge, pre-cooling and cold room by Year 2</span></li>
              <li><span>Residue-compliant spray records and APEDA orchard registration for EU export</span></li>
              <li><span>Geo-tagged photos of your plot, monthly updates during flowering and harvest</span></li>
            </ul>
          </Reveal>
        </div>
      </section>

      <Amenities />

      <section className="section section--cream" id="risks" aria-labelledby="risk-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Risks, stated plainly</span>
            <h2 id="risk-title">What can go wrong, and what we do about it</h2>
            <p>Farming is not risk-free, and anyone who tells you otherwise is selling something else. Here is what we watch, and how.</p>
          </Reveal>
          <RiskList />
          <Reveal className="card card--wine mt-3">
            <h3>No assured returns. On purpose.</h3>
            <p>
              We do not promise a fixed percentage. Your income is a share of what the orchard actually earns. That is how honest farming works, and it keeps Exora Orchards a farm service rather than an investment scheme.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

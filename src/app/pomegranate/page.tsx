import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { BaharSystem, MarketSources, MarketStats } from "@/components/Market";
import { Nutrition } from "@/components/Nutrition";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Grades, Process, Timeline } from "@/components/Sections";
import { pageMeta } from "@/content/meta";

export const metadata = pageMeta(
  "Why Pomegranate: Crop, Market & Export Growth",
  "Why Exora Orchards grows Bhagwa pomegranate: India grew about 2.82 million MT in 2024–25 (NRCP) and exported USD 69.08 M in 2023–24, with new US and Australia sea routes. ~300 plants per acre, first harvest in Year 2, 15+ years of bearing.",
  "/pomegranate",
);

export default function Pomegranate() {
  return (
    <>
      <PageHero
        eyebrow="Why pomegranate"
        title={<>Bhagwa: <em>India's export pomegranate</em></>}
        lead="One proven variety, grown at scale, so grading, packing and selling work as one supply chain."
        crumbs={[{ name: "Why pomegranate", href: "/pomegranate" }]}
        image="/images/orchard/orchard-2.jpg"
      />

      <section className="section" aria-labelledby="bhagwa-title">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Why Bhagwa</span>
            <h2 id="bhagwa-title">Saffron-red skin. <em className="accent">Deep red, soft-seeded arils.</em></h2>
            <p className="lead">The variety behind more than 80% of India's pomegranate area, and the grade exporters and modern retail ask for by name.</p>
            <ul className="check-list">
              <li><span><strong>Travels well.</strong> A glossy, thick rind that survives long-distance freight and export.</span></li>
              <li><span><strong>Keeps well.</strong> About two months of cold-storage life at 5°C, so we can sell into better prices.</span></li>
              <li><span><strong>Bears early, every year.</strong> First commercial crop in Year 2, then harvests across three planned seasons for 15+ years.</span></li>
              <li><span><strong>Thrifty with water.</strong> On drip, pomegranate needs far less water than banana, sugarcane or paddy.</span></li>
            </ul>
          </Reveal>
          <Reveal>
            <div className="media-frame" style={{ aspectRatio: "4 / 5" }}>
              <Image src="/images/orchard/orchard-3.jpg" alt="A heavily fruiting Bhagwa pomegranate tree, supported with rope ties" fill sizes="(max-width: 960px) 100vw, 560px" />
            </div>
          </Reveal>
        </div>
      </section>

      <Nutrition />

      <section className="section" aria-labelledby="sapling-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">From sapling to shelf</span>
            <h2 id="sapling-title">How we grow it</h2>
          </Reveal>
          <Process />
          <div className="mt-3"><Timeline /></div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="market-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Market &amp; supply chain</span>
            <h2 id="market-title">Every fruit has a buyer. The grade decides the price.</h2>
            <p>Grading on our own line means commission agents cannot downgrade the fruit. Each grade goes to the buyer who pays most for it.</p>
          </Reveal>
          <Grades />
          <div className="mt-3"><MarketStats /></div>
        </div>
      </section>

      <section className="section section--cream"><div className="container"><BaharSystem /></div></section>
      <MarketSources />

      <CtaBand />
    </>
  );
}

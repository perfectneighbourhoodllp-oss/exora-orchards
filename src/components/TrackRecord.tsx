import Image from "next/image";
import { IconArrow, IconCheck, IconWhatsApp } from "./Icons";
import { Reveal } from "./Reveal";
import { waHref } from "@/content/site";

const stats = [
  { v: "100%", l: "sold out" },
];
const done = [
  "Plots surveyed and pit-marked on the ground",
  "Bore-to-plot pipelines and drip lines laid",
  "Saplings planted and tended by our own farm team",
];

/** Homepage proof: our first managed-farmland project, Exora Farms. */
export function TrackRecord() {
  return (
    <section className="section section--wine" id="track-record" aria-labelledby="track-title">
      <div className="container split track">
        <Reveal className="track__gallery">
          <figure className="track__photo track__photo--main">
            <Image src="/images/exora-farms/date-palm.jpg" alt="A date palm heavy with bunches of green dates" fill sizes="(max-width: 960px) 100vw, 600px" />
            <span className="track__badge">100% sold out</span>
          </figure>
        </Reveal>

        <Reveal>
          <span className="eyebrow">Our track record</span>
          <h2 id="track-title">Delivered before: <em className="accent">Exora Farms</em></h2>
          <p className="lead">
            Exora Orchards is our second managed-farmland project. The first, Exora Farms, is a date-palm farm at Palasamudram, Andhra Pradesh, planted and managed by our own team.
          </p>
          <dl className="track__stats">
            {stats.map((s) => (
              <div key={s.l}>
                <dt>{s.v}</dt>
                <dd>{s.l}</dd>
              </div>
            ))}
          </dl>
          <ul className="track__done">
            {done.map((d) => (<li key={d}><IconCheck /> {d}</li>))}
          </ul>
          <div className="btn-row mt-2">
            <a href="#hero-form" className="btn btn--gold">Book a site visit <IconArrow /></a>
            <a href={waHref("Hi, I'd like to know more about Exora Farms.")} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer"><IconWhatsApp /> Ask about Exora Farms</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

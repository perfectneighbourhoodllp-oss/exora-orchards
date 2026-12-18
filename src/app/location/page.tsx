import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { IconPin } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { climate, developments, distances } from "@/content/data";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta(
  "Location: Penukonda on NH-44",
  "Exora Orchards is at Penukonda, Andhra Pradesh, on the NH-44 Bengaluru–Hyderabad corridor, ~25 km from Kia India and ~120 km from Bengaluru Airport.",
  "/location",
);

export default function Location() {
  const { lat, lng } = site.farm.geo;
  return (
    <>
      <PageHero
        eyebrow="Location"
        title={<>Penukonda, <em>Andhra Pradesh</em></>}
        lead="On the NH-44 Bengaluru–Hyderabad corridor, in Sri Sathya Sai district, near the Kia industrial cluster."
        crumbs={[{ name: "Location", href: "/location" }]}
        image="/images/aerial-2.jpg"
      />

      <section className="section" aria-labelledby="dist-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Connectivity</span>
            <h2 id="dist-title">Close enough to visit. <em className="accent">Far enough to farm.</em></h2>
            <p className="lead">A straight run up NH-44 from Bengaluru, with overnight trucking to the fruit markets of Bengaluru, Hyderabad and Chennai.</p>
            <ul className="dist-list mt-2">
              {distances.map((d) => (<li key={d.place}><span>{d.place}</span><strong>{d.value}</strong></li>))}
            </ul>
            <p className="footnote">Indicative road distances from Penukonda town. Site-specific distances are shared with the survey map.</p>
          </Reveal>
          <Reveal>
            <div className="map-frame">
              <iframe
                title="Map of the Exora Orchards site near Penukonda, Andhra Pradesh"
                src={`https://www.google.com/maps?q=${lat},${lng}&z=12&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="btn-row mt-2">
              <a href={site.farm.mapsUrl} className="btn" target="_blank" rel="noopener noreferrer">
                <IconPin /> Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="dev-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Around Penukonda</span>
            <h2 id="dev-title">A region on the <em className="accent">rise</em></h2>
            <p>Industry, defence, education and infrastructure projects are coming up along the <span className="nowrap">NH-44</span> corridor around the orchard.</p>
          </Reveal>
          <div className="grid grid-4">
            {developments.map((d, i) => (
              <Reveal key={d.title} className="card dev-card" delay={(i % 4) * 60}>
                <span className="dev-card__status">{d.status}</span>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="footnote mt-2">Compiled from government announcements and news reports. Timelines and figures are set by the respective agencies and companies and may change.</p>
        </div>
      </section>

      <section className="section section--leaf" aria-labelledby="climate-title">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Why this belt</span>
            <h2 id="climate-title">The climate pomegranate was made for</h2>
            <p className="lead" style={{ color: "rgba(248,241,230,.85)" }}>
              The Anantapur–Penukonda belt already grows pomegranate commercially. Skilled labour, input dealers and traders are all local.
            </p>
            <ul className="check-list">{climate.map((c) => (<li key={c}><span>{c}</span></li>))}</ul>
          </Reveal>
          <Reveal>
            <div className="media-frame">
              <Image src="/images/aerial-3.jpg" alt="Red-soil farmland and orchards near Penukonda" fill sizes="(max-width: 960px) 100vw, 600px" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="markets-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Routes to market</span>
            <h2 id="markets-title">Bengaluru is the primary market</h2>
          </Reveal>
          <div className="grid grid-3 m-list">
            <Reveal className="card"><h3>Export grade</h3><p>Through Bengaluru-based APEDA exporters or direct air cargo from Kempegowda International Airport to the Gulf and Europe.</p></Reveal>
            <Reveal className="card" delay={80}><h3>Mid grade</h3><p>Yeshwantpur APMC, modern-retail DCs, online grocers and quick-commerce dark stores across Bengaluru.</p></Reveal>
            <Reveal className="card" delay={160}><h3>Off grade</h3><p>Anantapur, Hindupur and Dharmavaram traders and processors, cleared the same week so nothing sits.</p></Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

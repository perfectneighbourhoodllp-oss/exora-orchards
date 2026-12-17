"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = { title: string; body: string; img: string; alt: string; tag?: string; pos?: string };

const slides: Slide[] = [
  { title: "Land in your name", body: "A registered acre with sale deed, passbook and khata in your name. Not units, not a share in a pool.", img: "/images/why/land-documents.jpg", alt: "A couple reading their land documents among young pomegranate saplings", pos: "50% 4%" },
  { title: "Zero farming effort", body: "Our team plants, protects, harvests and sells. You visit when you like.", img: "/images/exora-farms/planting.jpg", alt: "Our farm team planting saplings beside a drip line", tag: "Our team at Exora Farms" },
  { title: "Earn from every harvest", body: "Your share of what the orchard earns, from Year 2. It follows the crop, so it is not a fixed promise.", img: "/images/why/harvest-crates.jpg", alt: "Crates of harvested Bhagwa pomegranates being loaded onto a truck in the orchard", pos: "50% 42%" },
  { title: "Land that can appreciate", body: "On the NH-44 corridor near the Kia industrial cluster, where roads and industry keep growing.", img: "/images/why/nh44-corridor.jpg", alt: "A four-lane highway curving past an industrial park and farmland near Penukonda", pos: "50% 50%" },
  { title: "Tax-efficient farm income*", body: "Qualifying agricultural income is exempt from income tax. Confirm your own position with a tax adviser.", img: "/images/pom/cut-dark.jpg", alt: "Halved Bhagwa pomegranates showing deep red arils" },
  { title: "The eco-village stay", body: "A 2-acre eco-village inside the estate, with cottages, a café, ponds and a farm dairy: slow weekends among your own trees.", img: "/images/eco-village.jpg", alt: "The eco-village with stays, a café, pool and farm dairy among the orchard", pos: "45% 50%" },
  { title: "Full transparency", body: "Your acre details, your farmer's name, and regular plantation photos and videos on our app.", img: "/images/exora-farms/pipeline.jpg", alt: "Drip-irrigation mains being laid at Exora Farms", tag: "Our work at Exora Farms" },
  { title: "A real asset you can see", body: "Soil, water and about 300 trees an acre that you can walk through, not a number on a screen.", img: "/images/orchard/orchard-2.jpg", alt: "A full Bhagwa pomegranate tree in the orchard" },
];

const n = slides.length;
const offsetOf = (i: number, active: number) => ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

/** Coverflow carousel: the centre card is in focus, neighbours peek in from the sides. */
export function WhyManaged() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);

  const go = useCallback((d: number) => setActive((a) => (a + d + n) % n), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), 5000);
    return () => window.clearInterval(t);
  }, [paused, go]);

  return (
    <section className="section why-managed" aria-labelledby="why-managed-title">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Why managed farmland</span>
          <h2 id="why-managed-title">Own the land. <em className="accent">Skip the farming.</em></h2>
          <p>Eight reasons buyers from Bengaluru choose a professionally managed orchard over buying and farming land on their own.</p>
        </div>
      </div>

      <div
        className="coverflow"
        role="region"
        aria-roledescription="carousel"
        aria-label="Why managed farmland"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) { go(dx < 0 ? 1 : -1); setPaused(true); }
        }}
      >
        <div className="coverflow__stage">
          {slides.map((s, i) => {
            const o = offsetOf(i, active);
            const a = Math.abs(o);
            return (
              <article
                key={s.title}
                className={`coverflow__card${o === 0 ? " is-active" : ""}${a > 1 ? " is-far" : ""}`}
                style={{ "--o": o, "--a": a } as React.CSSProperties}
                aria-hidden={o !== 0}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                onClick={() => o !== 0 && setActive(i)}
              >
                <div className="coverflow__media">
                  <Image src={s.img} alt={s.alt} fill sizes="(max-width: 700px) 80vw, 560px" draggable={false} style={s.pos ? { objectPosition: s.pos } : undefined} />
                  <span className="coverflow__num">{String(i + 1).padStart(2, "0")}</span>
                  {s.tag ? <span className="coverflow__tag">{s.tag}</span> : null}
                </div>
                <div className="coverflow__body">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </article>
            );
          })}
        </div>

        <button type="button" className="coverflow__arrow coverflow__arrow--prev" onClick={() => go(-1)} aria-label="Previous reason">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" className="coverflow__arrow coverflow__arrow--next" onClick={() => go(1)} aria-label="Next reason">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
        </button>

        <div className="coverflow__dots">
          {slides.map((s, i) => (
            <button key={s.title} type="button" className={i === active ? "is-active" : ""} onClick={() => setActive(i)} aria-label={`Show reason ${i + 1}: ${s.title}`} />
          ))}
        </div>
      </div>

      <div className="container">
        <p className="footnote why-managed__note">* Qualifying agricultural income is exempt from income tax; it may affect the rate on your other income. Harvest income depends on the crop and is not assured.</p>
      </div>
    </section>
  );
}

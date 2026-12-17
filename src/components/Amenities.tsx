import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "./Reveal";

const svg = (children: React.ReactNode) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
);

const icons: Record<string, React.ReactNode> = {
  cottage: svg(<><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>),
  members: svg(<><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14.2c2.9.4 5 2.8 5 5.8" /></>),
  learn: svg(<><path d="M12 20V11" /><path d="M12 11c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z" /><path d="M12 13c0-2.8-2-5-5-5 0 2.8 2 5 5 5z" /><path d="M6 20h12" /></>),
  arch: svg(<><path d="M3 21V10a9 7 0 0 1 18 0v11" /><path d="M7 21v-9a5 4 0 0 1 10 0v9" /><path d="M2 21h20" /></>),
  shield: svg(<><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  club: svg(<><path d="M2 21h20" /><path d="M4 21V9l8-5 8 5v12" /><path d="M9 21v-6h6v6" /><path d="M8 10h.01M16 10h.01" /></>),
  pool: svg(<><path d="M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" /><path d="M2 21c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" /><path d="M8 14V5a2 2 0 0 1 4 0" /><path d="M16 14V5a2 2 0 0 0-4 0" /><path d="M8 8h8M8 11h8" /></>),
  biopool: svg(<><path d="M2 18c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" /><path d="M12 14V9" /><path d="M12 9c0-3 2-5 5-5 0 3-2 5-5 5z" /><path d="M12 11c0-2.5-1.7-4-4-4 0 2.5 1.7 4 4 4z" /></>),
  cup: svg(<><path d="M4 9h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2" /><path d="M8 3v3M12 3v3" /></>),
  play: svg(<><path d="M4 21V5h16v16" /><path d="M4 5l4-2 4 2" /><path d="M14 9v6" /><path d="M14 15h3l2 4" /><path d="M7 21v-4h4" /></>),
  cricket: svg(<><path d="M5 21l9.5-9.5" /><rect x="13" y="3.5" width="4" height="10" rx="1" transform="rotate(45 15 8.5)" /><circle cx="18.5" cy="18.5" r="2.5" /></>),
  volley: svg(<><circle cx="12" cy="12" r="9" /><path d="M12 3c-1.5 3-1.5 6 0 9 2.5 2 5.5 3 9 1.5" /><path d="M12 12c-3 1-5 3.5-6 7.5" /><path d="M3.6 8c3 .5 6 2 8.4 4" /></>),
  dice: svg(<><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01" strokeWidth="2.6" /></>),
  lotus: svg(<><path d="M12 19c-3-2-4.5-5-4.5-8 1.8.7 3.4 2 4.5 3.5 1.1-1.5 2.7-2.8 4.5-3.5 0 3-1.5 6-4.5 8z" /><path d="M12 14.5C11 12 11 8.5 12 5c1 3.5 1 7 0 9.5" /><path d="M7.5 11C5 10.5 3 11 2 12c1.5 3 5 5.5 10 7 5-1.5 8.5-4 10-7-1-1-3-1.5-5.5-1" /></>),
  palette: svg(<><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.3-1.1-1.6-1.1-2.7 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-3.9-4-7.1-9-7.1z" /><path d="M7.5 11h.01M10 7.5h.01M14.5 7.5h.01" strokeWidth="2.6" /></>),
  target: svg(<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /></>),
  fire: svg(<><path d="M12 21c-3.5 0-6-2.4-6-5.6 0-3.4 2.6-5 3.4-8.4 1.6 1.1 2.6 2.6 2.8 4.4 1-.7 1.6-1.8 1.8-3 2.4 1.8 4 4.2 4 7 0 3.2-2.5 5.6-6 5.6z" /><path d="M4 21h16" /></>),
  milk: svg(<><path d="M9 2h6v3l2 3v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-3z" /><path d="M7 12h10" /></>),
  tent: svg(<><path d="M12 3L2 21h20z" /><path d="M12 3v18" /><path d="M9 21l3-6 3 6" /></>),
};

/** The 2-acre eco-village inside the estate, optionally followed by the full amenity grid. */
export function Amenities({ tone = "", grid = true }: { tone?: "" | "cream"; grid?: boolean }) {
  return (
    <section className={`section${tone ? ` section--${tone}` : ""}`} id="amenities" aria-labelledby="amenities-title">
      <div className="container split">
        <Reveal>
          <div className="media-frame" style={{ aspectRatio: "5 / 4" }}>
            <Image src="/images/eco-village.jpg" alt="The eco-village: villa, stilt house, café, pool, farm dairy, vegetable beds and a playing field among the orchard" fill sizes="(max-width: 960px) 100vw, 600px" />
          </div>
        </Reveal>
        <Reveal>
          <span className="eyebrow">More than an orchard</span>
          <h2 id="amenities-title">
            The eco-village <em className="accent">stay</em>
          </h2>
          <p className="lead">
            A 2-acre farm-life village inside the estate, so your orchard is a place you visit, not just a line in your portfolio.
          </p>
          {site.amenities.map((g) => (
            <div className="amenity-group" key={g.group}>
              <p className="amenity-group__label">{g.group}</p>
              <ul className="amenity-list amenity-list--two">
                {g.items.map((a) => (
                  <li key={a.title}>
                    <span className="icon-badge">{icons[a.icon]}</span>
                    <div>
                      <h3>{a.title}</h3>
                      <p>{a.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="footnote">Stays are shared by default; exclusive stays on request. The eco-village is being developed, and usage terms are set out in your farm management agreement.</p>
        </Reveal>
      </div>

      {grid ? (
      <div className="container amenity-grid-wrap">
        <Reveal className="section-head section-head--center">
          <h3 className="amenity-grid__title">Premium <em className="accent">amenities</em></h3>
          <p>For your farm visits and weekends</p>
        </Reveal>
        <ul className="amenity-grid">
          {site.amenityGrid.map((a, i) => (
            <Reveal as="li" className="amenity-tile" key={a.title} delay={(i % 8) * 40}>
              <span className="amenity-tile__icon">{icons[a.icon]}</span>
              <span className="amenity-tile__label">{a.title}</span>
            </Reveal>
          ))}
        </ul>
        <p className="footnote amenity-grid__note">Planned amenities on the common parcel, shared by all owners. Final layout follows the approved plan.</p>
      </div>
      ) : null}
    </section>
  );
}

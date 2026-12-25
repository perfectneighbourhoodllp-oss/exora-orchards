import Link from "next/link";
import { nav, navMore, site, telHref, waHref } from "@/content/site";
import { Logo } from "./Logo";
import { PomCut } from "./Pomegranate";

export function Footer() {
  const year = new Date().getFullYear();
  const a = site.contact.address;
  return (
    <footer className="site-footer">
      <PomCut className="footer-mark" />
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo />
            <p style={{ maxWidth: 360 }}>
              Registered pomegranate farmland at Penukonda, managed end to end. {site.tagline}
            </p>
            <p>A venture of {site.company}. We have delivered and executed {site.sisterProject.name} before.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              {[...nav, ...navMore].map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2>Investors</h2>
            <ul>
              <li><Link href="/faq#land">Documents you receive</Link></li>
              <li><Link href="/faq#water-risk">Risks, stated plainly</Link></li>
              <li><Link href="/contact">Book a site visit</Link></li>
            </ul>
          </div>
          <div>
            <h2>Visit our office</h2>
            <address style={{ fontStyle: "normal" }}>
              <p>{a.street},<br />{a.city} {a.postalCode}</p>
              <p>
                <a href={telHref}>{site.contact.phoneDisplay}</a><br />
                <a href={waHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a> · <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
                {site.social.instagram ? <><br /><a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></> : null}
              </p>
              <p>{site.contact.hours}</p>
            </address>
          </div>
        </div>

        <div className="footer-legal">
          <p style={{ margin: 0 }}>
            Agriculture carries risks from weather, pests, disease, water availability and market prices. All yields, prices and incomes on this website are planning projections, not assured or guaranteed returns. Aurchards is not a collective investment scheme, deposit or mutual fund. Land is purchased directly from the farmer under a registered sale deed. Open to resident Indians only. Please read the sale deed and farm management agreement and take independent legal, tax and financial advice before investing.
          </p>
          <div className="footer-legal__row">
            <span>© {year} {site.company}. All rights reserved.</span>
            <nav aria-label="Legal">
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms of Use</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

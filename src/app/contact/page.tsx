import { IconMail, IconPhone, IconPin, IconWhatsApp } from "@/components/Icons";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/content/meta";
import { site, telHref, waHref } from "@/content/site";

export const metadata = pageMeta(
  "Book a Site Visit",
  "Book a free weekend site visit to Exora Orchards at Penukonda, or call +91 93796 27377. Office at Banaswadi, Bengaluru.",
  "/contact",
);

export default function Contact() {
  const a = site.contact.address;
  const items = [
    { icon: <IconPhone />, label: "Call", value: site.contact.phoneDisplay, href: telHref },
    { icon: <IconWhatsApp />, label: "WhatsApp", value: "Chat with our team", href: waHref(), external: true },
    { icon: <IconMail />, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: <IconPin />, label: "Office", value: `${a.street}, ${a.city} ${a.postalCode}`, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${a.street}, ${a.city} ${a.postalCode}`)}`, external: true },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Walk the land <em>before you decide</em></>}
        lead="Free guided visits every weekend from Bengaluru. Meet the team, see the water tests and read the documents on site."
        crumbs={[{ name: "Contact", href: "/contact" }]}
        image="/images/aerial-1.jpg"
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal className="form-card" style={{ border: "1px solid var(--cream-200)" }}>
            <LeadForm source="contact" />
          </Reveal>
          <Reveal>
            <span className="eyebrow">Talk to us</span>
            <h2>We usually reply within a few working hours</h2>
            <p className="lead">{site.contact.hours}</p>
            <div className="grid mt-2" style={{ gap: ".75rem" }}>
              {items.map((i) => (
                <a key={i.label} href={i.href} className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", padding: "1.1rem 1.25rem" }} {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="icon-badge" style={{ margin: 0, flex: "none" }}>{i.icon}</span>
                  <span>
                    <span className="risk__label">{i.label}</span>
                    <strong style={{ color: "var(--wine-800)" }}>{i.value}</strong>
                  </span>
                </a>
              ))}
            </div>
            <p className="footnote">Exora Orchards is open to resident Indians only. Under FEMA, NRIs, OCIs and foreign nationals cannot buy agricultural land in India.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

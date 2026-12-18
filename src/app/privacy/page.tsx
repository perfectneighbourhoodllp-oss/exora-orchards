import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/content/meta";
import { site } from "@/content/site";

export const metadata = pageMeta("Privacy Policy", "How Exora Orchards collects, uses and protects the personal data you share through our website, enquiry forms, calls and WhatsApp.", "/privacy");

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" crumbs={[{ name: "Privacy", href: "/privacy" }]} />
      <section className="section">
        <div className="container prose">
          <p>This policy explains how {site.company} (&ldquo;we&rdquo;) handles personal data collected through this website, in line with India's Digital Personal Data Protection Act, 2023.</p>
          <h2>What we collect</h2>
          <p>The details you submit in our forms (name, mobile number, optional email, acreage interest and visit preference), and basic, anonymised analytics about how the site is used.</p>
          <h2>Why we use it</h2>
          <p>To respond to your enquiry, arrange site visits and share project information by call, SMS, WhatsApp or email, with your consent. We do not sell your data.</p>
          <h2>Retention</h2>
          <p>We keep enquiry data only as long as needed for these purposes or as required by law.</p>
          <h2>Your rights</h2>
          <p>You may ask us to access, correct or erase your data, or withdraw consent, by writing to <a className="text-link" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
          <h2>Contact</h2>
          <p>{site.company}, {site.contact.address.street}, {site.contact.address.city} {site.contact.address.postalCode}.</p>
        </div>
      </section>
    </>
  );
}

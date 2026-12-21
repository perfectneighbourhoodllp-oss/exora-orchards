import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { HeroVideo } from "@/components/HeroVideo";
import { IconArrow, IconPin, IconWhatsApp } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/blog";
import { Amenities } from "@/components/Amenities";
import { AssetClasses } from "@/components/AssetClasses";
import { FarmGallery } from "@/components/FarmGallery";
import { Glance } from "@/components/Glance";
import { SalesChannels } from "@/components/SalesChannels";
import { TrackRecord } from "@/components/TrackRecord";
import { WhyManaged } from "@/components/WhyManaged";
import { LeadForm } from "@/components/LeadForm";
import { HeroForm } from "@/components/HeroForm";
import { Reveal } from "@/components/Reveal";
import { Process, Team, UspBand } from "@/components/Sections";
import { climate, distances } from "@/content/data";
import { allFaqs } from "@/content/faqs";
import { absoluteUrl, site, waHref } from "@/content/site";

const homeFaqs = [
  "Who do I buy the land from, and who holds the title?",
  "How does the 70:30 share work?",
  "Are returns assured or guaranteed?",
  "Is there an annual maintenance fee from Year 3?",
  "Is the income tax-free?",
  "What is the lock-in, and what are my options after it?",
].map((q) => allFaqs.find((f) => f.q === q)!);

export default function Home() {
  return (
    <>
      {/* 1 · Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__media">
          <Image src={site.media.poster} alt="Pomegranate tree branches in an orchard under a clear sky" fill priority sizes="100vw" style={{ objectFit: "cover" }} />
          <HeroVideo />
        </div>
        {site.media.videoCaption ? <span className="hero__caption">{site.media.videoCaption}</span> : null}
        <div className="container hero__inner">
          <div className="hero__grid">
          <div className="hero__copy">
          <h1 id="hero-title" className="eyebrow hero__h1"><span><span className="m-hide">Managed pomegranate farmland near Bengaluru</span><span className="m-only">Pomegranate farmland</span><span className="hero__eyebrow-sep"> · </span><span className="hero__eyebrow-place"><span className="m-hide">Penukonda, AP</span><span className="m-only">Penukonda</span></span></span></h1>
          {/* Visual headline; the SEO H1 is the eyebrow line above it. */}
          <p className="hero__title">
            <span className="nowrap">Own it. Grow it.</span>{" "}<br />
            <em>Live it.</em>
          </p>
          <p className="hero__lead">
            Registered farmland in your name on <span className="nowrap">NH-44</span>, 120&nbsp;km from Bengaluru Airport.<span className="m-hide"> A Bhagwa pomegranate orchard planted, protected and sold for you, and an eco-village to escape to whenever you visit.</span>
          </p>
          <div className="btn-row">
            <a href="#hero-form" className="btn btn--gold hero__mobile-cta">Book a site visit <IconArrow /></a>
            <a href={waHref("Hi, I'd like to know more about Exora Orchards.")} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer"><IconWhatsApp /> <span className="m-hide">Chat on </span>WhatsApp</a>
          </div>
          </div>
          <HeroForm />
          </div>
          <div className="hero__stats">
            <div className="hero__stat"><strong>{site.farm.acres}</strong><span className="hero__stat-long">acres, one contiguous orchard</span><span className="hero__stat-short">Acres</span></div>
            <div className="hero__stat"><strong>Lifetime</strong><span className="hero__stat-long">eco-village access for your family</span><span className="hero__stat-short">Eco-village access</span></div>
            <div className="hero__stat"><strong>Year {site.farm.firstHarvestYear}</strong><span className="hero__stat-long">first harvest, every year after</span><span className="hero__stat-short">First harvest</span></div>
            <div className="hero__stat hero__stat--tax"><strong>Tax-free*</strong><span className="hero__stat-long">qualifying agricultural income</span><span className="hero__stat-short">Agri income</span></div>
          </div>
          <p className="hero__tax-note">* <span className="m-hide">Qualifying agricultural income is exempt from income tax. It may affect the tax rate on your other income. </span><span className="hero__tax-short">On qualifying agricultural income; it may affect the rate on other income. </span><Link href="/faq#returns">Tax details</Link>.</p>
        </div>
      </section>

      {/* 2 · USPs */}
      <UspBand />

      {/* 3 · Why managed farmland */}
      <WhyManaged />

      {/* 4 · At a glance */}
      <Glance />

      {/* 5 · Investment asset classes */}
      <AssetClasses />

      {/* 6 · Track record */}
      <TrackRecord />

      {/* 7 · Sales channels */}
      <SalesChannels />

      {/* 8 · Gallery: produce from our existing farms */}
      <FarmGallery />

      {/* 8 · Location */}
      <section className="section section--cream" aria-labelledby="loc-title">
        <div className="container split split--reverse">
          <Reveal>
            <div className="media-frame" style={{ aspectRatio: "5 / 4" }}>
              <Image src="/images/why/nh44-corridor.jpg" alt="A four-lane highway curving past an industrial park and farmland near Penukonda" fill sizes="(max-width: 960px) 100vw, 600px" style={{ objectPosition: "50% 45%" }} />
              <span className="media-frame__tag">NH-44 Bengaluru–Hyderabad corridor</span>
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Location</span>
            <h2 id="loc-title">Penukonda: <em className="accent">a weekend drive</em> from Bengaluru</h2>
            <p className="lead">Near the Kia cluster on NH-44, in India's pomegranate belt.</p>
            <ul className="dist-list">
              {distances.slice(0, 5).map((d) => (
                <li key={d.place}><span>{d.place}</span><strong>{d.value}</strong></li>
              ))}
            </ul>
            <div className="btn-row mt-2">
              <Link href="/location" className="btn">Why this belt <IconArrow /></Link>
              <a href={site.farm.mapsUrl} className="btn btn--ghost" target="_blank" rel="noopener noreferrer"><IconPin /> Get directions</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9 · Weekend getaway */}
      <Amenities grid={false} />

      {/* 10 · Process */}
      <section className="section section--cream" aria-labelledby="process-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">From sapling to shelf</span>
            <h2 id="process-title">One team runs every step, across all 100 acres</h2>
            <p>One variety, one spray calendar, one packhouse, for every acre.</p>
          </Reveal>
          <Process />
        </div>
      </section>

      {/* 11 · Team */}
      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Who we are</span>
            <h2 id="team-title">A team that has done this before</h2>
            <p>The team that built {site.sisterProject.name}, now running Exora Orchards.</p>
          </Reveal>
          <Team showLink />
        </div>
      </section>

      {/* 12 · FAQ preview */}
      <section className="section section--cream" aria-labelledby="faq-title">
        <div className="container split" style={{ alignItems: "start" }}>
          <Reveal>
            <span className="eyebrow">Straight answers</span>
            <h2 id="faq-title">Questions owners ask first</h2>
            <p className="lead">On title, income, tax, water and exit. Fifty-plus answers, written plainly.</p>
            <div className="btn-row mt-2">
              <Link href="/faq" className="btn btn--ghost">Read all FAQs</Link>
              <a href={waHref("Hi, I have a question about Exora Orchards.")} className="btn" target="_blank" rel="noopener noreferrer"><IconWhatsApp /> Ask on WhatsApp</a>
            </div>
          </Reveal>
          <Reveal>
            <FaqList items={homeFaqs} />
          </Reveal>
        </div>
      </section>

      {/* 13 · Lead capture */}
      <section className="section section--wine" id="visit" aria-labelledby="visit-title">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Site visits every weekend</span>
            <h2 id="visit-title">See the land before you decide</h2>
            <p className="lead" style={{ color: "rgba(248,241,230,.85)" }}>
              We drive you from Bengaluru, walk the plots and explain every document.
            </p>
            <ul className="check-list">
              {climate.slice(0, 3).map((c) => (<li key={c}><span>{c}</span></li>))}
            </ul>
          </Reveal>
          <Reveal className="form-card">
            <LeadForm source="home" />
          </Reveal>
        </div>
      </section>

      {/* 14 · Journal */}
      {getAllPosts().length ? (
        <section className="section section--cream" aria-labelledby="journal-title">
          <div className="container">
            <Reveal className="section-head">
              <span className="eyebrow">The orchard journal</span>
              <h2 id="journal-title">Read before you invest</h2>
              <p>Guides on land law, tax and judging any managed-farmland offer.</p>
            </Reveal>
            <div className="grid post-grid m-carousel">
              {getAllPosts().slice(0, 3).map((p) => (<PostCard key={p.slug} post={p} />))}
            </div>
            <p className="mt-2"><Link href="/blog" className="text-link">All articles <IconArrow width={16} /></Link></p>
          </div>
        </section>
      ) : null}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "Pomegranate orchard, from flower to fruit",
          description: "Representative footage of a pomegranate orchard: blossom, ripening fruit and fresh arils.",
          thumbnailUrl: [absoluteUrl(site.media.poster)],
          uploadDate: site.media.uploadDate,
          duration: "PT9S",
          contentUrl: absoluteUrl(site.media.heroVideo),
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
    </>
  );
}

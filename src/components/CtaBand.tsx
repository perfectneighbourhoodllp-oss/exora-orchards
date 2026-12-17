import Image from "next/image";
import Link from "next/link";
import { waHref } from "@/content/site";
import { IconArrow, IconWhatsApp } from "./Icons";

export function CtaBand({ title, text }: { title?: React.ReactNode; text?: string }) {
  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta-band">
          <div className="cta-band__bg">
            <Image src="/images/orchard/orchard-4.jpg" alt="" fill sizes="(max-width: 1200px) 100vw, 1200px" style={{ objectPosition: "50% 40%" }} />
          </div>
          <span className="eyebrow">Limited to 100 acres</span>
          <h2>{title ?? <>An orchard in your name. <em>A harvest every year.</em></>}</h2>
          <p>{text ?? "Spend a Saturday at Penukonda. Walk the land, check the water, meet our microbiologist and farm team and read the documents before you decide."}</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn--gold">Book a site visit <IconArrow /></Link>
            <a href={waHref()} className="btn btn--ghost-light" target="_blank" rel="noopener noreferrer"><IconWhatsApp /> WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

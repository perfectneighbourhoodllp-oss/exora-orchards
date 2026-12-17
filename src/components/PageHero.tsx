import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/content/site";
import { JsonLd } from "./JsonLd";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image = "/images/aerial-2.jpg",
  imagePos,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { name: string; href: string }[];
  image?: string;
  imagePos?: string;
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="page-hero">
      <div className="page-hero__bg">
        <Image src={image} alt="" fill priority sizes="100vw" style={imagePos ? { objectPosition: imagePos } : undefined} />
      </div>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {trail.map((c, i) => (
              <li key={c.href}>{i === trail.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}</li>
            ))}
          </ol>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.href) })),
        }}
      />
    </section>
  );
}

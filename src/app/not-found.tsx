import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title={<>This row is <em>still growing</em></>} lead="The page you were looking for doesn't exist or has moved." crumbs={[{ name: "Not found", href: "/404" }]}>
      <div className="btn-row" style={{ marginTop: "2rem" }}>
        <Link href="/" className="btn btn--gold">Back to home</Link>
        <Link href="/contact" className="btn btn--ghost-light">Book a site visit</Link>
      </div>
    </PageHero>
  );
}

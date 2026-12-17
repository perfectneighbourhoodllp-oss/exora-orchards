"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, navMore, telHref, waHref, site } from "@/content/site";
import { Logo } from "./Logo";
import { IconArrow, IconClose, IconMenu, IconPhone, IconWhatsApp } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="site-header" data-solid={solid}>
        <div className="container site-header__inner">
          <Logo />
          <nav className="main-nav" aria-label="Primary">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-cta">
            <Link href="/contact" className="btn">
              Book a site visit <IconArrow />
            </Link>
          </div>
          <button ref={toggleRef} className="menu-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-drawer" onClick={() => setOpen(true)}>
            <IconMenu />
          </button>
        </div>
      </header>

      <div id="mobile-drawer" className="drawer" data-open={open} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <div className="drawer__top">
          <Logo />
          <button ref={closeRef} className="menu-toggle" aria-label="Close menu" onClick={() => setOpen(false)}>
            <IconClose />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul>
            <li>
              <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
                Home <IconArrow width={22} />
              </Link>
            </li>
            {[...nav, ...navMore].map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label} <IconArrow width={22} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="drawer__actions">
          <Link href="/contact" className="btn btn--gold btn--block">
            Book a site visit
          </Link>
          <a href={waHref()} className="btn btn--ghost-light btn--block" target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> WhatsApp us
          </a>
          <a href={telHref} className="btn btn--ghost-light btn--block">
            <IconPhone /> {site.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import { telHref, waHref } from "@/content/site";
import { openEnquiry } from "./EnquiryDock";
import { IconCalendar, IconPhone, IconWhatsApp } from "./Icons";

/**
 * Thumb-reach call / WhatsApp / visit bar for phones and tablets.
 * Shows once the hero form is passed, and hides while the visitor is typing
 * so it never covers a field above the on-screen keyboard.
 */
export function ActionBar() {
  const [scrolled, setScrolled] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroForm = document.getElementById("hero-form");
      setScrolled(heroForm ? heroForm.getBoundingClientRect().bottom < 0 : window.scrollY > 480);
    };
    const isField = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input:not([type=checkbox]):not([type=range]), select, textarea");
    const onFocusIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onFocusOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return (
    <div className="action-bar" data-visible={scrolled && !typing} aria-label="Quick contact">
      <a href={telHref}>
        <IconPhone /> Call
      </a>
      <a href={waHref()} target="_blank" rel="noopener noreferrer">
        <IconWhatsApp /> WhatsApp
      </a>
      <button type="button" onClick={() => openEnquiry()}>
        <IconCalendar /> Book visit
      </button>
    </div>
  );
}

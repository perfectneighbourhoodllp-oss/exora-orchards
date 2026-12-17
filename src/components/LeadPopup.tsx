"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconClose } from "./Icons";
import { LEAD_SENT, LeadForm } from "./LeadForm";

const DELAY_MS = 15000;
const SCROLL_SHARE = 0.25;
const SEEN_KEY = "exora:popup-seen";
const SKIP_PATHS = ["/contact", "/privacy", "/disclaimer"];

const store = {
  get: (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k: string) => { try { sessionStorage.setItem(k, "1"); } catch { /* storage blocked */ } },
};

/** Enquiry pop-up after 15 s and a quarter of the page scrolled: once per visit, never after a lead is sent, never while someone is typing. */
export function LeadPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (SKIP_PATHS.includes(pathname) || store.get(SEEN_KEY) || store.get(LEAD_SENT)) return;
    let timer: number;
    let timeUp = false;
    let scrolled = false;
    const tryOpen = () => {
      if (!timeUp || !scrolled) return;
      const busy = document.activeElement?.closest("form") || document.querySelector('.dock-panel[data-open="true"]');
      if (busy) { timer = window.setTimeout(tryOpen, 5000); return; }
      if (store.get(SEEN_KEY) || store.get(LEAD_SENT)) return;
      store.set(SEEN_KEY);
      window.removeEventListener("scroll", onScroll);
      setShown(true);
      setOpen(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max < SCROLL_SHARE) return;
      scrolled = true;
      window.removeEventListener("scroll", onScroll);
      tryOpen();
    };
    timer = window.setTimeout(() => { timeUp = true; tryOpen(); }, DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="popup-scrim" data-open={open} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="popup" data-open={open} role="dialog" aria-modal="true" aria-labelledby="popup-title" inert={!open}>
        <button ref={closeRef} type="button" className="popup__close" aria-label="Close" onClick={() => setOpen(false)}>
          <IconClose />
        </button>
        <div className="popup__media" aria-hidden="true">
          {shown ? <Image src="/images/orchard/orchard-4.jpg" alt="" fill sizes="(max-width: 700px) 100vw, 340px" /> : null}
          <div className="popup__media-text">
            <span className="eyebrow">Free weekend site visits</span>
            <p id="popup-title">Come and stand on your acre.</p>
          </div>
        </div>
        <div className="popup__body">
          <LeadForm source="popup" compact title="Get the price sheet & book a visit" cta="Get a call back" />
        </div>
      </div>
    </>
  );
}

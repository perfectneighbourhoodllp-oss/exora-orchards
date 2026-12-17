"use client";

import { useEffect, useRef, useState } from "react";
import { IconClose } from "./Icons";
import { LeadForm } from "./LeadForm";

export const OPEN_ENQUIRY = "exora:open-enquiry";
export const openEnquiry = (detail: { plot?: string } = {}) => window.dispatchEvent(new CustomEvent(OPEN_ENQUIRY, { detail }));

/**
 * Sticky right-edge "Enquire now" tab that slides in the lead form.
 * Appears once the hero form has scrolled out of view.
 */
export function EnquiryDock() {
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [plot, setPlot] = useState<string | undefined>();
  const closeRef = useRef<HTMLButtonElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setPlot((e as CustomEvent<{ plot?: string }>).detail?.plot);
      setOpen(true);
    };
    window.addEventListener(OPEN_ENQUIRY, onOpen);
    const onScroll = () => {
      const heroForm = document.getElementById("hero-form");
      const threshold = heroForm ? heroForm.getBoundingClientRect().bottom : 480 - window.scrollY;
      setVisible(threshold < 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener(OPEN_ENQUIRY, onOpen);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    tabRef.current?.focus();
  };

  return (
    <>
      <button ref={tabRef} type="button" className="dock-tab" data-visible={visible && !open} onClick={() => { setPlot(undefined); setOpen(true); }} aria-haspopup="dialog" aria-controls="enquiry-panel">
        Enquire now
      </button>
      <div className="dock-scrim" data-open={open} onClick={close} aria-hidden="true" />
      <aside id="enquiry-panel" className="dock-panel" data-open={open} role="dialog" aria-modal="true" aria-label="Enquiry form" inert={!open}>
        <button ref={closeRef} type="button" className="dock-panel__close" aria-label="Close enquiry form" onClick={close}>
          <IconClose />
        </button>
        <span className="dock-panel__grip" aria-hidden="true" />
        <span className="eyebrow">Limited to 100 acres</span>
        <LeadForm key={plot ?? "general"} source="dock" plot={plot} title={plot ? `Enquire about plot ${plot}` : "Get the price sheet & book a visit"} />
      </aside>
    </>
  );
}

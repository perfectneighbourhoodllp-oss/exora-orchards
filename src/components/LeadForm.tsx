"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { waHref } from "@/content/site";
import { IconCheck, IconWhatsApp } from "./Icons";

type Errors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;

/** Session flag set once any lead form is sent, so the timed pop-up stays away. */
export const LEAD_SENT = "exora:lead-sent";

export function LeadForm({ source = "website", title = "Book a guided site visit", compact = false, cta = "Request a call back", plot }: { source?: string; title?: string; compact?: boolean; cta?: string; plot?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Errors = {};
    if (!data.name || data.name.trim().length < 2) next.name = "Please enter your name.";
    const digits = (data.phone || "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Enter a valid email or leave it blank.";
    if (!data.consent) next.consent = "Please agree so we can contact you.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, phone: digits, source, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      try { sessionStorage.setItem(LEAD_SENT, "1"); } catch { /* storage blocked */ }
      (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", lead_source: source });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success" role="status">
        <div className="form-success__icon">
          <IconCheck width={34} height={34} />
        </div>
        <h3>Thank you. We'll call you shortly.</h3>
        <p className="muted">Our team usually responds within a few working hours. Prefer to chat now?</p>
        <a className="btn" href={waHref("Hi, I just requested a site visit for Exora Orchards.")} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby={`${source}-form-note`}>
      {title ? <h3>{title}</h3> : null}
      {!compact ? (
        <p className="muted" style={{ marginTop: 0 }}>
          Walk the land, meet the farm team and review the draft sale deed. Free weekend visits from Bengaluru.
        </p>
      ) : null}

      <div className="form__grid">
        <div>
          <label htmlFor={`${source}-name`}>Full name</label>
          <input id={`${source}-name`} name="name" className="input" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? `${source}-name-err` : undefined} />
          {errors.name ? <p className="error" id={`${source}-name-err`}>{errors.name}</p> : null}
        </div>
        <div>
          <label htmlFor={`${source}-phone`}>Mobile number</label>
          <input id={`${source}-phone`} name="phone" className="input" type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${source}-phone-err` : undefined} />
          {errors.phone ? <p className="error" id={`${source}-phone-err`}>{errors.phone}</p> : null}
        </div>
      </div>

      {!compact ? (
        <div className="form__grid">
          <div>
            <label htmlFor={`${source}-email`}>
              Email <span className="hint">(optional)</span>
            </label>
            <input id={`${source}-email`} name="email" className="input" type="email" autoComplete="email" aria-invalid={!!errors.email} />
            {errors.email ? <p className="error">{errors.email}</p> : null}
          </div>
          <div>
            <label htmlFor={`${source}-acres`}>Interested in</label>
            <select id={`${source}-acres`} name="acres" className="select" defaultValue="">
              <option value="" disabled>
                Choose acreage
              </option>
              <option>Half acre</option>
              <option>1 acre</option>
              <option>2–3 acres</option>
              <option>5 acres or more</option>
              <option>Just exploring</option>
            </select>
          </div>
        </div>
      ) : null}

      {!compact ? (
        <div>
          <label htmlFor={`${source}-visit`}>Preferred visit</label>
          <select id={`${source}-visit`} name="visit" className="select" defaultValue="This weekend">
            <option>This weekend</option>
            <option>Next weekend</option>
            <option>A weekday</option>
            <option>Call me first</option>
          </select>
        </div>
      ) : null}

      {plot ? <input type="hidden" name="plot" value={plot} /> : null}
      <input type="text" name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div>
        <label className="consent">
          <input type="checkbox" name="consent" value="yes" aria-invalid={!!errors.consent} />
          <span>
            I agree to be contacted by Exora Orchards by call, SMS or WhatsApp, and I have read the <Link href="/privacy" className="text-link" style={{ borderBottomWidth: 1 }}>privacy policy</Link>.
          </span>
        </label>
        {errors.consent ? <p className="error">{errors.consent}</p> : null}
      </div>

      <button className="btn btn--block" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : cta}
      </button>
      <p id={`${source}-form-note`} className="footnote" style={{ margin: 0 }} aria-live="polite">
        {status === "error" ? "Something went wrong. Please call or WhatsApp us instead." : "Open to resident Indians only, as required under FEMA."}
      </p>
    </form>
  );
}

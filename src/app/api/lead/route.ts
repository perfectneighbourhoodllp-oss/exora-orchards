import { NextResponse } from "next/server";

const LMS_INTAKE_URL = process.env.LMS_INTAKE_URL || "https://lms-be-9teh.onrender.com/api/intake";

/**
 * Receives site-visit enquiries. Sends them to our LMS (CRM) when LMS_INTAKE_KEY is set,
 * and as JSON to LEAD_WEBHOOK_URL (Apps Script, n8n…) when that is set; otherwise logs them server-side.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.company) return NextResponse.json({ ok: true });

  const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const lead = {
    name: str(body.name, 120),
    phone: str(body.phone, 15).replace(/\D/g, ""),
    email: str(body.email, 160),
    acres: str(body.acres, 40),
    visit: str(body.visit, 40),
    plot: str(body.plot, 12),
    source: str(body.source, 40) || "website",
    page: str(body.page, 200),
    consent: body.consent === "yes",
    project: "Exora Orchards",
    receivedAt: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? "",
  };

  if (lead.name.length < 2 || !/^[6-9]\d{9}$/.test(lead.phone) || !lead.consent) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const lmsKey = process.env.LMS_INTAKE_KEY;
  const webhook = process.env.LEAD_WEBHOOK_URL;

  if (lmsKey) {
    // The LMS takes name, phone, email and a free-text message, so the form's extra answers go in the message.
    const message = [
      `Project: ${lead.project}`,
      lead.acres && `Acres: ${lead.acres}`,
      lead.visit && `Preferred visit: ${lead.visit}`,
      lead.plot && `Plot: ${lead.plot}`,
      `Form: ${lead.source}`,
      lead.page && `Page: ${lead.page}`,
    ]
      .filter(Boolean)
      .join("\n");
    const res = await fetch(LMS_INTAKE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": lmsKey },
      body: JSON.stringify({ name: lead.name, phone: lead.phone, email: lead.email, message }),
    }).catch(() => null);
    if (!res?.ok) {
      console.error("[lead] LMS intake failed", res?.status, JSON.stringify(lead));
      return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
    }
  }

  if (webhook) {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).catch(() => null);
    if (!res?.ok) return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }

  if (!lmsKey && !webhook) console.info("[lead]", JSON.stringify(lead));

  return NextResponse.json({ ok: true });
}

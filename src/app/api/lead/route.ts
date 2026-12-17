import { NextResponse } from "next/server";

/**
 * Receives site-visit enquiries. Forwards them as JSON to LEAD_WEBHOOK_URL
 * (CRM, Apps Script, n8n…) when configured; otherwise logs them server-side.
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

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }).catch(() => null);
    if (!res?.ok) return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  } else {
    console.info("[lead]", JSON.stringify(lead));
  }

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryPayload } from "@/lib/validation";

/**
 * Receives contact-form and demo-booking submissions.
 *
 * INTEGRATION PLACEHOLDER: set ENQUIRY_WEBHOOK_URL (Zapier, Make, HubSpot,
 * Slack, n8n, ...) to forward each submission. Without it, submissions are
 * only written to the server log. Set it before going live.
 */
export async function POST(req: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden honeypot; pretend success, drop silently.
  if (body.website_hp) return NextResponse.json({ ok: true });

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Validation failed", errors }, { status: 422 });

  const clip = (v: unknown, n = 300) => (typeof v === "string" ? v.trim().slice(0, n) : "");
  const record = {
    kind: body.kind === "booking" ? "booking" : "enquiry",
    receivedAt: new Date().toISOString(),
    fullName: clip(body.fullName, 120),
    workEmail: clip(body.workEmail, 200),
    companyName: clip(body.companyName, 160),
    companyWebsite: clip(body.companyWebsite, 200),
    country: clip(body.country, 80),
    roles: clip(body.roles, 400),
    positions: clip(body.positions, 20),
    message: clip(body.message, 2000),
    slot: body.slot ? { date: clip(body.slot.date, 20), time: clip(body.slot.time, 10), timezone: clip(body.slot.timezone, 60) } : null,
  };

  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record) });
      if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
    } catch (e) {
      console.error("[enquiry] webhook delivery failed", e);
      return NextResponse.json({ error: "Could not deliver enquiry" }, { status: 502 });
    }
  } else {
    console.info("[enquiry] received (no ENQUIRY_WEBHOOK_URL configured):", JSON.stringify(record));
  }

  return NextResponse.json({ ok: true });
}

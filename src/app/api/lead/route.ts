import { NextResponse } from "next/server";

/**
 * Receives the free growth audit form. Set LEAD_WEBHOOK_URL (for example a
 * Zapier, Make or Google Apps Script webhook) to forward each lead as JSON.
 * Without it the endpoint answers 503 so the form shows its error message.
 */
const FIELDS = ["name", "organisation", "email", "whatsapp_or_line", "type", "target_countries", "message", "consent", "lang"] as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const lead: Record<string, string> = {};
  for (const key of FIELDS) {
    const value = body[key];
    if (typeof value === "string") lead[key] = value.trim().slice(0, 2000);
  }

  if (!lead.name || !lead.organisation || !lead.email || !lead.whatsapp_or_line || !lead.consent) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "Lead delivery is not configured" }, { status: 503 });
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, submitted_at: new Date().toISOString(), source: "usundigital.com" }),
  });
  if (!res.ok) {
    return NextResponse.json({ error: "Lead delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

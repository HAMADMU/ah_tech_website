import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";
import { site } from "@/lib/site";

/**
 * Contact form endpoint.
 *
 * Validates the enquiry, then emails it to the team through Resend.
 * Needs RESEND_API_KEY in production (see README > "Going live").
 * CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are optional overrides.
 */

// Light, best-effort spam guard: at most 5 enquiries per visitor every 10 minutes.
// Memory is per server instance, so this slows bursts rather than blocking them outright.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages in a short time. Please try again later." }, { status: 429 });
  }

  let data: Partial<ContactPayload>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bots so they don't retry.
  if (data.website) return NextResponse.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  const enquiry = {
    name: data.name!.trim(),
    email: data.email!.trim(),
    business: data.business?.trim() || "Not provided",
    projectType: data.projectType!,
    message: data.message!.trim(),
    language: data.language === "ar" ? "Arabic (reply in Arabic)" : "English",
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      // Never tell a real visitor "sent" when nothing was delivered.
      console.error("[contact] RESEND_API_KEY is not set, so the enquiry could not be emailed:", enquiry);
      return NextResponse.json({ error: "Our form isn't available right now." }, { status: 503 });
    }
    // Local development: log so you can see what would have been sent.
    console.info("[contact] New enquiry (email delivery not configured):", enquiry);
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? `${site.name} Website <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        reply_to: enquiry.email,
        subject: `New enquiry: ${enquiry.projectType} from ${enquiry.name}`,
        html: renderEmail(enquiry),
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text().catch(() => "")}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send enquiry", err);
    return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 });
  }
}

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function renderEmail(e: Record<string, string>) {
  const rows = [
    ["Name", e.name],
    ["Email", e.email],
    ["Business", e.business],
    ["Project type", e.projectType],
    ["Site language", e.language],
  ]
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${escape(v)}</strong></td></tr>`)
    .join("");
  return `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
    <h2 style="margin:0 0 16px">New website enquiry</h2>
    <table>${rows}</table>
    <h3 style="margin:24px 0 8px">Project details</h3>
    <p dir="auto" style="white-space:pre-wrap;line-height:1.6">${escape(e.message)}</p>
  </div>`;
}

import { NextResponse } from "next/server";
import { validateContact, type ContactPayload } from "@/lib/contact";
import { site } from "@/lib/site";

/**
 * Contact form endpoint.
 *
 * Out of the box this validates the enquiry and logs it on the server.
 * To receive enquiries by email, set RESEND_API_KEY, CONTACT_TO_EMAIL and
 * CONTACT_FROM_EMAIL (see README > "Connecting the contact form").
 */
export async function POST(request: Request) {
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
    budget: data.budget!,
    message: data.message!.trim(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // No email provider configured yet: log so nothing is lost in development.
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
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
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
    ["Budget", e.budget],
  ]
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666">${k}</td><td style="padding:6px 0"><strong>${escape(v)}</strong></td></tr>`)
    .join("");
  return `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
    <h2 style="margin:0 0 16px">New website enquiry</h2>
    <table>${rows}</table>
    <h3 style="margin:24px 0 8px">Project details</h3>
    <p style="white-space:pre-wrap;line-height:1.6">${escape(e.message)}</p>
  </div>`;
}

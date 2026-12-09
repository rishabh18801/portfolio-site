import { NextResponse } from "next/server";

/* Contact endpoint.
 *
 * Out of the box this validates the submission and writes it to the server
 * log, so the form works the moment you run `npm run dev`. To actually receive
 * mail, set these in .env.local and uncomment the Resend block below:
 *
 *   RESEND_API_KEY=re_xxx
 *   CONTACT_TO=rishabh1839@gmail.com
 *
 * (Any provider works — Resend, SendGrid, Nodemailer with SMTP.)
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hits = new Map(); // naive per-IP throttle, resets when the server restarts

function tooMany(ip) {
  const now = Date.now();
  const window = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < window);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send the message as JSON." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim() || "Portfolio enquiry";
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are all required." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "That email address doesn't look right." }, { status: 400 });
  }
  if (message.length > 5000) {
    return NextResponse.json({ error: "Please keep the message under 5000 characters." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many messages from this address. Try again later." }, { status: 429 });
  }

  // eslint-disable-next-line no-console
  console.log("[contact]", { at: new Date().toISOString(), name, email, subject, message });

  /*
  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO],
        reply_to: email,
        subject: `[portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "The mail service refused the message." }, { status: 502 });
    }
  }
  */

  return NextResponse.json({
    ok: true,
    message: "Message received. I'll reply within a day or two.",
  });
}

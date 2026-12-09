import { NextResponse } from "next/server";
import { MAIL_CONFIGURED, sendContactMessage } from "@backend/services/mail";

/* Contact endpoint.
 *
 * Delivery is configured through the environment (see backend/services/mail.js).
 * On a deployment with no SMTP credentials the submission is logged and the
 * caller is told plainly that mail is not configured - the form must never
 * answer "message received" for a message that went nowhere.
 */

export const runtime = "nodejs"; // nodemailer opens a socket; not an Edge API
export const dynamic = "force-dynamic";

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

  /* Honeypot: a field no human sees and no human fills in. Answer a bot with
     the same success it would get for a real send, so it learns nothing. */
  if (String(body.company || "").trim()) {
    return NextResponse.json({ ok: true, message: "Message received." });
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
  if (name.length > 120 || subject.length > 200) {
    return NextResponse.json({ error: "That name or subject is too long." }, { status: 400 });
  }
  /* A newline in a header field is how header injection starts. */
  if (/[\r\n]/.test(name) || /[\r\n]/.test(email) || /[\r\n]/.test(subject)) {
    return NextResponse.json({ error: "That submission looks malformed." }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) {
    return NextResponse.json({ error: "Too many messages from this address. Try again later." }, { status: 429 });
  }

  /* A host that cannot open SMTP connections (Render's free plan blocks them)
     hands the checked message to a deployment that can, and passes its answer
     back unchanged. Never forward to ourselves: that would loop. */
  const forwardTo = process.env.CONTACT_FORWARD_URL;
  if (forwardTo && new URL(forwardTo).host !== request.headers.get("host")) {
    try {
      const res = await fetch(forwardTo, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await res.json().catch(() => ({}));
      return NextResponse.json(data, { status: res.status });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("[contact] forward failed:", err?.message || err);
      return NextResponse.json(
        { error: "The message could not be delivered. Please email me directly." },
        { status: 502 }
      );
    }
  }

  if (!MAIL_CONFIGURED) {
    // eslint-disable-next-line no-console
    console.log("[contact] SMTP not configured, logging only", { name, email, subject });
    return NextResponse.json(
      { error: "Mail is not configured on this deployment, so the message was not sent." },
      { status: 503 }
    );
  }

  try {
    await sendContactMessage({ name, email, subject, message });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("[contact] send failed:", err?.message || err);
    return NextResponse.json(
      { error: "The mail server refused the message. Please email me directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Message sent. I'll reply within a day or two.",
  });
}

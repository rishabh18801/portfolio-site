/* Outgoing mail over SMTP.
 *
 * Configured entirely from the environment, so no address or credential ever
 * lives in the repo:
 *
 *   SMTP_USER=you@gmail.com
 *   SMTP_PASS=<a Google app password, not the account password>
 *   CONTACT_TO=where enquiries should land   (defaults to SMTP_USER)
 *   SMTP_HOST / SMTP_PORT                    (default smtp.gmail.com:465)
 *
 * Nothing here imports a web framework: the HTTP layer lives in frontend/.
 */

import nodemailer from "nodemailer";

const HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const PORT = Number(process.env.SMTP_PORT || 465);
const USER = process.env.SMTP_USER || "";

/* Google displays an app password in groups of four. The spaces are there to
   make it readable and are not part of the secret, so people paste them in. */
const PASS = (process.env.SMTP_PASS || "").replace(/\s+/g, "");

export const MAIL_TO = process.env.CONTACT_TO || USER;
export const MAIL_CONFIGURED = Boolean(USER && PASS && MAIL_TO);

let transport = null;

function getTransport() {
  if (!MAIL_CONFIGURED) return null;
  if (!transport) {
    transport = nodemailer.createTransport({
      host: HOST,
      port: PORT,
      secure: PORT === 465, // 465 is implicit TLS; 587 upgrades with STARTTLS
      auth: { user: USER, pass: PASS },
    });
  }
  return transport;
}

/** Checks the credentials against the server without sending anything. */
export async function verifyMail() {
  const t = getTransport();
  if (!t) return { ok: false, reason: "SMTP is not configured" };
  try {
    await t.verify();
    return { ok: true, host: HOST, port: PORT, user: USER, to: MAIL_TO };
  } catch (err) {
    return { ok: false, reason: err?.message || String(err) };
  }
}

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
  );

/**
 * Sends one enquiry from the contact form.
 *
 * The envelope sender stays the authenticated mailbox: Gmail will not let an
 * arbitrary visitor address send on its behalf, and forging one would fail
 * SPF and land the mail in spam. The visitor goes in Reply-To instead, so
 * hitting reply in the inbox answers them directly.
 */
export async function sendContactMessage({ name, email, subject, message }) {
  const t = getTransport();
  if (!t) throw new Error("SMTP is not configured on this deployment.");

  const when = new Date().toISOString();
  const text = `From: ${name} <${email}>\nSubject: ${subject}\nReceived: ${when}\n\n${message}\n`;

  const html = `<div style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;line-height:1.6">
<p style="margin:0 0 16px"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
<p style="margin:0 0 16px;color:#555">${escapeHtml(subject)} · ${escapeHtml(when)}</p>
<pre style="margin:0;white-space:pre-wrap;font:inherit">${escapeHtml(message)}</pre>
</div>`;

  const info = await t.sendMail({
    from: `"Portfolio contact" <${USER}>`,
    to: MAIL_TO,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
    subject: `[portfolio] ${subject}`,
    text,
    html,
  });

  return { id: info.messageId, accepted: info.accepted };
}

/* Admin authentication.
 *
 * One account, set in .env.local:
 *
 *   ADMIN_USERNAME=admin
 *   ADMIN_PASSWORD=<your password>
 *   AUTH_SECRET=<a long random string>
 *
 * Without them the panel falls back to admin / admin123 so `npm run dev` works
 * out of the box. A production build never uses that fallback: with no
 * ADMIN_PASSWORD it refuses every sign-in and every session, because the
 * fallback password and the secret derived from it are public in this repo.
 *
 * The session is a signed token in an httpOnly cookie: "<payload>.<hmac>".
 * Nothing is stored server-side, and the signature is checked with Web Crypto,
 * which works in both the Node and the Edge (middleware) runtimes.
 */

export const SESSION_COOKIE = "portfolio_admin";
const SESSION_HOURS = 12;

export const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const SECRET =
  process.env.AUTH_SECRET || `dev-only-secret::${ADMIN_USERNAME}::${ADMIN_PASSWORD}`;

export const USING_DEFAULT_PASSWORD = !process.env.ADMIN_PASSWORD;

/** True on a production build that was deployed without ADMIN_PASSWORD. */
export const ADMIN_DISABLED = USING_DEFAULT_PASSWORD && process.env.NODE_ENV === "production";

const enc = new TextEncoder();

function b64url(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(str) {
  const pad = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(pad + "=".repeat((4 - (pad.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(SECRET), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

async function sign(payload) {
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload));
  return b64url(new Uint8Array(sig));
}

/** Constant-time string compare, so a wrong password leaks no timing. */
function safeEqual(a, b) {
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i += 1) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export function checkCredentials(username, password) {
  if (ADMIN_DISABLED) return false;
  const u = safeEqual(String(username ?? ""), ADMIN_USERNAME);
  const p = safeEqual(String(password ?? ""), ADMIN_PASSWORD);
  return u && p;
}

export async function createSession(username) {
  const body = { u: username, exp: Date.now() + SESSION_HOURS * 3600 * 1000 };
  const payload = b64url(enc.encode(JSON.stringify(body)));
  return `${payload}.${await sign(payload)}`;
}

/** Returns the session payload, or null when the token is absent, tampered
    with or expired. */
export async function readSession(token) {
  if (ADMIN_DISABLED || !token || typeof token !== "string") return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;

  const expected = await sign(payload);
  if (!safeEqual(signature, expected)) return null;

  try {
    const body = JSON.parse(new TextDecoder().decode(fromB64url(payload)));
    if (!body?.exp || Date.now() > body.exp) return null;
    return body;
  } catch {
    return null;
  }
}

export function sessionCookie(token) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_HOURS * 3600,
  };
}

export function clearedCookie() {
  return { ...sessionCookie(""), maxAge: 0 };
}

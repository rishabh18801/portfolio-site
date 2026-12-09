import { ADMIN_DISABLED, checkCredentials, createSession, USING_DEFAULT_PASSWORD } from "../auth";
import { HttpError, badRequest, tooMany, unauthorized } from "../errors";

export { SESSION_COOKIE, clearedCookie, readSession, sessionCookie, USING_DEFAULT_PASSWORD } from "../auth";

/* A naive per-address throttle. It lives in memory, so it resets when the
   server restarts — enough to make guessing slow, not a lockout system. */
const attempts = new Map();

function throttled(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60 * 1000);
  list.push(now);
  attempts.set(ip, list);
  return list.length > 10;
}

/** Checks the credentials and returns a signed session token. */
export async function signIn({ username, password, ip = "local" }) {
  if (username === undefined || password === undefined) {
    throw badRequest("Send a username and a password.");
  }
  if (ADMIN_DISABLED) {
    throw new HttpError(
      503,
      "The admin panel is switched off on this deployment: set ADMIN_PASSWORD and AUTH_SECRET in its environment variables.",
    );
  }
  if (throttled(ip)) throw tooMany("Too many attempts. Wait fifteen minutes and try again.");
  if (!checkCredentials(username, password)) {
    throw unauthorized("That username and password did not match.");
  }

  return {
    user: String(username),
    token: await createSession(String(username)),
    warning: USING_DEFAULT_PASSWORD
      ? "You are signed in with the fallback password. Set ADMIN_PASSWORD in .env.local."
      : null,
  };
}

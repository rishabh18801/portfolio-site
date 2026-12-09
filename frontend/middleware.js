import { NextResponse } from "next/server";
import { SESSION_COOKIE, readSession } from "@backend/auth";
import { isBlockedAgent } from "@/lib/bots";

/* One gate in front of everything private: the panel pages and every writing
   endpoint. The route handlers check the session again — this only saves the
   round trip and sends a signed-out browser to the login screen. */

/* Asks AI systems not to train on or reuse what they do fetch. Search engines
   ignore it; it is not a substitute for the block below. */
const NO_AI = "noai, noimageai";

function isAdminPath(pathname) {
  return pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin/");
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  /* A self-hosted server's image optimizer (/_next/image) fetches the original
     file from itself with no user agent. Let that through for image files
     only; every scraping tool sends a user agent and is still checked. */
  const ua = request.headers.get("user-agent");
  const optimizerFetch = !ua && /\.(png|jpe?g|webp|avif|gif|svg|ico)$/i.test(pathname);

  if (!optimizerFetch && isBlockedAgent(ua)) {
    return new NextResponse("Automated access to this site is not allowed.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": NO_AI },
    });
  }

  const res = isAdminPath(pathname) ? await adminGate(request) : NextResponse.next();
  res.headers.set("X-Robots-Tag", NO_AI);
  return res;
}

async function adminGate(request) {
  const { pathname, search } = request.nextUrl;

  /* A mirror (CONTENT_ORIGIN set) has no admin of its own: the panel goes to
     the origin, and its write API is closed. */
  const origin = process.env.CONTENT_ORIGIN?.replace(/\/+$/, "");
  if (origin) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: `Content is edited on ${origin}/admin.` },
        { status: 404 },
      );
    }
    return NextResponse.redirect(`${origin}${pathname}${search}`);
  }

  const session = await readSession(request.cookies.get(SESSION_COOKIE)?.value);

  const isLogin = pathname === "/admin/login";
  const isAuthApi =
    pathname === "/api/admin/login" ||
    pathname === "/api/admin/logout" ||
    pathname === "/api/admin/session";

  if (session && isLogin) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  if (session || isLogin || isAuthApi) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Sign in to make this change." }, { status: 401 });
  }

  const to = new URL("/admin/login", request.url);
  to.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(to);
}

export const config = {
  // Every page, file and API route; only Next's own build assets skip it.
  matcher: ["/((?!_next/static|_next/image).*)"],
};

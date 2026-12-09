import { NextResponse } from "next/server";
import { SESSION_COOKIE, readSession } from "@backend/auth";

/* One gate in front of everything private: the panel pages and every writing
   endpoint. The route handlers check the session again — this only saves the
   round trip and sends a signed-out browser to the login screen. */

export async function middleware(request) {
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
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*"],
};

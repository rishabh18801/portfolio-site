import { NextResponse } from "next/server";
import { signIn, sessionCookie } from "@backend/services/auth";
import { clientIp, handler, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

/** POST /api/admin/login — { username, password } → sets the session cookie. */
export const POST = handler(
  async (request) => {
    const body = (await readJson(request)) || {};
    const { token, user, warning } = await signIn({ ...body, ip: clientIp(request) });

    const res = NextResponse.json({ ok: true, user, warning });
    res.cookies.set(sessionCookie(token));
    return res;
  },
  { auth: false },
);

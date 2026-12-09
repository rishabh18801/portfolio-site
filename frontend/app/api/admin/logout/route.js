import { NextResponse } from "next/server";
import { clearedCookie } from "@backend/services/auth";

export const dynamic = "force-dynamic";

/** POST /api/admin/logout — drops the session cookie. */
export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(clearedCookie());
  return res;
}

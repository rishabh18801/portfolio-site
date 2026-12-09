import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import path from "node:path";
import { SESSION_COOKIE, readSession } from "@backend/auth";
import { HttpError } from "@backend/errors";
import { ReadOnlyStoreError } from "@backend/content/store";
import { ValidationError } from "@backend/content/validate";

/* The adapter between Next's request/response objects and the backend, which
   knows nothing about either. Route files stay four or five lines each. */

export function ok(data, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(message, status = 400, extra) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

/** The public directory, which is where uploads are served from. */
export const publicDir = () => path.join(process.cwd(), "public");

export const clientIp = (request) =>
  request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";

export async function currentSession() {
  const jar = await cookies();
  return readSession(jar.get(SESSION_COOKIE)?.value);
}

export async function requireAdmin() {
  const session = await currentSession();
  if (!session) return fail("Sign in to make this change.", 401);
  return null;
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}

/** Maps anything the backend throws onto a status code. */
export function toResponse(err) {
  if (err instanceof ValidationError) {
    return NextResponse.json({ error: err.message, errors: err.errors }, { status: 422 });
  }
  if (err instanceof ReadOnlyStoreError) {
    return NextResponse.json({ error: err.message, readOnly: true }, { status: err.status });
  }
  if (err instanceof HttpError) {
    return NextResponse.json({ error: err.message }, { status: err.status });
  }
  console.error("[api]", err);
  return NextResponse.json({ error: "Something went wrong saving that." }, { status: 500 });
}

/* Wraps a handler: checks the session unless `public`, runs it, and turns the
   value it returns — or the error it throws — into a response. */
export function handler(fn, { auth = true, status = 200 } = {}) {
  return async (request, context) => {
    if (auth) {
      const denied = await requireAdmin();
      if (denied) return denied;
    }
    try {
      const result = await fn(request, context);
      return result instanceof NextResponse ? result : ok(result, status);
    } catch (err) {
      return toResponse(err);
    }
  };
}

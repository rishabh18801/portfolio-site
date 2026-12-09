import { getContent } from "@backend/content/store";
import { handler } from "@/lib/http";

export const dynamic = "force-dynamic";

/** GET /api/content — the published site content, public and read-only. */
export const GET = handler(() => getContent(), { auth: false });

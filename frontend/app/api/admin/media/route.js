import { listMedia } from "@backend/services/media";
import { handler, publicDir } from "@/lib/http";

export const dynamic = "force-dynamic";

/** GET /api/admin/media — everything in /public the panel can pick from. */
export const GET = handler(() => listMedia(publicDir()));

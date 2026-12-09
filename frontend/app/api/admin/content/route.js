import { readAll, replaceAll, resetAll } from "@backend/services/content";
import { handler, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

/** GET — the whole document plus the section registry. */
export const GET = handler(() => readAll());

/** PUT — replace any set of sections in one call. */
export const PUT = handler(async (request) => replaceAll(await readJson(request)));

/** DELETE — throw away every edit and restore the defaults. */
export const DELETE = handler(() => resetAll());

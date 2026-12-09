import { deleteItem, patchItem, readItem, replaceItem } from "@backend/services/content";
import { handler, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

/* /api/admin/sections/:section/:id — one item of a list section.
   :id is the item's own key (project slug, role key, filter key…) or, when the
   section has no key field, its position.

     GET     read it
     PUT     replace it
     PATCH   change only the fields sent, or { op: "move", by: -1 | 1 }
     DELETE  remove it  */

const ref = async (context) => {
  const { section, id } = await context.params;
  return [section, id];
};

export const GET = handler(async (_req, ctx) => readItem(...(await ref(ctx))));

export const PUT = handler(async (req, ctx) => replaceItem(...(await ref(ctx)), await readJson(req)));

export const PATCH = handler(async (req, ctx) => patchItem(...(await ref(ctx)), await readJson(req)));

export const DELETE = handler(async (_req, ctx) => deleteItem(...(await ref(ctx))));

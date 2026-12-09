import {
  addItem,
  patchSection,
  readSection,
  replaceSection,
  resetSection,
} from "@backend/services/content";
import { handler, readJson } from "@/lib/http";

export const dynamic = "force-dynamic";

/* /api/admin/sections/:section
     GET    read the section
     PUT    replace it whole
     PATCH  merge fields (object/map), or { op: "reorder", order: [...] } on a list
     POST   append an item to a list
     DELETE restore this section's defaults  */

const key = async (context) => (await context.params).section;

export const GET = handler(async (_req, ctx) => readSection(await key(ctx)));

export const PUT = handler(async (req, ctx) => replaceSection(await key(ctx), await readJson(req)));

export const PATCH = handler(async (req, ctx) => patchSection(await key(ctx), await readJson(req)));

export const POST = handler(async (req, ctx) => addItem(await key(ctx), await readJson(req)), { status: 201 });

export const DELETE = handler(async (_req, ctx) => resetSection(await key(ctx)));

import { promises as fs } from "node:fs";
import path from "node:path";
import { badRequest, notFound, tooLarge, unsupported } from "../errors";

/* Uploads are served as static files by the frontend, so the caller passes in
   its public directory and this module stays free of any path assumption. */

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "application/pdf": ".pdf",
};
const BROWSABLE = ["uploads", "shots", "logos", "bg", "resume"];

function safeName(original, ext) {
  const base = path
    .basename(String(original || "file"), path.extname(String(original || "")))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "file"}-${Date.now().toString(36)}${ext}`;
}

/** Saves one upload under <publicDir>/uploads and returns the path it serves at. */
export async function saveUpload({ name, type, size, bytes }, publicDir) {
  const ext = ALLOWED[type];
  if (!ext) throw unsupported(`${type || "That file type"} is not allowed — use PNG, JPG, WebP, GIF, SVG or PDF.`);
  if (size > MAX_BYTES) throw tooLarge("Keep uploads under 8 MB.");

  const dir = path.join(publicDir, "uploads");
  await fs.mkdir(dir, { recursive: true });
  const file = safeName(name, ext);
  await fs.writeFile(path.join(dir, file), bytes);

  return { ok: true, src: `/uploads/${file}`, size, type };
}

export async function deleteUpload(src, publicDir) {
  if (!String(src).startsWith("/uploads/")) throw badRequest("Only files under /uploads can be deleted here.");

  const dir = path.join(publicDir, "uploads");
  const target = path.join(dir, path.basename(src));
  if (path.dirname(target) !== dir) throw badRequest("That path is not allowed.");

  try {
    await fs.unlink(target);
  } catch (err) {
    if (err.code === "ENOENT") throw notFound("That file is already gone.");
    throw err;
  }
  return { ok: true, deleted: src };
}

async function walk(publicDir, rel, depth = 0) {
  let entries;
  try {
    entries = await fs.readdir(path.join(publicDir, rel), { withFileTypes: true });
  } catch {
    return [];
  }
  const out = [];
  for (const entry of entries) {
    const childRel = path.posix.join(rel, entry.name);
    if (entry.isDirectory()) {
      if (depth < 2) out.push(...(await walk(publicDir, childRel, depth + 1)));
    } else if (/\.(png|jpe?g|webp|gif|svg|pdf)$/i.test(entry.name)) {
      out.push(`/${childRel}`);
    }
  }
  return out;
}

/** Everything in the public directory the panel can pick from. */
export async function listMedia(publicDir) {
  const groups = {};
  for (const root of BROWSABLE) groups[root] = (await walk(publicDir, root)).sort();
  return { groups, total: Object.values(groups).reduce((n, g) => n + g.length, 0) };
}

import { constants as fsConstants, promises as fs } from "node:fs";
import path from "node:path";
import { freshDefaults } from "./defaults";
import { SECTIONS } from "./schema";

/* The store is a single JSON document on disk. It holds only the sections that
   have been edited; anything missing falls back to the shipped defaults, so a
   deleted or corrupt file costs nothing but the edits. */

/* Commands run from frontend/, so the default store sits one level up in
   backend/storage. Set CONTENT_DIR to put it anywhere else — on a server that
   is usually a path on a persistent volume. */
const DATA_DIR = process.env.CONTENT_DIR
  ? path.resolve(process.env.CONTENT_DIR)
  : path.join(process.cwd(), "..", "backend", "storage");
const FILE = path.join(DATA_DIR, "portfolio.json");
const BACKUP_DIR = path.join(DATA_DIR, "backups");

let cache = null; // { mtimeMs, overrides }
let writeChain = Promise.resolve(); // serialises writes within this process

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/* Section-aware merge: objects and maps merge key by key, lists and scalars are
   replaced whole (a list that was edited is authoritative — otherwise deleting
   the last project would silently bring the default one back). */
function mergeContent(defaults, overrides) {
  const out = { ...defaults };
  if (!isPlainObject(overrides)) return out;

  for (const [key, value] of Object.entries(overrides)) {
    const section = SECTIONS[key];
    if (!section) {
      if (key === "version" || key === "updatedAt") out[key] = value;
      continue;
    }
    if (section.kind === "object" && isPlainObject(value) && isPlainObject(defaults[key])) {
      out[key] = { ...defaults[key], ...value };
    } else {
      out[key] = value;
    }
  }
  return out;
}

async function readOverrides() {
  let stat;
  try {
    stat = await fs.stat(FILE);
  } catch {
    cache = null;
    return {};
  }
  if (cache && cache.mtimeMs === stat.mtimeMs) return cache.overrides;

  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw);
    const overrides = isPlainObject(parsed) ? parsed : {};
    cache = { mtimeMs: stat.mtimeMs, overrides };
    return overrides;
  } catch (err) {
    // A broken file must never take the site down.
    console.error("[content] could not read the store, serving defaults:", err.message);
    return {};
  }
}

/* CONTENT_ORIGIN makes this deployment a read-only mirror of another one
   (e.g. Vercel mirroring Render): content comes from <origin>/api/content
   instead of the local file. A short in-memory cache spares the origin, and
   when it cannot be reached the last copy, or the local content, is served. */
const CONTENT_ORIGIN = process.env.CONTENT_ORIGIN?.replace(/\/+$/, "") || null;
const REMOTE_TTL_MS = 30 * 1000;
let remote = null; // { at, content }

async function readRemote() {
  if (remote && Date.now() - remote.at < REMOTE_TTL_MS) return remote.content;
  try {
    const res = await fetch(`${CONTENT_ORIGIN}/api/content`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const content = await res.json();
    if (!isPlainObject(content)) throw new Error("not a content document");
    remote = { at: Date.now(), content };
    return content;
  } catch (err) {
    console.error(`[content] could not read ${CONTENT_ORIGIN}, serving the last copy:`, err.message);
    return remote?.content ?? null;
  }
}

/** The whole site content: defaults with every saved edit applied. */
export async function getContent() {
  if (CONTENT_ORIGIN) {
    const mirrored = await readRemote();
    if (mirrored) return mergeContent(freshDefaults(), mirrored);
  }
  const overrides = await readOverrides();
  return mergeContent(freshDefaults(), overrides);
}

/** One section, defaults included. */
export async function getSectionData(key) {
  const content = await getContent();
  return content[key];
}

/* Vercel and the like serve from a read-only filesystem. Without this the
   panel's save surfaces as a bare 500; with it the caller gets a sentence that
   says what is actually going on. */
const READ_ONLY_CODES = new Set(["EROFS", "EACCES", "EPERM"]);

export class ReadOnlyStoreError extends Error {
  constructor(cause) {
    super(
      "This deployment serves content read-only, so the change was not saved. " +
        "Edit on the instance that has the content disk mounted.",
    );
    this.name = "ReadOnlyStoreError";
    this.status = 409;
    this.cause = cause;
  }
}

async function writeOverrides(overrides) {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    if (READ_ONLY_CODES.has(err.code)) throw new ReadOnlyStoreError(err);
    throw err;
  }
  const payload = { ...overrides, version: 1, updatedAt: new Date().toISOString() };
  const body = `${JSON.stringify(payload, null, 2)}\n`;
  const tmp = `${FILE}.${process.pid}.${Date.now()}.tmp`;
  try {
    await fs.writeFile(tmp, body, "utf8");
    await fs.rename(tmp, FILE); // atomic: a reader never sees half a document
  } catch (err) {
    if (READ_ONLY_CODES.has(err.code)) throw new ReadOnlyStoreError(err);
    throw err;
  }
  cache = null;
  return payload;
}

async function backup() {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    await fs.mkdir(BACKUP_DIR, { recursive: true });
    const name = `portfolio-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    await fs.writeFile(path.join(BACKUP_DIR, name), raw, "utf8");
    await pruneBackups();
  } catch {
    /* nothing saved yet — nothing to back up */
  }
}

async function pruneBackups(keep = 20) {
  try {
    const files = (await fs.readdir(BACKUP_DIR)).filter((f) => f.endsWith(".json")).sort();
    for (const stale of files.slice(0, Math.max(0, files.length - keep))) {
      await fs.unlink(path.join(BACKUP_DIR, stale)).catch(() => {});
    }
  } catch {
    /* no backup directory yet */
  }
}

/* Every mutation runs through here: read, transform, back up, write — one at a
   time, so two requests saving at once cannot lose each other's work. */
export function mutate(fn) {
  const run = writeChain.then(async () => {
    const overrides = await readOverrides();
    const current = mergeContent(freshDefaults(), overrides);
    const result = await fn(current, overrides);
    const next = result?.overrides ?? result;
    await backup();
    const saved = await writeOverrides(next);
    return { saved, value: result?.value };
  });
  // keep the chain alive even when this mutation fails
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

/** Drop every edit for one section, or for the whole site. */
export async function reset(sectionKey) {
  return mutate((_content, overrides) => {
    if (!sectionKey) return { overrides: {}, value: null };
    const next = { ...overrides };
    delete next[sectionKey];
    return { overrides: next, value: null };
  });
}

export async function storeStatus() {
  const overrides = await readOverrides();
  const edited = Object.keys(overrides).filter((k) => SECTIONS[k]);
  let exists = true;
  try {
    await fs.stat(FILE);
  } catch {
    exists = false;
  }
  let writable = true;
  try {
    await fs.access(DATA_DIR, fsConstants.W_OK);
  } catch {
    writable = false;
  }

  return { file: FILE, exists, edited, writable, updatedAt: overrides.updatedAt ?? null };
}

export { FILE as CONTENT_FILE, DATA_DIR as CONTENT_DIR };

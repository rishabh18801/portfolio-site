import { getContent, mutate, reset, storeStatus } from "../content/store";
import { SECTIONS, SECTION_KEYS, findIndex, getSection } from "../content/schema";
import { assertUniqueId, normalizeItem, normalizeSection } from "../content/validate";
import { badRequest, notFound } from "../errors";

/* Every content operation the API offers, as plain functions over the store.
   They take and return data, and throw HttpError or ValidationError — nothing
   here knows what an HTTP request is. */

function sectionOrThrow(key) {
  const section = getSection(key);
  if (!section) throw notFound(`There is no section called "${key}".`);
  return section;
}

async function listOrThrow(key) {
  const section = sectionOrThrow(key);
  if (section.kind !== "list") throw badRequest(`${section.label} has no items to address.`);
  const content = await getContent();
  return { section, list: Array.isArray(content[key]) ? content[key] : [] };
}

const save = (key, value) => mutate((_c, overrides) => ({ overrides: { ...overrides, [key]: value } }));

/* ---------- whole document ---------- */

export async function readAll() {
  return { content: await getContent(), sections: SECTIONS, store: await storeStatus() };
}

export async function replaceAll(body) {
  if (!body || typeof body !== "object") throw badRequest("Send the content as a JSON object.");

  const next = {};
  for (const key of SECTION_KEYS) {
    if (Object.prototype.hasOwnProperty.call(body, key)) next[key] = normalizeSection(key, body[key]);
  }
  if (!Object.keys(next).length) throw badRequest("No known section was included.");

  await mutate((_c, overrides) => ({ overrides: { ...overrides, ...next } }));
  return { ok: true, saved: Object.keys(next), content: await getContent() };
}

export async function resetAll() {
  await reset();
  return { ok: true, reset: "all", content: await getContent() };
}

/* ---------- one section ---------- */

export async function readSection(key) {
  const section = sectionOrThrow(key);
  const content = await getContent();
  return { section: key, schema: section, data: content[key] };
}

export async function replaceSection(key, body) {
  sectionOrThrow(key);
  if (body === undefined) throw badRequest("Send the section as JSON.");
  const value = normalizeSection(key, body);
  await save(key, value);
  return { ok: true, section: key, data: value };
}

export async function patchSection(key, body) {
  const section = sectionOrThrow(key);
  if (!body || typeof body !== "object") throw badRequest("Send the change as a JSON object.");

  const content = await getContent();
  const data = content[key];
  let value;

  if (body.op === "reorder") {
    if (section.kind !== "list") throw badRequest("Only a list section can be reordered.");
    if (!Array.isArray(body.order)) throw badRequest("Send the new order as an array of ids.");
    const pick = (ref) =>
      section.idKey ? data.find((item) => String(item?.[section.idKey]) === String(ref)) : data[Number(ref)];
    const moved = body.order.map(pick).filter(Boolean);
    value = [...moved, ...data.filter((item) => !moved.includes(item))];
  } else if (section.kind === "map") {
    value = normalizeSection(key, { ...data, ...body });
  } else if (section.kind === "object") {
    value = normalizeItem(key, body, { partial: true, existing: data });
  } else {
    throw badRequest("Use PUT to replace a list, or POST to add to it.");
  }

  await save(key, value);
  return { ok: true, section: key, data: value };
}

export async function resetSection(key) {
  sectionOrThrow(key);
  await reset(key);
  const content = await getContent();
  return { ok: true, section: key, reset: true, data: content[key] };
}

/* ---------- items in a list section ---------- */

export async function addItem(key, body) {
  const { section, list } = await listOrThrow(key);
  if (body === undefined) throw badRequest("Send the new item as JSON.");

  const item = normalizeItem(key, body);
  if (section.idKey) assertUniqueId(key, list, item[section.idKey]);

  const position = Number.isInteger(body?.__position) ? body.__position : list.length;
  const next = [...list];
  next.splice(Math.max(0, Math.min(position, next.length)), 0, item);

  await save(key, next);
  return { ok: true, section: key, item, data: next };
}

async function locate(key, id) {
  const { section, list } = await listOrThrow(key);
  const index = findIndex(key, list, id);
  if (index === -1) throw notFound(`Nothing in ${section.label} matches "${id}".`);
  return { section, list, index, item: list[index] };
}

export async function readItem(key, id) {
  const { index, item } = await locate(key, id);
  return { section: key, index, data: item };
}

export async function replaceItem(key, id, body) {
  const { section, list, index } = await locate(key, id);
  if (body === undefined) throw badRequest("Send the item as JSON.");

  const item = normalizeItem(key, body);
  if (section.idKey) assertUniqueId(key, list, item[section.idKey], index);

  const next = [...list];
  next[index] = item;
  await save(key, next);
  return { ok: true, section: key, data: item };
}

export async function patchItem(key, id, body) {
  const { section, list, index, item: existing } = await locate(key, id);
  if (!body || typeof body !== "object") throw badRequest("Send the change as a JSON object.");

  const next = [...list];

  if (body.op === "move") {
    const by = Number(body.by);
    if (!Number.isInteger(by) || by === 0) throw badRequest("Move by a whole number of places, up or down.");
    const target = Math.max(0, Math.min(next.length - 1, index + by));
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    await save(key, next);
    return { ok: true, section: key, from: index, to: target, data: next };
  }

  const item = normalizeItem(key, body, { partial: true, existing });
  if (section.idKey) assertUniqueId(key, list, item[section.idKey], index);
  next[index] = item;
  await save(key, next);
  return { ok: true, section: key, data: item };
}

export async function deleteItem(key, id) {
  const { list, index, item } = await locate(key, id);
  const next = list.filter((_x, i) => i !== index);
  await save(key, next);
  return { ok: true, section: key, deleted: item, data: next };
}

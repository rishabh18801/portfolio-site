import { SECTIONS } from "./schema";

/* Everything that arrives from the panel or from curl is shaped here before it
   reaches the store: unknown keys are dropped, types are coerced, required
   fields are enforced. The error carries a field list the panel can show. */

export class ValidationError extends Error {
  constructor(errors) {
    super(errors[0]?.message || "The submission is not valid.");
    this.name = "ValidationError";
    this.errors = errors;
  }
}

const URL_RE = /^(https?:\/\/|\/|mailto:|tel:)/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v) {
  return typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim();
}

function coerceField(field, raw, errors, where) {
  const at = where ? `${where}.${field.name}` : field.name;
  const fail = (message) => errors.push({ field: at, message });

  switch (field.type) {
    case "number": {
      if (raw === "" || raw == null) return undefined;
      const n = Number(raw);
      if (!Number.isFinite(n)) {
        fail(`${field.label} must be a number.`);
        return undefined;
      }
      if (field.min != null && n < field.min) return field.min;
      if (field.max != null && n > field.max) return field.max;
      return n;
    }
    case "bool":
      return raw === true || raw === "true" || raw === "on" || raw === 1;
    case "strings": {
      const list = Array.isArray(raw) ? raw : str(raw) ? str(raw).split("\n") : [];
      return list.map(str).filter(Boolean);
    }
    case "pairs": {
      if (!Array.isArray(raw)) return [];
      return raw
        .map((pair) => (Array.isArray(pair) ? [str(pair[0]), str(pair[1])] : null))
        .filter((pair) => pair && (pair[0] || pair[1]));
    }
    case "objects": {
      if (!Array.isArray(raw)) return [];
      return raw.map((row, i) => coerceRecord(field.fields, row, errors, `${at}[${i}]`));
    }
    case "email": {
      const v = str(raw);
      if (v && !EMAIL_RE.test(v)) fail(`${field.label} is not a valid email address.`);
      return v;
    }
    case "url": {
      const v = str(raw);
      if (v && !URL_RE.test(v)) fail(`${field.label} must start with http(s)://, / or mailto:.`);
      return v;
    }
    default:
      return str(raw);
  }
}

function coerceRecord(fields, raw, errors, where) {
  const input = raw && typeof raw === "object" ? raw : {};
  const out = {};
  for (const field of fields) {
    const has = Object.prototype.hasOwnProperty.call(input, field.name);
    const value = coerceField(field, has ? input[field.name] : undefined, errors, where);
    if (value === undefined || value === "") {
      if (field.required && !field.generated) {
        errors.push({ field: where ? `${where}.${field.name}` : field.name, message: `${field.label} is required.` });
      }
      // keep empty strings for optional text so a field can be cleared
      if (field.type !== "number" && value !== undefined) out[field.name] = value;
      continue;
    }
    out[field.name] = value;
  }
  return out;
}

function slug(value, fallback) {
  const s = str(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || fallback;
}

/** Shape one item of a list section (or a whole object section). */
export function normalizeItem(sectionKey, raw, { partial = false, existing = null } = {}) {
  const section = SECTIONS[sectionKey];
  if (!section) throw new ValidationError([{ field: "section", message: `Unknown section "${sectionKey}".` }]);

  if (section.primitive === "string") {
    const v = str(raw?.value ?? raw);
    if (!v) throw new ValidationError([{ field: "value", message: "A value is required." }]);
    return v;
  }

  const input = partial && existing ? { ...existing, ...(raw || {}) } : raw;
  const errors = [];
  const out = coerceRecord(section.fields || [], input, errors, "");

  // ids: keep the one given, otherwise derive a stable one
  const idKey = section.idKey;
  if (idKey && !out[idKey]) {
    const field = (section.fields || []).find((f) => f.name === idKey);
    if (field?.generated || !field?.required) {
      const basis = out[section.titleKey] || `${sectionKey}`;
      out[idKey] = slug(basis, `${sectionKey}-${Date.now().toString(36)}`);
    }
  }

  if (errors.length) throw new ValidationError(errors);
  return out;
}

/** Shape a whole section payload (list, object, map or scalar). */
export function normalizeSection(sectionKey, raw) {
  const section = SECTIONS[sectionKey];
  if (!section) throw new ValidationError([{ field: "section", message: `Unknown section "${sectionKey}".` }]);

  switch (section.kind) {
    case "list": {
      const list = Array.isArray(raw) ? raw : raw?.items;
      if (!Array.isArray(list)) {
        throw new ValidationError([{ field: sectionKey, message: `${section.label} must be a list.` }]);
      }
      return list.map((item) => normalizeItem(sectionKey, item));
    }
    case "object":
      return normalizeItem(sectionKey, raw);
    case "map": {
      if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        throw new ValidationError([{ field: sectionKey, message: `${section.label} must be an object.` }]);
      }
      const out = {};
      for (const [k, v] of Object.entries(raw)) {
        const key = str(k);
        if (key) out[key] = str(v);
      }
      return out;
    }
    case "scalar":
      return str(raw?.value ?? raw);
    default:
      return raw;
  }
}

/** Guard against two projects claiming the same slug. */
export function assertUniqueId(sectionKey, list, value, skipIndex = -1) {
  const section = SECTIONS[sectionKey];
  const idKey = section?.idKey;
  if (!idKey || value == null) return;
  const clash = list.some((item, i) => i !== skipIndex && item && String(item[idKey]) === String(value));
  if (clash) {
    throw new ValidationError([{ field: idKey, message: `"${value}" is already used in ${section.label}.` }]);
  }
}

"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "./api";
import { Field, Label, SmallButton, inputClass, useUnsavedGuard } from "./Fields";

/* One editor for every section. What it draws comes from the section's schema:
   a single form for an object, an add / edit / reorder / delete list for a
   list, free key-value rows for a map, one box for a scalar. */

function Banner({ state }) {
  if (!state) return null;
  const tone =
    state.kind === "error"
      ? "border-red-200 bg-red-50 text-red-700"
      : "border-signal/30 bg-signalSoft text-signal";
  return (
    <div className={`rounded-lg border px-3.5 py-2.5 font-ui text-[13px] ${tone}`}>
      <p className="font-semibold">{state.message}</p>
      {state.errors?.length ? (
        <ul className="mt-1 list-disc pl-5">
          {state.errors.map((e, i) => (
            <li key={i}>
              <span className="font-mono text-[11.5px]">{e.field}</span> — {e.message}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Toolbar({ children }) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}

/* ---------------- list section ---------------- */
function ListEditor({ sectionKey, schema, data, reload, notify }) {
  const [openId, setOpenId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [adding, setAdding] = useState(false);
  const [busy, setBusy] = useState(false);

  const idKey = schema.idKey;
  const refOf = (item, i) => (idKey && item?.[idKey] != null ? String(item[idKey]) : String(i));
  const titleOf = (item, i) =>
    schema.primitive === "string" ? String(item) : item?.[schema.titleKey] || refOf(item, i);

  const blank = useMemo(() => {
    if (schema.primitive === "string") return "";
    const out = {};
    for (const f of schema.fields || []) out[f.name] = f.type === "strings" || f.type === "pairs" || f.type === "objects" ? [] : "";
    return out;
  }, [schema]);

  async function run(fn, message) {
    setBusy(true);
    try {
      await fn();
      await reload();
      notify({ kind: "ok", message });
      return true;
    } catch (err) {
      notify({ kind: "error", message: err.message, errors: err.errors });
      return false;
    } finally {
      setBusy(false);
    }
  }

  function startEdit(item, i) {
    const ref = refOf(item, i);
    if (openId === ref) {
      setOpenId(null);
      setDraft(null);
      return;
    }
    setAdding(false);
    setOpenId(ref);
    setDraft(schema.primitive === "string" ? { value: item } : { ...item });
  }

  const save = (ref) =>
    run(
      () => api.saveItem(sectionKey, ref, schema.primitive === "string" ? { value: draft.value } : draft),
      "Saved.",
    ).then((good) => {
      if (good) {
        setOpenId(null);
        setDraft(null);
      }
    });

  const add = () =>
    run(
      () => api.addItem(sectionKey, schema.primitive === "string" ? { value: draft.value } : draft),
      "Added.",
    ).then((good) => {
      if (good) {
        setAdding(false);
        setDraft(null);
      }
    });

  function remove(item, i) {
    const name = titleOf(item, i);
    if (!window.confirm(`Delete "${name}"? This cannot be undone from the panel.`)) return;
    run(() => api.deleteItem(sectionKey, refOf(item, i)), `Deleted "${name}".`).then(() => {
      setOpenId(null);
      setDraft(null);
    });
  }

  const form = (onSubmit, submitLabel) => (
    <div className="grid gap-3.5 border-t border-line bg-white px-4 py-4">
      {schema.primitive === "string" ? (
        <label className="block">
          <Label required>Value</Label>
          <input
            className={inputClass}
            value={draft?.value ?? ""}
            onChange={(e) => setDraft({ value: e.target.value })}
          />
        </label>
      ) : (
        (schema.fields || []).map((field) => (
          <Field
            key={field.name}
            field={field}
            value={draft?.[field.name]}
            onChange={(v) => setDraft((d) => ({ ...d, [field.name]: v }))}
          />
        ))
      )}
      <Toolbar>
        <button
          type="button"
          disabled={busy}
          onClick={onSubmit}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90 disabled:opacity-60"
        >
          {busy ? "Saving…" : submitLabel}
        </button>
        <SmallButton
          onClick={() => {
            setOpenId(null);
            setAdding(false);
            setDraft(null);
          }}
        >
          Cancel
        </SmallButton>
      </Toolbar>
    </div>
  );

  return (
    <div className="grid gap-3">
      <Toolbar>
        <button
          type="button"
          onClick={() => {
            setAdding(true);
            setOpenId(null);
            setDraft(schema.primitive === "string" ? { value: "" } : { ...blank });
          }}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90"
        >
          + New {schema.label.replace(/s$/, "").toLowerCase()}
        </button>
        <span className="font-mono text-[12px] text-muted">
          {data.length} item{data.length === 1 ? "" : "s"}
        </span>
      </Toolbar>

      {adding ? (
        <div className="overflow-hidden rounded-xl border border-accent/40 bg-accentSoft/40">
          <p className="px-4 py-2.5 font-ui text-[13px] font-semibold text-accent">New entry</p>
          {form(add, "Add")}
        </div>
      ) : null}

      <ul className="grid gap-2">
        {data.map((item, i) => {
          const ref = refOf(item, i);
          const open = openId === ref;
          return (
            <li key={ref} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex flex-wrap items-center gap-2 px-4 py-3">
                <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                <button
                  type="button"
                  onClick={() => startEdit(item, i)}
                  className="flex-1 text-left font-ui text-[14px] font-semibold text-ink hover:text-accent"
                >
                  {titleOf(item, i)}
                  {schema.subtitleKey && item?.[schema.subtitleKey] ? (
                    <span className="ml-2 font-normal text-muted">{item[schema.subtitleKey]}</span>
                  ) : null}
                </button>
                <SmallButton
                  disabled={i === 0 || busy}
                  title="Move up"
                  onClick={() => run(() => api.moveItem(sectionKey, ref, -1), "Moved up.")}
                >
                  ↑
                </SmallButton>
                <SmallButton
                  disabled={i === data.length - 1 || busy}
                  title="Move down"
                  onClick={() => run(() => api.moveItem(sectionKey, ref, 1), "Moved down.")}
                >
                  ↓
                </SmallButton>
                <SmallButton onClick={() => startEdit(item, i)}>{open ? "Close" : "Edit"}</SmallButton>
                <SmallButton tone="danger" disabled={busy} onClick={() => remove(item, i)}>
                  Delete
                </SmallButton>
              </div>
              {open ? form(() => save(ref), "Save changes") : null}
            </li>
          );
        })}
      </ul>

      {!data.length ? (
        <p className="rounded-xl border border-dashed border-line bg-white px-4 py-6 text-center font-ui text-[13.5px] text-muted">
          Nothing here yet.
        </p>
      ) : null}
    </div>
  );
}

/* ---------------- object section ---------------- */
function ObjectEditor({ sectionKey, schema, data, reload, notify, options }) {
  const [draft, setDraft] = useState(data);
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(data);
  useUnsavedGuard(dirty);

  async function save() {
    setBusy(true);
    try {
      await api.saveSection(sectionKey, draft);
      await reload();
      notify({ kind: "ok", message: "Saved." });
    } catch (err) {
      notify({ kind: "error", message: err.message, errors: err.errors });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-4 rounded-xl border border-line bg-white p-5">
      {(schema.fields || []).map((field) => (
        <Field
          key={field.name}
          field={field}
          value={draft?.[field.name]}
          options={options}
          onChange={(v) => setDraft((d) => ({ ...d, [field.name]: v }))}
        />
      ))}
      <Toolbar>
        <button
          type="button"
          disabled={busy || !dirty}
          onClick={save}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90 disabled:opacity-50"
        >
          {busy ? "Saving…" : dirty ? "Save changes" : "Saved"}
        </button>
        {dirty ? <SmallButton onClick={() => setDraft(data)}>Discard</SmallButton> : null}
      </Toolbar>
    </div>
  );
}

/* ---------------- map section ---------------- */
function MapEditor({ sectionKey, data, reload, notify }) {
  const [rows, setRows] = useState(() => Object.entries(data || {}));
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    try {
      const out = {};
      for (const [k, v] of rows) if (String(k).trim()) out[String(k).trim()] = v;
      await api.saveSection(sectionKey, out);
      await reload();
      notify({ kind: "ok", message: "Saved." });
    } catch (err) {
      notify({ kind: "error", message: err.message, errors: err.errors });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3 rounded-xl border border-line bg-white p-5">
      {rows.map(([k, v], i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            className={`${inputClass} max-w-[200px] font-mono text-[13px]`}
            value={k}
            placeholder="key"
            onChange={(e) => setRows(rows.map((r, n) => (n === i ? [e.target.value, r[1]] : r)))}
          />
          <input
            className={inputClass}
            value={v ?? ""}
            placeholder="https://…  (leave empty to mark it private)"
            onChange={(e) => setRows(rows.map((r, n) => (n === i ? [r[0], e.target.value] : r)))}
          />
          <SmallButton tone="danger" onClick={() => setRows(rows.filter((_, n) => n !== i))}>
            ✕
          </SmallButton>
        </div>
      ))}
      <Toolbar>
        <SmallButton onClick={() => setRows([...rows, ["", ""]])}>+ Add link</SmallButton>
        <button
          type="button"
          disabled={busy}
          onClick={save}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90 disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save changes"}
        </button>
      </Toolbar>
    </div>
  );
}

/* ---------------- scalar section ---------------- */
function ScalarEditor({ sectionKey, schema, data, reload, notify }) {
  const [value, setValue] = useState(data ?? "");
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    try {
      await api.saveSection(sectionKey, { value });
      await reload();
      notify({ kind: "ok", message: "Saved." });
    } catch (err) {
      notify({ kind: "error", message: err.message, errors: err.errors });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3 rounded-xl border border-line bg-white p-5">
      <label className="block">
        <Label>{schema.label}</Label>
        <input className={inputClass} value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
      <Toolbar>
        <button
          type="button"
          disabled={busy || value === data}
          onClick={save}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90 disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save changes"}
        </button>
      </Toolbar>
    </div>
  );
}

/* ---------------- raw JSON fallback ---------------- */
function JsonEditor({ sectionKey, data, reload, notify }) {
  const [text, setText] = useState(() => JSON.stringify(data, null, 2));
  const [busy, setBusy] = useState(false);

  async function save() {
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (err) {
      notify({ kind: "error", message: `That is not valid JSON: ${err.message}` });
      return;
    }
    setBusy(true);
    try {
      await api.saveSection(sectionKey, parsed);
      await reload();
      notify({ kind: "ok", message: "Saved." });
    } catch (err) {
      notify({ kind: "error", message: err.message, errors: err.errors });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-3 rounded-xl border border-line bg-white p-5">
      <textarea
        rows={22}
        spellCheck={false}
        className={`${inputClass} font-mono text-[12.5px] leading-relaxed`}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Toolbar>
        <button
          type="button"
          disabled={busy}
          onClick={save}
          className="rounded-lg bg-accent px-3.5 py-2 font-ui text-[13px] font-semibold text-white hover:bg-accent/90 disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save JSON"}
        </button>
        <SmallButton onClick={() => setText(JSON.stringify(data, null, 2))}>Revert</SmallButton>
      </Toolbar>
    </div>
  );
}

/* ---------------- the section screen ---------------- */
export default function SectionEditor({ sectionKey, schema, initial, options }) {
  const router = useRouter();
  const [data, setData] = useState(initial);
  const [state, setState] = useState(null);
  const [raw, setRaw] = useState(false);

  const reload = useCallback(async () => {
    const res = await api.section(sectionKey);
    setData(res.data);
    router.refresh(); // so the live site picks the change up straight away
  }, [sectionKey, router]);

  const notify = useCallback((next) => {
    setState(next);
    if (next?.kind === "ok") setTimeout(() => setState(null), 2600);
  }, []);

  async function restore() {
    if (!window.confirm(`Put ${schema.label} back to the content the site shipped with?`)) return;
    try {
      await api.resetSection(sectionKey);
      await reload();
      notify({ kind: "ok", message: "Defaults restored." });
    } catch (err) {
      notify({ kind: "error", message: err.message });
    }
  }

  const common = { sectionKey, schema, data, reload, notify, options };

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-[26px] font-extrabold tracking-tight text-ink">{schema.label}</h1>
          <p className="mt-1 font-ui text-[13.5px] text-muted">{schema.blurb}</p>
        </div>
        <Toolbar>
          <SmallButton onClick={() => setRaw((v) => !v)}>{raw ? "Form editor" : "Edit as JSON"}</SmallButton>
          <SmallButton tone="danger" onClick={restore}>
            Restore defaults
          </SmallButton>
        </Toolbar>
      </div>

      <Banner state={state} />

      {raw ? (
        <JsonEditor {...common} />
      ) : schema.kind === "list" ? (
        <ListEditor key={JSON.stringify(data)} {...common} />
      ) : schema.kind === "object" ? (
        <ObjectEditor key={JSON.stringify(data)} {...common} />
      ) : schema.kind === "map" ? (
        <MapEditor key={JSON.stringify(data)} {...common} />
      ) : (
        <ScalarEditor key={JSON.stringify(data)} {...common} />
      )}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { api } from "./api";

/* Every input the panel needs, driven by the field descriptors in
   lib/content/schema.js. One component per type, all controlled. */

export const inputClass =
  "w-full rounded-lg border border-line bg-white px-3 py-2 font-ui text-[14px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15";

export function Label({ children, hint, required }) {
  return (
    <span className="mb-1.5 flex items-baseline gap-2">
      <span className="font-ui text-[12px] font-semibold uppercase tracking-[0.07em] text-ink2">
        {children}
        {required ? <span className="ml-1 text-accent">*</span> : null}
      </span>
      {hint ? <span className="font-ui text-[11.5px] text-muted">{hint}</span> : null}
    </span>
  );
}

export function SmallButton({ children, tone = "plain", ...rest }) {
  const tones = {
    plain: "border-line bg-white text-ink2 hover:border-accent/50 hover:text-accent",
    accent: "border-accent bg-accent text-white hover:bg-accent/90",
    danger: "border-red-200 bg-red-50 text-red-700 hover:border-red-400",
  };
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-ui text-[12.5px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---------- string list ---------- */
function StringList({ value, onChange, long }) {
  const list = Array.isArray(value) ? value : [];
  const set = (i, v) => onChange(list.map((x, n) => (n === i ? v : x)));

  return (
    <div className="grid gap-2">
      {list.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="mt-2.5 w-5 shrink-0 text-right font-mono text-[11px] text-muted">{i + 1}</span>
          {long ? (
            <textarea rows={2} className={inputClass} value={item} onChange={(e) => set(i, e.target.value)} />
          ) : (
            <input className={inputClass} value={item} onChange={(e) => set(i, e.target.value)} />
          )}
          <div className="flex shrink-0 gap-1">
            <SmallButton
              title="Move up"
              disabled={i === 0}
              onClick={() => {
                const next = [...list];
                [next[i - 1], next[i]] = [next[i], next[i - 1]];
                onChange(next);
              }}
            >
              ↑
            </SmallButton>
            <SmallButton
              title="Move down"
              disabled={i === list.length - 1}
              onClick={() => {
                const next = [...list];
                [next[i + 1], next[i]] = [next[i], next[i + 1]];
                onChange(next);
              }}
            >
              ↓
            </SmallButton>
            <SmallButton tone="danger" title="Remove" onClick={() => onChange(list.filter((_, n) => n !== i))}>
              ✕
            </SmallButton>
          </div>
        </div>
      ))}
      <div>
        <SmallButton onClick={() => onChange([...list, ""])}>+ Add</SmallButton>
      </div>
    </div>
  );
}

/* ---------- key / value pairs ---------- */
function PairList({ value, onChange }) {
  const list = Array.isArray(value) ? value : [];
  const set = (i, j, v) => onChange(list.map((p, n) => (n === i ? (j === 0 ? [v, p[1]] : [p[0], v]) : p)));

  return (
    <div className="grid gap-2">
      {list.map((pair, i) => (
        <div key={i} className="flex items-start gap-2">
          <input
            className={`${inputClass} max-w-[180px]`}
            placeholder="Label"
            value={pair?.[0] ?? ""}
            onChange={(e) => set(i, 0, e.target.value)}
          />
          <input
            className={inputClass}
            placeholder="Value"
            value={pair?.[1] ?? ""}
            onChange={(e) => set(i, 1, e.target.value)}
          />
          <SmallButton tone="danger" onClick={() => onChange(list.filter((_, n) => n !== i))}>
            ✕
          </SmallButton>
        </div>
      ))}
      <div>
        <SmallButton onClick={() => onChange([...list, ["", ""]])}>+ Add row</SmallButton>
      </div>
    </div>
  );
}

/* ---------- image / file picker ---------- */
function MediaField({ value, onChange, accept }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [library, setLibrary] = useState(null);
  const fileRef = useRef(null);
  const isPdf = typeof value === "string" && value.toLowerCase().endsWith(".pdf");

  async function upload(file) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const res = await api.upload(file);
      onChange(res.src);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function openLibrary() {
    if (library) return setLibrary(null);
    try {
      const res = await api.media();
      setLibrary(res.groups);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <input
          className={inputClass}
          value={value ?? ""}
          placeholder="/uploads/example.png"
          onChange={(e) => onChange(e.target.value)}
        />
        <SmallButton onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? "Uploading…" : "Upload"}
        </SmallButton>
        <SmallButton onClick={openLibrary}>{library ? "Close" : "Browse"}</SmallButton>
        <input
          ref={fileRef}
          type="file"
          accept={accept || "image/*"}
          className="hidden"
          onChange={(e) => upload(e.target.files?.[0])}
        />
      </div>

      {error ? <p className="font-ui text-[12.5px] text-red-600">{error}</p> : null}

      {value && !isPdf ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={value}
          alt=""
          className="h-20 w-auto max-w-[200px] rounded-lg border border-line bg-surface object-contain p-1"
        />
      ) : null}

      {library ? (
        <div className="max-h-64 overflow-y-auto rounded-lg border border-line bg-surface p-3">
          {Object.entries(library).map(([group, files]) =>
            files.length ? (
              <div key={group} className="mb-3 last:mb-0">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  {group} · {files.length}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {files.map((src) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => {
                        onChange(src);
                        setLibrary(null);
                      }}
                      className="rounded-md border border-line bg-white px-2 py-1 font-mono text-[11px] text-ink2 hover:border-accent hover:text-accent"
                    >
                      {src.split("/").pop()}
                    </button>
                  ))}
                </div>
              </div>
            ) : null,
          )}
        </div>
      ) : null}
    </div>
  );
}

/* ---------- list of sub-records ---------- */
function ObjectList({ field, value, onChange, options }) {
  const list = Array.isArray(value) ? value : [];
  const [open, setOpen] = useState(() => new Set([0]));

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  const update = (i, patch) => onChange(list.map((row, n) => (n === i ? { ...row, ...patch } : row)));
  const move = (i, by) => {
    const target = i + by;
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[i], next[target]] = [next[target], next[i]];
    onChange(next);
  };

  const titleOf = (row, i) => row?.[field.fields[0].name] || `Item ${i + 1}`;

  return (
    <div className="grid gap-2">
      {list.map((row, i) => (
        <div key={i} className="rounded-xl border border-line bg-surface/60">
          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex-1 text-left font-ui text-[13.5px] font-semibold text-ink"
            >
              <span className="mr-2 font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
              {titleOf(row, i)}
            </button>
            <SmallButton disabled={i === 0} onClick={() => move(i, -1)} title="Move up">↑</SmallButton>
            <SmallButton disabled={i === list.length - 1} onClick={() => move(i, 1)} title="Move down">↓</SmallButton>
            <SmallButton tone="danger" onClick={() => onChange(list.filter((_, n) => n !== i))} title="Remove">
              ✕
            </SmallButton>
          </div>
          {open.has(i) ? (
            <div className="grid gap-3 border-t border-line/80 bg-white px-3 py-3">
              {field.fields.map((sub) => (
                <Field
                  key={sub.name}
                  field={sub}
                  value={row?.[sub.name]}
                  options={options}
                  onChange={(v) => update(i, { [sub.name]: v })}
                />
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <div>
        <SmallButton
          onClick={() => {
            onChange([...list, {}]);
            setOpen((prev) => new Set(prev).add(list.length));
          }}
        >
          + Add {field.label.toLowerCase().replace(/s$/, "")}
        </SmallButton>
      </div>
    </div>
  );
}

/* ---------- the dispatcher ---------- */
export function Field({ field, value, onChange, options = {} }) {
  const common = { id: `f-${field.name}` };
  const choices = field.optionsFrom ? options[field.optionsFrom] || [] : field.options || [];

  let control;
  switch (field.type) {
    case "textarea":
      control = (
        <textarea
          {...common}
          rows={4}
          className={inputClass}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
      break;
    case "number":
      control = (
        <input
          {...common}
          type="number"
          min={field.min}
          max={field.max}
          className={`${inputClass} max-w-[140px]`}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
      );
      break;
    case "bool":
      control = (
        <label className="inline-flex items-center gap-2 font-ui text-[13.5px] text-ink2">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#2d4ad0]"
            checked={Boolean(value)}
            onChange={(e) => onChange(e.target.checked)}
          />
          Yes
        </label>
      );
      break;
    case "select":
      control = (
        <select {...common} className={inputClass} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">—</option>
          {choices.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );
      break;
    case "strings":
      control = <StringList value={value} onChange={onChange} long={field.long} />;
      break;
    case "pairs":
      control = <PairList value={value} onChange={onChange} />;
      break;
    case "objects":
      control = <ObjectList field={field} value={value} onChange={onChange} options={options} />;
      break;
    case "image":
      control = <MediaField value={value} onChange={onChange} accept={field.accept} />;
      break;
    default:
      control = (
        <input
          {...common}
          type={field.type === "email" ? "email" : "text"}
          className={inputClass}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }

  return (
    <label className="block" htmlFor={common.id}>
      <Label hint={field.help} required={field.required}>
        {field.label}
      </Label>
      {control}
    </label>
  );
}

/** Warns before leaving a screen with unsaved edits. */
export function useUnsavedGuard(dirty) {
  useEffect(() => {
    if (!dirty) return undefined;
    const handler = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
}

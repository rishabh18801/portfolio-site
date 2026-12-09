"use client";

/* One place that talks to the admin API, so every screen handles errors and
   the 401-after-timeout the same way. */

async function call(url, options = {}) {
  const res = await fetch(url, {
    credentials: "same-origin",
    headers: options.body instanceof FormData ? undefined : { "Content-Type": "application/json" },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* 204 and the like */
  }

  if (res.status === 401) {
    const err = new Error(data?.error || "Your session has expired. Sign in again.");
    err.status = 401;
    throw err;
  }
  if (!res.ok) {
    const err = new Error(data?.error || `That request failed (${res.status}).`);
    err.status = res.status;
    err.errors = data?.errors || [];
    throw err;
  }
  return data;
}

export const api = {
  session: () => call("/api/admin/session"),
  login: (username, password) =>
    call("/api/admin/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  logout: () => call("/api/admin/logout", { method: "POST" }),

  content: () => call("/api/admin/content"),
  replaceAll: (content) => call("/api/admin/content", { method: "PUT", body: JSON.stringify(content) }),
  resetAll: () => call("/api/admin/content", { method: "DELETE" }),

  section: (key) => call(`/api/admin/sections/${key}`),
  saveSection: (key, data) =>
    call(`/api/admin/sections/${key}`, { method: "PUT", body: JSON.stringify(data) }),
  patchSection: (key, body) =>
    call(`/api/admin/sections/${key}`, { method: "PATCH", body: JSON.stringify(body) }),
  resetSection: (key) => call(`/api/admin/sections/${key}`, { method: "DELETE" }),

  addItem: (key, item) => call(`/api/admin/sections/${key}`, { method: "POST", body: JSON.stringify(item) }),
  saveItem: (key, id, item) =>
    call(`/api/admin/sections/${key}/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(item) }),
  patchItem: (key, id, body) =>
    call(`/api/admin/sections/${key}/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(body) }),
  deleteItem: (key, id) =>
    call(`/api/admin/sections/${key}/${encodeURIComponent(id)}`, { method: "DELETE" }),
  moveItem: (key, id, by) =>
    call(`/api/admin/sections/${key}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify({ op: "move", by }),
    }),

  media: () => call("/api/admin/media"),
  upload: (file) => {
    const form = new FormData();
    form.append("file", file);
    return call("/api/admin/upload", { method: "POST", body: form });
  },
  deleteUpload: (src) => call(`/api/admin/upload?src=${encodeURIComponent(src)}`, { method: "DELETE" }),
};

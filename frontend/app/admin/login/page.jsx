"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/components/admin/api";
import { inputClass } from "@/components/admin/Fields";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/admin";

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.login(username, password);
      router.replace(next.startsWith("/admin") ? next : "/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="w-full max-w-[380px] rounded-2xl border border-line bg-white p-7 shadow-card">
      <h1 className="font-display text-[24px] font-extrabold tracking-tight text-ink">Portfolio admin</h1>
      <p className="mt-1.5 font-ui text-[13.5px] text-muted">
        Sign in to edit the content behind the site.
      </p>

      <div className="mt-6 grid gap-4">
        <label className="block">
          <span className="mb-1.5 block font-ui text-[12px] font-semibold uppercase tracking-[0.07em] text-ink2">
            Username
          </span>
          <input
            className={inputClass}
            value={username}
            autoComplete="username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-ui text-[12px] font-semibold uppercase tracking-[0.07em] text-ink2">
            Password
          </span>
          <input
            className={inputClass}
            type="password"
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
      </div>

      {error ? (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 font-ui text-[13px] text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        className="mt-6 w-full rounded-lg bg-accent px-4 py-2.5 font-ui text-[14px] font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-60"
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-5 font-ui">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </div>
  );
}

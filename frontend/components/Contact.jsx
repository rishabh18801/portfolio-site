"use client";

import { useState } from "react";
import { useContent } from "@/lib/content-context";
import { Ico } from "./icons";
import { Reveal, SectionBg, SectionHead } from "./ui";

const ROWS = (p) => [
  { lab: "Email", val: p.email, href: `mailto:${p.email}` },
  { lab: "Phone", val: p.phone, href: `tel:${p.phone.replace(/\s/g, "")}` },
  { lab: "Location", val: p.location },
  { lab: "GitHub", val: p.githubLabel, href: p.github },
  { lab: "LinkedIn", val: p.linkedinLabel, href: p.linkedin },
];

export default function Contact() {
  const { profile: PROFILE } = useContent();

  /* `company` is the honeypot: hidden from people, irresistible to bots. */
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", company: "" });
  const [state, setState] = useState({ status: "idle", msg: "" });
  const [copied, setCopied] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setState({ status: "error", msg: "Name, email and message are all required." });
      return;
    }
    setState({ status: "sending", msg: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "The server rejected the message.");
      setState({ status: "sent", msg: data.message || "Message received. I'll reply within a day or two." });
      setForm({ name: "", email: "", subject: "", message: "", company: "" });
    } catch (err) {
      setState({
        status: "error",
        msg: `${err.message} You can email me directly at ${PROFILE.email}.`,
      });
    }
  }

  async function copy(lab, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(lab);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      setCopied("select the text to copy");
      setTimeout(() => setCopied(""), 2200);
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-clip">
      <SectionBg src="/bg/contact.webp" />
      <div className="wrap relative py-20">
        <SectionHead
          n="06"
          title="Contact"
          note="Open to AI developer, backend and full-stack roles, and to freelance work."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <Reveal>
            <div className="card card-hover h-full bg-surface/85">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-signal">
                Direct channels
              </span>
              <h3 className="mt-2 font-display text-[23px] font-bold tracking-tight text-ink">
                Let&apos;s build something that stays up.
              </h3>
              <p className="mt-2.5 max-w-[44ch] text-[15px] leading-relaxed text-ink2">
                Tell me what you are building and where it hurts — agent systems, FastAPI services, PostgreSQL schemas
                or a Next.js front end. Email is the fastest way to reach me.
              </p>

              {/* data-allow-copy: the one place the copy guard lets text be selected */}
              <dl className="mt-6 grid gap-2.5" data-allow-copy>
                {ROWS(PROFILE).map((r) => {
                  const isCopied = copied === r.lab;
                  return (
                    <div
                      key={r.lab}
                      className="flex items-center gap-3 rounded-xl border border-line/90 bg-paper/95 px-4 py-3 shadow-[0_1px_2px_rgba(16,21,28,0.03)] transition-colors hover:border-accent/25"
                    >
                      <div className="min-w-0">
                        <dt className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-muted">{r.lab}</dt>
                        <dd className="break-words text-[14.5px] font-medium text-ink">
                          {r.href ? (
                            <a
                              href={r.href}
                              target={r.href.startsWith("http") ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="no-underline transition-colors hover:text-accent"
                            >
                              {r.val}
                            </a>
                          ) : (
                            r.val
                          )}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => copy(r.lab, r.val)}
                        className={`ml-auto flex-none rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
                          isCopied
                            ? "border-signal/40 bg-signalSoft text-signal"
                            : "border-line bg-surface text-accent hover:border-accent"
                        }`}
                      >
                        {isCopied ? "copied ✓" : "copy"}
                      </button>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-3 min-h-[20px] font-mono text-[12px] text-signal" aria-live="polite">
                {copied ? (copied.includes("select") ? copied : `${copied} copied to clipboard`) : ""}
              </p>

              <div className="mt-2 flex flex-wrap gap-3">
                <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Ico.linkedin /> LinkedIn
                </a>
                <a className="btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <Ico.github /> GitHub
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={submit} noValidate className="card card-hover h-full">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                Quick message
              </span>
              <h3 className="mt-2 font-display text-[22px] font-bold tracking-tight text-ink">Send a message</h3>

              {/* Honeypot. Off-screen rather than display:none, which some bots
                  check for, and taken out of the tab order and the a11y tree. */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
                <label htmlFor="c-company">Company</label>
                <input
                  id="c-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={set("company")}
                />
              </div>
              <div className="mt-6 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="eyebrow">
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      className="field mt-1.5"
                      value={form.name}
                      onChange={set("name")}
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="eyebrow">
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      className="field mt-1.5"
                      value={form.email}
                      onChange={set("email")}
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-subject" className="eyebrow">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    className="field mt-1.5"
                    value={form.subject}
                    onChange={set("subject")}
                    placeholder="Role, project or question"
                  />
                </div>
                <div>
                  <label htmlFor="c-message" className="eyebrow">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={6}
                    className="field mt-1.5 resize-y"
                    value={form.message}
                    onChange={set("message")}
                    placeholder="What are you building?"
                    required
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={state.status === "sending"}
                    className="btn btn-primary disabled:opacity-60"
                  >
                    {state.status === "sending" ? "Sending…" : "Send message"} <Ico.arrow />
                  </button>
                  <a className="font-mono text-[12.5px] text-muted link-underline" href={`mailto:${PROFILE.email}`}>
                    or email directly
                  </a>
                </div>

                {state.msg ? (
                  <p
                    aria-live="polite"
                    className={`rounded-xl border px-3.5 py-2.5 text-[13.5px] ${
                      state.status === "error"
                        ? "border-[#b4232a]/25 bg-[#fef2f2] text-[#b4232a]"
                        : "border-signal/30 bg-signalSoft text-signal"
                    }`}
                  >
                    {state.msg}
                  </p>
                ) : (
                  <p aria-live="polite" className="min-h-[20px]" />
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

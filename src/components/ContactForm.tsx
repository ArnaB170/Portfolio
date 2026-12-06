"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { contact, site } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { cn } from "@/lib/utils";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email so I can reply.";
  if (f.message.trim().length < 10) e.message = "A sentence or two about the project or role, please.";
  return e;
}

const empty: Fields = { name: "", email: "", message: "" };

export function ContactForm() {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const errors = validate(fields);
  const showError = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((prev) => ({ ...prev, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length > 0) {
      const first = (["name", "email", "message"] as const).find((k) => errors[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    if (!contact.web3formsAccessKey) {
      setStatus("error");
      setServerError(`The form isn't configured yet — please email ${site.email} directly.`);
      return;
    }

    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (botcheck) return;

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: contact.web3formsAccessKey,
          subject: `Portfolio inquiry from ${fields.name.trim()}`,
          from_name: `${site.name} — Portfolio`,
          name: fields.name.trim(),
          email: fields.email.trim(),
          replyto: fields.email.trim(),
          message: fields.message.trim(),
        }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) throw new Error(data.message || "Submission failed");
      setStatus("success");
      setFields(empty);
      setTouched({});
    } catch {
      setStatus("error");
      setServerError(`Something went wrong sending that. Please try again or email ${site.email}.`);
    }
  }

  const inputBase =
    "w-full rounded-xl border bg-obsidian/60 px-4 text-[15px] text-fg placeholder:text-ash/70 transition-colors duration-200 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[420px] flex-col items-start justify-center"
            role="status"
          >
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-obsidian">
              <Check className="size-5" strokeWidth={2.5} aria-hidden />
            </span>
            <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-fg">Message sent.</h3>
            <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-body">
              Thanks for reaching out — it&apos;s in my inbox and I&apos;ll get back to you by email.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={cn(ui.btnGhost, ui.btnMd, "mt-8")}
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5"
            aria-describedby={serverError ? `${uid}-server` : undefined}
          >
            <div className="flex items-center justify-between">
              <span className={`${ui.mono} text-fg`}>Send a message</span>
              <span className="font-mono text-[11px] text-ash">via Web3Forms</span>
            </div>

            {/* Honeypot — hidden from people, tempting to bots */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <Field id={`${uid}-name`} label="Name" error={showError("name")}>
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={fields.name}
                onChange={set("name")}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                aria-invalid={Boolean(showError("name"))}
                aria-describedby={showError("name") ? `${uid}-name-error` : undefined}
                placeholder="Your name"
                className={cn(inputBase, "h-12", showError("name") ? "border-fg/60" : "border-line hover:border-line-strong")}
              />
            </Field>

            <Field id={`${uid}-email`} label="Email" error={showError("email")}>
              <input
                id={`${uid}-email`}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={fields.email}
                onChange={set("email")}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                aria-invalid={Boolean(showError("email"))}
                aria-describedby={showError("email") ? `${uid}-email-error` : undefined}
                placeholder="you@company.com"
                className={cn(inputBase, "h-12", showError("email") ? "border-fg/60" : "border-line hover:border-line-strong")}
              />
            </Field>

            <Field id={`${uid}-message`} label="Project / Message" error={showError("message")}>
              <textarea
                id={`${uid}-message`}
                name="message"
                rows={5}
                value={fields.message}
                onChange={set("message")}
                onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                aria-invalid={Boolean(showError("message"))}
                aria-describedby={showError("message") ? `${uid}-message-error` : undefined}
                placeholder="What are you building, and when do you need it?"
                className={cn(
                  inputBase,
                  "resize-none py-3 leading-relaxed",
                  showError("message") ? "border-fg/60" : "border-line hover:border-line-strong",
                )}
              />
            </Field>

            {serverError && (
              <p id={`${uid}-server`} role="alert" className="rounded-lg border border-line bg-obsidian/60 px-4 py-3 text-sm text-fg">
                {serverError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className={cn(ui.btnPrimary, ui.btnLg, "group w-full disabled:cursor-wait disabled:opacity-70")}
            >
              {status === "submitting" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowRight
                    className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-body uppercase">
        {label}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="mt-2 text-[13px] text-fg/80"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

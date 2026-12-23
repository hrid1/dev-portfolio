"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { contactLimits } from "@/src/data/contact";

const fieldClass =
  "min-h-11 w-full min-w-0 rounded-inset border border-field-line bg-canvas px-3.5 py-2.5 text-base leading-6 font-normal";
const fallbackError = "We couldn’t confirm your message was sent. Try again, or use the email address on this page.";

type Feedback = { kind: "idle" | "sending" } | { kind: "success" | "error"; message: string };

export default function ContactForm() {
  const [feedback, setFeedback] = useState<Feedback>({ kind: "idle" });
  const submissionId = useRef<string | null>(null);
  const inFlight = useRef(false);
  const sending = feedback.kind === "sending";

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const messageField = form.elements.namedItem("message") as HTMLTextAreaElement;

    if (!messageField.value.trim()) {
      messageField.setCustomValidity("Enter a message.");
      messageField.reportValidity();
      return;
    }

    const fields = new FormData(form);
    const body = new URLSearchParams();
    for (const field of Object.keys(contactLimits)) {
      body.set(field, String(fields.get(field) ?? ""));
    }

    inFlight.current = true;
    setFeedback({ kind: "sending" });

    try {
      submissionId.current ??= crypto.getRandomValues(new Uint32Array(4)).join("-");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Idempotency-Key": submissionId.current },
        body,
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json().catch(() => null);
      const message = typeof result?.message === "string" ? result.message : fallbackError;

      if (!response.ok || typeof result?.message !== "string") {
        setFeedback({ kind: "error", message });
        return;
      }

      form.reset();
      submissionId.current = null;
      setFeedback({ kind: "success", message });
    } catch {
      setFeedback({ kind: "error", message: fallbackError });
    } finally {
      inFlight.current = false;
    }
  }

  function clearFeedback() {
    if (inFlight.current) return;
    submissionId.current = null;
    if (feedback.kind !== "idle") setFeedback({ kind: "idle" });
  }

  return (
    <form
      aria-labelledby="contact-form-title"
      action="/api/contact"
      method="post"
      onSubmit={sendMessage}
      onInput={clearFeedback}
      className="panel panel-pad surface-light min-w-0"
    >
      <h3 id="contact-form-title" className="card-title">
        Write a message
      </h3>

      <fieldset disabled={sending} className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Your name
          <input name="name" autoComplete="name" required pattern={".*\\S.*"} maxLength={contactLimits.name} className={fieldClass} />
        </label>

        <label className="grid gap-2 text-sm font-semibold">
          Your email
          <input name="email" type="email" autoComplete="email" required maxLength={contactLimits.email} className={fieldClass} />
        </label>

        <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
          Subject
          <input name="subject" required pattern={".*\\S.*"} maxLength={contactLimits.subject} className={fieldClass} />
        </label>

        <label className="grid gap-2 text-sm font-semibold sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={4}
            required
            maxLength={contactLimits.message}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
            className={`${fieldClass} resize-y`}
          />
        </label>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          aria-describedby="contact-form-help"
          disabled={sending}
          className="action action-primary disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send message"}
          <ArrowUpRight aria-hidden="true" size={16} />
        </button>
        <p id="contact-form-help" className="text-sm leading-5 text-copy">
          All fields are required.
        </p>
      </div>

      <div role="status" aria-atomic="true">
        {sending && <p className="sr-only">Sending your message.</p>}
        {feedback.kind === "success" && (
          <p className="mt-4 rounded-inset border border-line bg-forest-soft px-3.5 py-2.5 text-sm leading-6 text-forest-ink">
            {feedback.message}
          </p>
        )}
      </div>
      <div role="alert" aria-atomic="true">
        {feedback.kind === "error" && (
          <p className="mt-4 rounded-inset border border-[#d8b7ad] bg-[#f6e8e4] px-3.5 py-2.5 text-sm leading-6 text-[#783d32]">
            {feedback.message}
          </p>
        )}
      </div>
    </form>
  );
}

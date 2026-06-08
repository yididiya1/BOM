"use client";

import { FormEvent, useState } from "react";

// Set NEXT_PUBLIC_FORMSPREE_FORM_ID in .env.local to your Formspree form ID
// (the part after /f/ in your endpoint, e.g. "xrgvabcd").
const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    if (!FORM_ID) {
      setStatus("error");
      setError(
        "Form is not configured yet. Add NEXT_PUBLIC_FORMSPREE_FORM_ID to .env.local."
      );
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const data = await res.json().catch(() => null);
        setStatus("error");
        setError(
          data?.errors?.[0]?.message ||
            "Something went wrong. Please try again or email us directly."
        );
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again or email us directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="border-3 border-ink bg-lilac p-8 shadow-brutal-lg">
        <span className="flex h-14 w-14 items-center justify-center border-3 border-ink bg-clay text-2xl text-paper shadow-brutal-sm">
          ✓
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold">Message sent!</h3>
        <p className="mt-2 font-medium text-ink/80">
          Thanks for reaching out — we&apos;ll get back to you soon.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 border-3 border-ink bg-paper px-5 py-2.5 text-sm font-bold uppercase tracking-wide shadow-brutal-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
        >
          Send another →
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className="border-3 border-ink bg-paper p-6 shadow-brutal-lg sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
      </div>
      <div className="mt-5">
        <label className="block">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
            I&apos;m reaching out as
          </span>
          <select
            name="role"
            className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac"
          >
            <option>An entrepreneur</option>
            <option>A storyteller / nominator</option>
            <option>A potential partner</option>
            <option>A supporter</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <div className="mt-5">
        <label className="block">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
            Message
          </span>
          <textarea
            name="message"
            rows={5}
            required
            placeholder="How can we connect?"
            className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac focus:placeholder:text-ink/60"
          />
        </label>
      </div>

      {status === "error" && (
        <p className="mt-5 border-3 border-ink bg-clay px-4 py-3 text-sm font-bold text-paper">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full border-3 border-ink bg-clay px-6 py-4 text-base font-bold uppercase tracking-wide text-paper shadow-brutal transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-extrabold uppercase tracking-[0.2em]">
        {label}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full border-3 border-ink bg-cream px-4 py-3 text-base font-medium outline-none focus:bg-lilac"
      />
    </label>
  );
}

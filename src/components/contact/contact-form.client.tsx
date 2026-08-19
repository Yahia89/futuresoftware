"use client";

import { useState, FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

/**
 * Contact form with isolated submission logic.
 *
 * INTEGRATION POINT:
 * Replace the `handleSubmit` function's fetch call with your
 * preferred form backend (e.g., Resend, SendGrid, a Next.js
 * API route, or a serverless function).
 *
 * The form data is available as `FormData` in the submit handler.
 */
export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      // ─── INTEGRATION POINT ───
      // Wire your form backend here.
      // Example:
      //   await fetch('/api/contact', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify(data),
      //   });
      //
      // For now, simulate a successful submission:
      console.log("Form submission data:", data);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="py-16 text-center">
        <p className="text-[var(--text-2xl)] font-medium tracking-[-0.025em]">
          We'll be in touch.
        </p>
        <p className="mt-3 text-[var(--text-base)] text-[var(--muted)]">
          Thanks for reaching out. We typically respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {/* Name */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-name"
          className="text-[var(--text-sm)] font-medium"
        >
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="w-full border border-[var(--border)] bg-transparent px-4 py-3 text-[var(--text-base)] rounded-sm transition-[border-color] duration-150 ease-[var(--ease-out)] focus:border-[var(--foreground)] focus:outline-none placeholder:text-[var(--muted)] placeholder:opacity-50"
          placeholder="Your name"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="text-[var(--text-sm)] font-medium"
        >
          Work email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full border border-[var(--border)] bg-transparent px-4 py-3 text-[var(--text-base)] rounded-sm transition-[border-color] duration-150 ease-[var(--ease-out)] focus:border-[var(--foreground)] focus:outline-none placeholder:text-[var(--muted)] placeholder:opacity-50"
          placeholder="you@company.com"
        />
      </div>

      {/* Company */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-company"
          className="text-[var(--text-sm)] font-medium"
        >
          Company
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          className="w-full border border-[var(--border)] bg-transparent px-4 py-3 text-[var(--text-base)] rounded-sm transition-[border-color] duration-150 ease-[var(--ease-out)] focus:border-[var(--foreground)] focus:outline-none placeholder:text-[var(--muted)] placeholder:opacity-50"
          placeholder="Company name"
        />
      </div>

      {/* Project description */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-[var(--text-sm)] font-medium"
        >
          What are you building?
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="w-full border border-[var(--border)] bg-transparent px-4 py-3 text-[var(--text-base)] rounded-sm transition-[border-color] duration-150 ease-[var(--ease-out)] focus:border-[var(--foreground)] focus:outline-none placeholder:text-[var(--muted)] placeholder:opacity-50 resize-y"
          placeholder="Tell us about your project, the problem you're solving, or the system you need built."
        />
      </div>

      {/* Error message */}
      {state === "error" && (
        <p className="text-[var(--text-sm)] text-red-600" role="alert">
          Something went wrong. Please try again or email us directly.
        </p>
      )}

      {/* Submit */}
      <div>
        <button
          type="submit"
          disabled={state === "submitting"}
          className="inline-flex items-center justify-center bg-[var(--foreground)] text-[var(--background)] px-8 py-3 rounded-sm text-[var(--text-sm)] font-medium tracking-[-0.01em] transition-transform duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {state === "submitting" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

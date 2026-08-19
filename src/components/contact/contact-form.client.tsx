"use client";

import { useState, FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("submitting");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      console.log("Form submission data:", data);
      await new Promise((resolve) => setTimeout(resolve, 800));
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="py-16 p-8 rounded-sm bg-[var(--surface)] border border-[var(--border)] text-center transition-all duration-300">
        <div className="btn-primary w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-4 font-mono text-sm">
          ✓
        </div>
        <p className="text-[var(--text-2xl)] font-medium tracking-[-0.025em]">
          We'll be in touch.
        </p>
        <p className="mt-3 text-[var(--text-base)] text-[var(--muted)] max-w-sm mx-auto">
          Thanks for reaching out. A founding engineer will review your project and respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      {/* Form header indicator */}
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--muted)] border-b border-[var(--border)] pb-2">
        <span className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${state === "submitting" ? "bg-amber-500 animate-ping" : "bg-[var(--foreground)]"}`} />
          <span>PROJECT INTAKE // ENCRYPTED</span>
        </span>
        <span>STATUS: ACTIVE</span>
      </div>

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
          placeholder="Company or organization"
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
          placeholder="Tell us about the system, the operations, the timeline, or the technical challenges you're facing."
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
          className="btn-primary inline-flex items-center justify-center px-8 py-3 rounded-sm text-[var(--text-sm)] font-medium tracking-[-0.01em] transition-[transform,opacity] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {state === "submitting" ? "Submitting…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

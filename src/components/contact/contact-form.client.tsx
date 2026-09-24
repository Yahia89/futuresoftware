"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { sendContactEmail, type ContactState } from "@/app/contact/actions";

const initialState: ContactState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="button btn-primary px-6 py-3 text-[length:var(--text-sm)]"
    >
      {pending ? "Sending…" : "Send inquiry"}
      <span aria-hidden="true">↗</span>
    </button>
  );
}

type Field = "name" | "email" | "message";

const errorProps = (
  field: Field,
  fieldErrors: ContactState["fieldErrors"]
) => ({
  "aria-invalid": fieldErrors?.[field] ? (true as const) : undefined,
  "aria-describedby": fieldErrors?.[field]
    ? `contact-${field}-error`
    : undefined,
});

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactEmail, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Reset the form on success
  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-6" noValidate>
      <noscript>
        <p className="text-[length:var(--text-sm)] text-[var(--muted)]">
          Enable JavaScript to submit this form.
        </p>
      </noscript>

      <div className="border-b border-[var(--border)] pb-5">
        <p className="eyebrow mb-2">Project inquiry</p>
        <p className="text-[length:var(--text-sm)] text-[var(--muted)]">
          Tell us the essentials and we&apos;ll get back to you directly.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-name"
          className="text-[length:var(--text-sm)] font-medium"
        >
          Name <span className="text-[var(--muted)]">(required)</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          maxLength={120}
          className="form-input"
          placeholder="Your name"
          {...errorProps("name", state.fieldErrors)}
        />
        {state.fieldErrors?.name && (
          <p id="contact-name-error" className="form-error">
            {state.fieldErrors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-email"
          className="text-[length:var(--text-sm)] font-medium"
        >
          Work email <span className="text-[var(--muted)]">(required)</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={254}
          className="form-input"
          placeholder="you@company.com"
          {...errorProps("email", state.fieldErrors)}
        />
        {state.fieldErrors?.email && (
          <p id="contact-email-error" className="form-error">
            {state.fieldErrors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-company"
          className="text-[length:var(--text-sm)] font-medium"
        >
          Company <span className="text-[var(--muted)]">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          maxLength={180}
          className="form-input"
          placeholder="Company or organization"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="contact-message"
          className="text-[length:var(--text-sm)] font-medium"
        >
          What are you building?{" "}
          <span className="text-[var(--muted)]">(required)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={3000}
          className="form-input resize-y"
          placeholder="The problem, the people using it, and what a useful outcome would look like…"
          {...errorProps("message", state.fieldErrors)}
        />
        {state.fieldErrors?.message && (
          <p id="contact-message-error" className="form-error">
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <SubmitButton />
      </div>

      {state.status === "success" && (
        <p
          role="status"
          aria-live="polite"
          className="text-[length:var(--text-sm)] text-[var(--text-secondary)]"
        >
          ✓ Message sent — we&apos;ll be in touch soon.
        </p>
      )}

      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="text-[length:var(--text-sm)] text-[var(--destructive,#ef4444)]"
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

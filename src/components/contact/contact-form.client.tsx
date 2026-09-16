"use client";

import { useEffect, useState, type FormEvent } from "react";

type Field = "name" | "email" | "message";

export function ContactForm({ destinationEmail }: { destinationEmail?: string }) {
  const [hydrated, setHydrated] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState("");
  useEffect(() => { setHydrated(true); }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    const nextErrors: Partial<Record<Field, string>> = {};
    if (!name) nextErrors.name = "Enter your name.";
    if (!email || !(form.elements.namedItem("email") as HTMLInputElement).validity.valid) nextErrors.email = "Enter a valid email address, such as name@company.com.";
    if (!message) nextErrors.message = "Tell us a little about the project you have in mind.";
    setErrors(nextErrors);
    setStatus("");
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) { (form.elements.namedItem(firstError) as HTMLElement).focus(); return; }
    if (!destinationEmail) {
      setStatus("Online inquiries are not available yet. Your details have not been sent.");
      return;
    }
    const subject = `Project inquiry${company ? ` — ${company}` : ""}`;
    const body = `Name: ${name}\nEmail: ${email}${company ? `\nCompany: ${company}` : ""}\n\n${message}`;
    window.location.href = `mailto:${destinationEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app can now open a draft. Review it and send it there to complete your inquiry. Nothing has been sent by this website.");
  }

  const errorProps = (field: Field) => ({ "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `contact-${field}-error` : undefined });
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
      <noscript><p className="text-[length:var(--text-sm)] text-[var(--muted)]">Enable JavaScript to prepare an inquiry. This form does not send messages automatically.</p></noscript>
      <fieldset disabled={!hydrated} className="flex min-w-0 flex-col gap-6">
      <div className="border-b border-[var(--border)] pb-5">
        <p className="eyebrow mb-2">Project inquiry</p>
        <p className="text-[length:var(--text-sm)] text-[var(--muted)]">
          {destinationEmail ? "Tell us the essentials. We’ll prepare an email for you to review and send." : "You can prepare your project details here. Online delivery is not available yet."}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-name" className="text-[length:var(--text-sm)] font-medium">Name <span className="text-[var(--muted)]">(required)</span></label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" maxLength={120} className="form-input" placeholder="Your name" {...errorProps("name")} />
        {errors.name && <p id="contact-name-error" className="form-error">{errors.name}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-email" className="text-[length:var(--text-sm)] font-medium">Work email <span className="text-[var(--muted)]">(required)</span></label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} className="form-input" placeholder="you@company.com" {...errorProps("email")} />
        {errors.email && <p id="contact-email-error" className="form-error">{errors.email}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-company" className="text-[length:var(--text-sm)] font-medium">Company <span className="text-[var(--muted)]">(optional)</span></label>
        <input id="contact-company" name="company" type="text" autoComplete="organization" maxLength={180} className="form-input" placeholder="Company or organization" />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-[length:var(--text-sm)] font-medium">What are you building? <span className="text-[var(--muted)]">(required)</span></label>
        <textarea id="contact-message" name="message" required rows={5} maxLength={3000} className="form-input resize-y" placeholder="The problem, the people using it, and what a useful outcome would look like…" {...errorProps("message")} />
        {errors.message && <p id="contact-message-error" className="form-error">{errors.message}</p>}
      </div>
      <div>
        <button type="submit" className="button btn-primary px-6 py-3 text-[length:var(--text-sm)]">{destinationEmail ? "Prepare email" : "Review inquiry"}<span aria-hidden="true">↗</span></button>
        {destinationEmail && <p className="mt-4 text-[length:var(--text-sm)] text-[var(--muted)]">Or email <a className="underline underline-offset-4 break-all" href={`mailto:${destinationEmail}`}>{destinationEmail}</a> directly.</p>}
      </div>
      <p role="status" aria-live="polite" className="text-[length:var(--text-sm)] text-[var(--text-secondary)] empty:hidden">{status}</p>
      </fieldset>
    </form>
  );
}

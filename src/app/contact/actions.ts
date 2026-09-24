"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = "futrans25@gmail.com";

export type ContactState = {
  status: "idle" | "success" | "error";
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactEmail(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const company = String(formData.get("company") || "").trim();
  const message = String(formData.get("message") || "").trim();

  // Server-side validation
  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Enter your name.";
  if (!email || !EMAIL_RE.test(email))
    fieldErrors.email =
      "Enter a valid email address, such as name@company.com.";
  if (!message)
    fieldErrors.message = "Tell us a little about the project you have in mind.";

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors };
  }

  const subject = `Project inquiry${company ? ` — ${company}` : ""}`;

  const safeMessage = message
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const { error } = await resend.emails.send({
    from: "Future Software Contact <info@futuresoftware.ai>",
    to: TO_EMAIL,
    replyTo: email,
    subject,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#111">
        <h2 style="margin-bottom:4px">${subject}</h2>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        ${company ? `<p><strong>Company:</strong> ${company}</p>` : ""}
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0"/>
        <p style="white-space:pre-wrap">${safeMessage}</p>
      </div>
    `,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return {
      status: "error",
      message: "Failed to send your message. Please try again later.",
    };
  }

  return { status: "success" };
}

"use server";

export interface ContactFormState {
  status: "idle" | "success" | "error" | "fallback";
  message?: string;
  submissionId?: string;
  mailtoUrl?: string;
  fieldErrors?: {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };
}

const DEFAULT_CONTACT_EMAIL = "fivefoldlabs@gmail.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function buildMailtoUrl(
  recipient: string,
  name: string,
  email: string,
  subject: string,
  message: string
): string {
  const mailSubject = subject || `Inquiry from ${name}`;
  const mailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot.length > 0) {
    return {
      status: "success",
      submissionId: crypto.randomUUID(),
      message: "Thanks for reaching out! We've received your message.",
    };
  }

  const name = sanitizeSingleLine(String(formData.get("name") ?? ""));
  const email = sanitizeSingleLine(String(formData.get("email") ?? ""));
  const subject = sanitizeSingleLine(String(formData.get("subject") ?? ""));
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: NonNullable<ContactFormState["fieldErrors"]> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    fieldErrors.name = "Name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (subject.length > 150) {
    fieldErrors.subject = "Subject must be 150 characters or fewer.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Please enter a message (at least 10 characters).";
  } else if (message.length > 5000) {
    fieldErrors.message = "Message must be 5,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const recipientEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_EMAIL;
  const mailtoUrl = buildMailtoUrl(recipientEmail, name, email, subject, message);
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    if (process.env.NODE_ENV === "development") {
      console.info("[Contact Form Submission]", {
        to: recipientEmail,
        name,
        email,
        subject: subject || "(No subject)",
        message,
      });

      return {
        status: "success",
        submissionId: crypto.randomUUID(),
        mailtoUrl,
        message:
          "Message received in development mode and logged to the server console. Set RESEND_API_KEY to send live emails.",
      };
    }

    return {
      status: "fallback",
      mailtoUrl,
      message:
        "Direct email delivery isn't configured on the server yet. Use the button below to send your message via your email app.",
    };
  }

  const emailSubject = subject
    ? `[Five Folds] ${subject}`
    : `[Five Folds] New inquiry from ${name}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:
          process.env.CONTACT_FROM_EMAIL ||
          "Five Folds <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: email,
        subject: emailSubject,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "General Inquiry"}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to send contact email via Resend:", errorText);
      return {
        status: "error",
        mailtoUrl,
        message:
          "We couldn't send your message right now. Please try again or email us directly.",
      };
    }

    return {
      status: "success",
      submissionId: crypto.randomUUID(),
      message:
        "Thanks for reaching out! We've received your message and will get back to you within one business day.",
    };
  } catch (error) {
    console.error("Error sending contact email:", error);
    return {
      status: "error",
      mailtoUrl,
      message:
        "A network error occurred while sending your message. Please try again or email us directly.",
    };
  }
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AlertCircle, ArrowRight, CheckCircle2, X } from "lucide-react";
import Button from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  CARD_SHADOW,
  SURFACE_SHADOW,
} from "@/lib/shadows";
import {
  contactFormSchema,
  getContactFormErrors,
  type ContactFormErrors,
  type ContactFormField,
} from "@/lib/zodUtils";

interface ToastState {
  type: "success" | "error";
  title: string;
  message: string;
}

const FIELD_LABELS: Record<ContactFormField, string> = {
  name: "Name",
  email: "Email",
  subject: "Subject",
  message: "Message",
};

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const websiteRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const clearFieldError = (field: ContactFormField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const focusFirstError = (fieldErrors: ContactFormErrors) => {
    if (fieldErrors.name) {
      nameRef.current?.focus();
    } else if (fieldErrors.email) {
      emailRef.current?.focus();
    } else if (fieldErrors.subject) {
      subjectRef.current?.focus();
    } else if (fieldErrors.message) {
      messageRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Ignore automated spam submissions via honeypot field
    if (websiteRef.current?.value.trim()) {
      formRef.current?.reset();
      setErrors({});
      setToast({
        type: "success",
        title: "Email delivered",
        message: "Thanks for reaching out! Your message has been received.",
      });
      return;
    }

    const rawValues = {
      name: nameRef.current?.value ?? "",
      email: emailRef.current?.value ?? "",
      subject: subjectRef.current?.value ?? "",
      message: messageRef.current?.value ?? "",
    };

    // zod validation
    const result = contactFormSchema.safeParse(rawValues);

    if (!result.success) {
      const fieldErrors = getContactFormErrors(result.error);
      setErrors(fieldErrors);
      focusFirstError(fieldErrors);
      return;
    }

    setErrors({});

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setToast({
        type: "error",
        title: "Email failed",
        message:
          "Email service isn't configured yet. Please add your EmailJS IDs and public key.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: result.data.name,
          email: result.data.email,
          subject: result.data.subject || "General Inquiry",
          message: result.data.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      formRef.current?.reset();

      setToast({
        type: "success",
        title: "Email delivered",
        message:
          "Thanks for reaching out! Your message has been sent and we'll get back to you soon.",
      });
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setToast({
        type: "error",
        title: "Email failed",
        message:
          "We couldn't deliver your message right now. Please try again or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTextareaKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      (e.key === "Enter" || e.key === "NumpadEnter")
    ) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  };

  const errorEntries = Object.entries(errors) as Array<
    [ContactFormField, string]
  >;

  const inputBaseClass = cn(
    "w-full rounded-xl px-3.5 py-2.5 text-sm bg-white text-neutral-900 placeholder:text-neutral-400 border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900/15 focus:border-neutral-400 transition-all",
    SURFACE_SHADOW
  );

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="flex flex-col gap-4"
        noValidate
      >
        {/* Honeypot field for basic spam filtering */}
        <input
          ref={websiteRef}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={nameId}
              className="text-xs font-medium text-neutral-700 ml-0.5"
            >
              Name
            </label>
            <input
              ref={nameRef}
              id={nameId}
              name="name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Jane Doe"
              onChange={() => clearFieldError("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              className={cn(inputBaseClass, errors.name && "border-red-500")}
            />
            {errors.name && (
              <p id={`${nameId}-error`} className="text-xs text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={emailId}
              className="text-xs font-medium text-neutral-700 ml-0.5"
            >
              Email
            </label>
            <input
              ref={emailRef}
              id={emailId}
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="jane@company.com"
              onChange={() => clearFieldError("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              className={cn(inputBaseClass, errors.email && "border-red-500")}
            />
            {errors.email && (
              <p id={`${emailId}-error`} className="text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={subjectId}
            className="text-xs font-medium text-neutral-700 ml-0.5"
          >
            Subject{" "}
            <span className="text-neutral-400 font-normal">(Optional)</span>
          </label>
          <input
            ref={subjectRef}
            id={subjectId}
            name="subject"
            type="text"
            maxLength={150}
            placeholder="Project inquiry, collaboration, or question"
            onChange={() => clearFieldError("subject")}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${subjectId}-error` : undefined}
            className={cn(inputBaseClass, errors.subject && "border-red-500")}
          />
          {errors.subject && (
            <p id={`${subjectId}-error`} className="text-xs text-red-600">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={messageId}
            className="text-xs font-medium text-neutral-700 ml-0.5"
          >
            Message
          </label>
          <textarea
            ref={messageRef}
            id={messageId}
            name="message"
            rows={5}
            required
            maxLength={5000}
            placeholder="Tell us about your project, timeline, or question..."
            onChange={() => clearFieldError("message")}
            onKeyDown={handleTextareaKeyDown}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className={cn(
              inputBaseClass,
              "resize-y min-h-32",
              errors.message && "border-red-500"
            )}
          />
          {errors.message && (
            <p id={`${messageId}-error`} className="text-xs text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        {errorEntries.length > 0 && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-xl p-3.5 bg-red-50 border border-red-200 flex flex-col gap-1.5"
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Please enter valid details for these fields:</span>
            </div>
            <ul className="list-disc pl-6 space-y-0.5 text-xs text-red-600">
              {errorEntries.map(([field, message]) => (
                <li key={field}>
                  <span className="font-medium">{FIELD_LABELS[field]}:</span>{" "}
                  {message}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-1">
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="w-full justify-between rounded-lg px-4 py-2.5 text-sm font-medium gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <p className="text-xs text-neutral-500">
            Or email{" "}
            <a
              href="mailto:fivefoldlabs@gmail.com"
              className="underline underline-offset-2 hover:text-neutral-900 transition-colors"
            >
              fivefoldlabs@gmail.com
            </a>
          </p>
        </div>
      </form>

      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          aria-live="polite"
          className={cn(
            "fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm items-start gap-3 rounded-xl border bg-white p-4",
            CARD_SHADOW,
            toast.type === "success"
              ? "border-emerald-200"
              : "border-red-200"
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2
              className="mt-0.5 size-5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
          ) : (
            <AlertCircle
              className="mt-0.5 size-5 shrink-0 text-red-600"
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-neutral-900">
              {toast.title}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
              {toast.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className={cn(
              "rounded-md p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition-colors",
              SURFACE_SHADOW
            )}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}

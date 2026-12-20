"use client";

import { useActionState, useId, useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { submitContactForm, type ContactFormState } from "@/app/actions/contact";
import Button, { buttonVariants } from "./button";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = {
  status: "idle",
};

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialState
  );
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  const showSuccess =
    state.status === "success" &&
    Boolean(state.submissionId) &&
    state.submissionId !== dismissedId;

  const handleReset = () => {
    if (state.submissionId) {
      setDismissedId(state.submissionId);
    }
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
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

  if (showSuccess) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="h-full flex flex-col items-start justify-center gap-4 py-6"
      >
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg sm:text-xl font-bold font-istok tracking-tight text-neutral-900 dark:text-neutral-100 mb-1.5">
            Message Sent
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 max-w-md">
            {state.message}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="button"
            variant="primary"
            onClick={handleReset}
            className="px-4 py-2 text-xs sm:text-sm font-medium"
          >
            Send another message
          </Button>
          {state.mailtoUrl && (
            <a
              href={state.mailtoUrl}
              className={cn(
                buttonVariants("secondary"),
                "px-3 py-2 text-xs sm:text-sm gap-1.5 border border-neutral-200 dark:border-neutral-700"
              )}
            >
              <span>Open in email app</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  const inputBaseClass =
    "w-full rounded-xl px-3.5 py-2.5 text-sm bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 border border-neutral-200 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-neutral-900/15 dark:focus:ring-neutral-100/20 focus:border-neutral-400 dark:focus:border-neutral-500 transition-colors";

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      {/* Honeypot field for basic spam filtering */}
      <input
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
            className="text-xs font-medium text-neutral-700 dark:text-neutral-300 ml-0.5"
          >
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={
              state.fieldErrors?.name ? `${nameId}-error` : undefined
            }
            className={cn(
              inputBaseClass,
              state.fieldErrors?.name && "border-red-500 dark:border-red-400"
            )}
          />
          {state.fieldErrors?.name && (
            <p
              id={`${nameId}-error`}
              className="text-xs text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={emailId}
            className="text-xs font-medium text-neutral-700 dark:text-neutral-300 ml-0.5"
          >
            Email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="jane@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? `${emailId}-error` : undefined
            }
            className={cn(
              inputBaseClass,
              state.fieldErrors?.email && "border-red-500 dark:border-red-400"
            )}
          />
          {state.fieldErrors?.email && (
            <p
              id={`${emailId}-error`}
              className="text-xs text-red-600 dark:text-red-400"
            >
              {state.fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={subjectId}
          className="text-xs font-medium text-neutral-700 dark:text-neutral-300 ml-0.5"
        >
          Subject{" "}
          <span className="text-neutral-400 dark:text-neutral-500 font-normal">
            (Optional)
          </span>
        </label>
        <input
          id={subjectId}
          name="subject"
          type="text"
          maxLength={150}
          placeholder="Project inquiry, collaboration, or question"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-invalid={Boolean(state.fieldErrors?.subject)}
          aria-describedby={
            state.fieldErrors?.subject ? `${subjectId}-error` : undefined
          }
          className={cn(
            inputBaseClass,
            state.fieldErrors?.subject && "border-red-500 dark:border-red-400"
          )}
        />
        {state.fieldErrors?.subject && (
          <p
            id={`${subjectId}-error`}
            className="text-xs text-red-600 dark:text-red-400"
          >
            {state.fieldErrors.subject}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={messageId}
          className="text-xs font-medium text-neutral-700 dark:text-neutral-300 ml-0.5"
        >
          Message
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={5}
          required
          maxLength={5000}
          placeholder="Tell us about your project, timeline, or question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleTextareaKeyDown}
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? `${messageId}-error` : undefined
          }
          className={cn(
            inputBaseClass,
            "resize-y min-h-32",
            state.fieldErrors?.message && "border-red-500 dark:border-red-400"
          )}
        />
        {state.fieldErrors?.message && (
          <p
            id={`${messageId}-error`}
            className="text-xs text-red-600 dark:text-red-400"
          >
            {state.fieldErrors.message}
          </p>
        )}
      </div>

      {(state.status === "error" || state.status === "fallback") &&
        state.message && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-xl p-3.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex flex-col gap-2.5"
          >
            <div className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
              <AlertCircle
                className={cn(
                  "w-4 h-4 shrink-0 mt-0.5",
                  state.status === "error"
                    ? "text-red-600 dark:text-red-400"
                    : "text-neutral-600 dark:text-neutral-400"
                )}
                aria-hidden="true"
              />
              <span>{state.message}</span>
            </div>
            {state.mailtoUrl && (
              <div>
                <a
                  href={state.mailtoUrl}
                  className={cn(
                    buttonVariants("primary"),
                    "px-3 py-1.5 text-xs gap-1.5"
                  )}
                >
                  <span>Open in email app</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          Or email{" "}
          <a
            href="mailto:fivefoldlabs@gmail.com"
            className="underline underline-offset-2 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            fivefoldlabs@gmail.com
          </a>
        </p>
        <Button
          type="submit"
          variant="primary"
          disabled={pending}
          className="w-full sm:w-auto text-xs sm:text-sm font-medium gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{pending ? "Sending..." : "Send Message"}</span>
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}

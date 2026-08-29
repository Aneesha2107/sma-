"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { submitEnquiry } from "@/lib/enquiry";
import type { EnquiryType } from "@/types";

const ENQUIRY_TYPES: { value: EnquiryType; label: string }[] = [
  { value: "GENERAL", label: "General" },
  { value: "MAKEUP", label: "Makeup" },
  { value: "BEAUTY", label: "Beauty" },
  { value: "COURSE", label: "Course" },
  { value: "OTHER", label: "Other" },
];

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  title?: string;
  description?: string;
  submitLabel?: string;
  /** Where to return the guest after login. Defaults to the current path. */
  redirectTo?: string;
}

type Status = "idle" | "loading" | "success" | "error";

export function EnquiryForm({
  defaultType = "GENERAL",
  title = "Send us an enquiry",
  description = "Tell us what you need and our team will get back to you.",
  submitLabel = "Submit Enquiry",
  redirectTo,
}: EnquiryFormProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const redirectTarget = redirectTo ?? pathname ?? "/account";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (authLoading) return;

    if (!user) {
      router.push(`/login?from=${encodeURIComponent(redirectTarget)}`);
      return;
    }

    setStatus("loading");
    setError("");
    submitEnquiry({
      name,
      email,
      phone: phone || undefined,
      subject: subject || undefined,
      enquiry_type: type,
      message,
    })
      .then(() => {
        setStatus("success");
      })
      .catch((err: Error) => {
        setStatus("error");
        setError(err.message);
      });
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-medium text-foreground">
          Enquiry received
        </h3>
        <p className="mt-2 text-sm text-muted">
          Thank you, {name || "we"}&apos;ve received your enquiry. Our team will
          be in touch soon.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setPhone("");
            setSubject("");
            setMessage("");
            setType(defaultType);
            setStatus("idle");
          }}
          className="mt-6 text-sm font-medium text-accent underline-offset-2 hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1 block w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  return (
    <div className="rounded-2xl border border-border bg-card p-8">
      <h3 className="font-heading text-xl font-medium text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm text-muted">{description}</p>

      {!user && !authLoading && (
        <div className="mt-4 rounded-md border border-accent/30 bg-accent/5 px-3 py-2 text-sm text-foreground">
          Please{" "}
          <button
            type="button"
            onClick={() =>
              router.push(`/login?from=${encodeURIComponent(redirectTarget)}`)
            }
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            log in
          </button>{" "}
          or{" "}
          <a
            href={`/register?from=${encodeURIComponent(redirectTarget)}`}
            className="font-medium text-accent underline-offset-2 hover:underline"
          >
            create an account
          </a>{" "}
          to send an enquiry.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="eq-name" className="block text-sm font-medium text-foreground">
              Name <span className="text-accent">*</span>
            </label>
            <input
              id="eq-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="eq-email" className="block text-sm font-medium text-foreground">
              Email <span className="text-accent">*</span>
            </label>
            <input
              id="eq-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="eq-phone" className="block text-sm font-medium text-foreground">
              Phone
            </label>
            <input
              id="eq-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
              placeholder="Optional"
            />
          </div>
          <div>
            <label htmlFor="eq-type" className="block text-sm font-medium text-foreground">
              Enquiry type
            </label>
            <select
              id="eq-type"
              value={type}
              onChange={(e) => setType(e.target.value as EnquiryType)}
              className={inputClass}
            >
              {ENQUIRY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="eq-subject" className="block text-sm font-medium text-foreground">
            Subject
          </label>
          <input
            id="eq-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass}
            placeholder="Optional"
          />
        </div>

        <div>
          <label htmlFor="eq-message" className="block text-sm font-medium text-foreground">
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="eq-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputClass}
            placeholder="How can we help?"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading" || authLoading || !name || !email || !message}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          )}
          {!user ? "Login to send enquiry" : status === "loading" ? "Sending…" : submitLabel}
        </button>
      </form>
    </div>
  );
}

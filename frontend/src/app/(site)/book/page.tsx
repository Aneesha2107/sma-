"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { serviceEnquiryMessage } from "@/lib/whatsapp";
import { submitEnquiry } from "@/lib/enquiry";
import { useAuth } from "@/context/AuthContext";
import type { EnquiryType } from "@/types";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message: string;
}

function deriveType(service?: string): EnquiryType {
  if (!service) return "GENERAL";
  const s = service.toLowerCase();
  if (s.includes("academy")) return "COURSE";
  const beauty = [
    "facial",
    "cleanup",
    "threading",
    "waxing",
    "haircut",
    "hair treatment",
    "manicure",
    "pedicure",
  ];
  if (beauty.some((b) => s.includes(b))) return "BEAUTY";
  return "MAKEUP";
}

type Status = "idle" | "loading" | "success" | "error";

export default function BookPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    location: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (authLoading) return;
    if (!user) {
      router.push(`/login?from=${encodeURIComponent("/book")}`);
      return;
    }

    setStatus("loading");
    setError("");
    try {
      await submitEnquiry({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Booking: ${formData.service || "a service"}`,
        enquiry_type: deriveType(formData.service),
        message: [
          `Service: ${formData.service || "N/A"}`,
          `Preferred date: ${formData.date || "N/A"}`,
          `Location: ${formData.location || "N/A"}`,
          formData.message ? `Notes: ${formData.message}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputClass =
    "mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

  if (status === "success") {
    return (
      <div className="py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h1 className="font-heading text-2xl font-medium text-foreground">
              Enquiry received
            </h1>
            <p className="mt-2 text-sm text-muted">
              Thank you, {formData.name || "we"}&apos;ve received your booking
              enquiry. Our team will confirm the details with you shortly.
            </p>
            <div className="mt-6 flex justify-center">
              <WhatsAppButton
                message={serviceEnquiryMessage({
                  serviceName: formData.service || "a service",
                  customerName: formData.name,
                  phone: formData.phone,
                  preferredDate: formData.date,
                  location: formData.location,
                  note: formData.message,
                })}
                label="Chat on WhatsApp"
                size="lg"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Book an Appointment
          </h1>
          <p className="mt-4 text-muted">
            Fill in your details and we&apos;ll get back to you to confirm your
            booking.
          </p>
        </div>

        {!user && !authLoading && (
          <div className="mb-6 rounded-md border border-accent/30 bg-accent/5 px-3 py-2 text-sm text-foreground">
            Please{" "}
            <a
              href={`/login?from=${encodeURIComponent("/book")}`}
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              log in
            </a>{" "}
            or{" "}
            <a
              href={`/register?from=${encodeURIComponent("/book")}`}
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              create an account
            </a>{" "}
            to send a booking enquiry.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground">
                Full Name <span className="text-accent">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email <span className="text-accent">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-foreground">
              Phone Number <span className="text-accent">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="service" className="block text-sm font-medium text-foreground">
              Service Interested In <span className="text-accent">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select a service</option>
              <option>Bridal Makeup</option>
              <option>HD Makeup</option>
              <option>Party Makeup</option>
              <option>Haldi Makeup</option>
              <option>Birthday Makeup</option>
              <option>Engagement Makeup</option>
              <option>Reception Makeup</option>
              <option>Groom Makeup</option>
              <option>Hairstyling</option>
              <option>Draping</option>
              <option>Facial</option>
              <option>Cleanup</option>
              <option>Threading</option>
              <option>Makeup Academy</option>
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-foreground">
              Preferred Date <span className="text-accent">*</span>
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              value={formData.date}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-foreground">
              Event Location <span className="text-accent">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              value={formData.location}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground">
              Additional Notes (optional)
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={
              status === "loading" ||
              authLoading ||
              !formData.name ||
              !formData.email ||
              !formData.phone ||
              !formData.service ||
              !formData.date ||
              !formData.location
            }
            className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            )}
            {!user ? "Login to send enquiry" : status === "loading" ? "Sending…" : "Submit Enquiry"}
          </button>

          <div className="pt-2 text-center">
            <WhatsAppButton
              message={serviceEnquiryMessage({
                serviceName: formData.service || "a service",
                customerName: formData.name,
                phone: formData.phone,
                preferredDate: formData.date,
                location: formData.location,
                note: formData.message,
              })}
              label="Or chat on WhatsApp"
              size="md"
            />
          </div>
        </form>
      </div>
    </div>
  );
}

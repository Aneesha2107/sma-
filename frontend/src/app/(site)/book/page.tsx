"use client";

import { useState } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { serviceEnquiryMessage } from "@/lib/whatsapp";

interface FormData {
  name: string;
  phone: string;
  service: string;
  date: string;
  location: string;
  message: string;
}

export default function BookPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = serviceEnquiryMessage({
      serviceName: formData.service || "a service",
      customerName: formData.name,
      phone: formData.phone,
      preferredDate: formData.date,
      location: formData.location,
      note: formData.message,
    });
    window.open(
      `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "9545247280"}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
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
            Fill in your details and continue to WhatsApp to confirm your booking.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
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
              className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D36F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1ebe65] focus-visible:outline-2 focus-visible:outline-2-offset-2 focus-visible:outline-[#25D36F]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2.01C6.49 2.01 2.02 6.48 2.02 12.03c0 2.12.56 4.16 1.62 5.92l-1.05 3.77a.76.76 0 0 0 .95.95l3.86-1.11c1.68 1.02 3.6 1.54 5.61 1.54 5.55 0 10.04-4.47 10.04-10.02S17.6 2.01 12.04 2.01z" />
              </svg>
              Continue on WhatsApp
            </button>
          </div>

          <p className="text-center text-xs text-muted">
            You&apos;ll be redirected to WhatsApp to confirm your enquiry. You can also{" "}
            <a
              href={`tel:${process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "+91-9545247280"}`}
              className="text-foreground underline"
            >
              call us directly
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}

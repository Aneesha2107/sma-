"use client";

import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { serviceEnquiryMessage } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";

export function FinalCTA() {
  return (
    <section className="py-24 bg-foreground text-background">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl font-medium tracking-tight sm:text-5xl">
            Ready for your next look?
          </h2>
          <p className="mt-4 text-lg text-charcoal-light">
            Let&apos;s create something beautiful together.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <WhatsAppButton
            message={serviceEnquiryMessage({ serviceName: "a service enquiry" })}
            label="Book on WhatsApp"
            size="lg"
          />

          <a
            href={`tel:${SITE_CONFIG.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal-light/30 px-8 py-3.5 text-base font-medium text-background transition-colors hover:bg-charcoal-light/10"
          >
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

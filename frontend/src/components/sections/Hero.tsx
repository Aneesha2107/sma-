import Image from "next/image";
"use client";

import { motion } from "framer-motion";
import { LinkButton } from "@/components/ui/LinkButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { serviceEnquiryMessage } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-screen">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('https://placehold.co/1600x1000/f5f0e6/333333?text=Hero+Image+Pending')",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-heading text-5xl font-medium tracking-tight sm:text-6xl md:text-7xl">
            {SITE_CONFIG.name}
          </h1>
          <p className="mt-4 text-lg font-light tracking-widest sm:text-xl">
            {SITE_CONFIG.tagline}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <WhatsAppButton
            message={serviceEnquiryMessage({ serviceName: "general enquiry" })}
            label="Book an Appointment"
            size="lg"
          />
          <LinkButton
            href="/academy"
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:bg-white/10"
          >
            Explore Academy
          </LinkButton>
        </motion.div>
      </div>
    </section>
  );
}

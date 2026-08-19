"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedServices } from "@/lib/data";

export function ServicesPreview() {
  const services = getFeaturedServices().filter((s) => s.type === "makeup");

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Makeup Services"
          subtitle="Professional makeup artistry tailored to every occasion."
          align="center"
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {services.slice(0, 6).map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/makeup"
            className="inline-flex items-center text-sm font-medium text-foreground hover:text-accent"
          >
            View All Makeup Services
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

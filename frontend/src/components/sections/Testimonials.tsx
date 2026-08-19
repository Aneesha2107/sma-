"use client";

import { motion } from "framer-motion";
import type { Testimonial } from "@/types";
import { TESTIMONIALS } from "@/lib/data";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="rounded-xl bg-cream p-8 h-full">
      <div className="mb-4 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`text-sm ${i < (testimonial.rating ?? 0) ? "text-yellow-400" : "text-border"}`}
          >
            &#9733;
          </span>
        ))}
      </div>
      <p className="font-serif text-lg italic text-foreground">
        &ldquo;{testimonial.comment}&rdquo;
      </p>
      {testimonial.name && testimonial.name !== "" && (
        <p className="mt-4 text-sm font-medium text-foreground">
          &mdash; {testimonial.name}
        </p>
      )}
      {testimonial.service && (
        <p className="text-xs text-muted">{testimonial.service}</p>
      )}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            What Clients Say
          </h2>
          <p className="mt-4 text-sm text-muted">
            Real feedback from real clients. Placeholder content &mdash; testimonials
            will appear here once provided by the business owner.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

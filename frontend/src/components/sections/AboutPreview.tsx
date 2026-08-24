"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ACHIEVEMENTS, BUSINESS_STATS } from "@/lib/data";

export function AboutPreview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] max-w-md"
          >
            <Image
              src="https://placehold.co/600x750/f5f0e6/333333?text=Artist+Photo+Pending"
              alt="Portrait of Shila"
              fill
              className="rounded-xl object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              The Artist Behind Shila&apos;s Makeover &amp; Academy
            </h2>

            <p className="mt-4 text-muted">
              A professional makeup artist and beautician with 5+ years of experience,
              serving clients across Yavatmal and beyond. Creator of beauty content
              on Instagram and YouTube, educator, and entrepreneur dedicated to
              elevating the art of makeup.
            </p>

            <div className="mt-6 flex flex-wrap gap-6 text-center">
              {BUSINESS_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-medium text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-sm">
              <span className="rounded-full bg-cream px-3 py-1 text-xs text-foreground">
                Makeup Artist
              </span>
              <span className="rounded-full bg-cream px-3 py-1 text-xs text-foreground">
                Beautician
              </span>
              <span className="rounded-full bg-cream px-3 py-1 text-xs text-foreground">
                Educator
              </span>
              <span className="rounded-full bg-cream px-3 py-1 text-xs text-foreground">
                Entrepreneur
              </span>
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center text-sm font-medium text-foreground hover:text-accent"
              >
                Meet Shila
                <span className="ml-2">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

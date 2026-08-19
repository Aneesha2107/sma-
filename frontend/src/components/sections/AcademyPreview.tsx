"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { COURSES } from "@/lib/data";

export function AcademyPreview() {
  const course = COURSES.find((c) => c.featured) || COURSES[0];

  if (!course) return null;

  return (
    <section className="py-20 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
              },
            },
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src={course.image || "https://placehold.co/800x600/f5f0e6/333333?text=Academy+Image+Pending"}
              alt={course.title}
              width={800}
              height={600}
              className="rounded-xl"
            />
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Professional Makeup Training
            </h2>

            <p className="text-muted">{course.description}</p>

            <div className="flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-1.5 text-muted">
                <span className="text-accent">•</span> {course.duration}
              </span>
              <span className="flex items-center gap-1.5 text-muted">
                <span className="text-accent">•</span> Hands-on Training
              </span>
              <span className="flex items-center gap-1.5 text-muted">
                <span className="text-accent">•</span> Professional Certificate
              </span>
              <span className="flex items-center gap-1.5 text-muted">
                <span className="text-accent">•</span> Small Batches
              </span>
            </div>

            {course.highlights && course.highlights.length > 0 && (
              <ul className="space-y-1.5 text-sm">
                {course.highlights.slice(0, 4).map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-0.5 text-accent">•</span>
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <Link
              href="/academy"
              className="inline-block rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Explore Academy
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

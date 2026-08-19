"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { getFeaturedGallery } from "@/lib/data";

export function FeaturedWork() {
  const items = getFeaturedGallery(8);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Featured Work
          </h2>
          <p className="mt-4 text-sm text-muted">
            A glimpse of bridal transformations, makeup artistry, and academy moments.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Link href={`/gallery`} className="group block">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-cream">
                  <Image
                    src={item.image || "https://placehold.co/400x400/f5f0e6/333333?text=Pending"}
                    alt={item.title}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                  />
                </div>
                <p className="mt-2 text-xs text-muted">{item.title}</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center text-sm font-medium text-foreground hover:text-accent"
          >
            View Full Gallery
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

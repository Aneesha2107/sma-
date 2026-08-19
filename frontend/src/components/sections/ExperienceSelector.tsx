"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, BookOpen, Grid3x3 } from "lucide-react";

interface ExperienceCardProps {
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: ReactNode;
  delay?: number;
}

function ExperienceCard({ title, description, cta, href, icon, delay = 0 }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="group"
    >
      <Link
        href={href}
        className="flex h-full flex-col rounded-2xl bg-cream p-8 no-underline transition-all duration-300 hover:bg-cream/80 hover:shadow-lg"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent">
          {icon}
        </div>
        <h3 className="font-heading text-xl font-medium text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted">{description}</p>
        <span className="mt-4 text-sm font-medium text-accent">
          {cta} →
        </span>
      </Link>
    </motion.div>
  );
}

export function ExperienceSelector() {
  const items = [
    {
      title: "Get Your Look",
      description: "Professional makeup and beauty services tailored to your unique style.",
      cta: "Explore Services",
      href: "/makeup",
      icon: <Sparkles size={24} />,
      delay: 0,
    },
    {
      title: "Learn the Art",
      description: "Professional makeup training and certification for aspiring artists.",
      cta: "Explore Academy",
      href: "/academy",
      icon: <BookOpen size={24} />,
      delay: 1,
    },
    {
      title: "Explore Our Work",
      description: "Bridal transformations, makeup looks, student work, and events.",
      cta: "View Gallery",
      href: "/gallery",
      icon: <Grid3x3 size={24} />,
      delay: 2,
    },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 0.1 },
            },
          }}
        >
          {items.map((item) => (
            <ExperienceCard key={item.title} {...item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

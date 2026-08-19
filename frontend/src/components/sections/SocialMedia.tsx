"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { SITE_CONFIG } from "@/lib/site";

export function SocialMedia() {
  const socialLinks = [
    {
      name: "Instagram",
      icon: <SocialIcon platform="instagram" size={20} />,
      href: SITE_CONFIG.social.instagram,
      handle: "@shilas_makeover_",
    },
    {
      name: "YouTube",
      icon: <SocialIcon platform="youtube" size={20} />,
      href: SITE_CONFIG.social.youtube,
      handle: "Shila's Makeover",
    },
    {
      name: "Facebook",
      icon: <SocialIcon platform="facebook" size={20} />,
      href: SITE_CONFIG.social.facebook,
      handle: "@shilas_makeover_",
    },
  ];

  return (
    <section className="py-20 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Follow the Journey
          </h2>
          <p className="mt-4 text-sm text-muted">
            Behind-the-scenes, tutorials, transformations, and academy updates.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <motion.div
            className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            {socialLinks.map((social) => (
              <motion.div
                key={social.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-xl border border-border bg-background p-5 text-center no-underline hover:bg-cream hover:shadow-lg transition-all duration-200"
                >
                  {social.icon}
                  <div>
                    <p className="text-sm font-medium text-foreground">{social.name}</p>
                    <p className="text-xs text-muted">{social.handle}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

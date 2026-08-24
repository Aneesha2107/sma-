"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface NavItemProps {
  href: string;
  label: string;
  onClick?: () => void;
}

function NavItem({ href, label, onClick }: NavItemProps) {
  return (
    <Link href={href} onClick={onClick} className="relative py-2 text-sm font-medium text-foreground transition-colors hover:text-accent">
      {label}
      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-200 group-hover:w-full" />
      <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-accent transition-all duration-200" />
    </Link>
  );
}

function MobileNavItem({ href, label, onClick }: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block py-3 text-lg font-medium text-foreground hover:text-accent"
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 shadow-sm backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-heading text-xl font-medium text-foreground">
          {SITE_CONFIG.name}
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
          {NAV_LINKS.map((link) => (
            <NavItem key={link.href} href={link.href} label={link.label} />
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="p-2 text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-2-offset-2 focus-visible:outline-foreground rounded-full"
            aria-label="Open menu"
            aria-expanded={isOpen}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex h-full flex-col pt-16 pb-8">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-2-offset-2 focus-visible:outline-foreground rounded-full"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>

              <nav className="flex-1 space-y-1 px-6">
                {NAV_LINKS.map((link) => (
                  <MobileNavItem
                    key={link.href}
                    href={link.href}
                    label={link.label}
                    onClick={() => setIsOpen(false)}
                  />
                ))}
              </nav>

              <div className="px-6 pt-6">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D36F] px-6 py-3 text-sm font-medium text-white hover:bg-[#1ebe65] focus-visible:outline-2 focus-visible:outline-2-offset-2 focus-visible:outline-[#25D36F]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

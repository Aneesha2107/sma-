import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-cream pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <h3 className="font-heading text-lg font-medium text-foreground">
              {SITE_CONFIG.name}
            </h3>
            <p className="mt-3 text-xs text-muted">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="instagram" size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="youtube" size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="facebook" size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground">Services</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Bridal Makeup</li>
              <li>HD Makeup</li>
              <li>Party Makeup</li>
              <li>Hairstyling & Draping</li>
              <li>Beauty Treatments</li>
              <li>Makeup Academy</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-foreground">Contact</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-accent" />
                <span className="text-sm text-muted">{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

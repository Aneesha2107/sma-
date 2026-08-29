import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { SITE_CONFIG } from "@/lib/site";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="py-16">
      <Container>
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Contact
            </h1>
            <p className="mt-4 text-muted">
              Ready to book or enquire? Reach out on WhatsApp or call us directly.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone size={20} className="mt-1 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-muted hover:text-foreground"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={20} className="mt-1 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-muted hover:text-foreground"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={18} className="mt-1 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-muted">{SITE_CONFIG.address}</p>
                </div>
              </div>

              <div className="pt-4">
                <WhatsAppButton
                  message="Hi Shila! I'd like to get in touch."
                  label="Chat on WhatsApp"
                  size="lg"
                />
              </div>

              <div className="flex gap-3 pt-4">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="instagram" size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="youtube" size={18} />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground hover:border-accent hover:text-accent"
              >
                <SocialIcon platform="facebook" size={18} />
              </a>
              </div>
            </div>

            <div>
              <div className="h-[400px] w-full overflow-hidden rounded-xl border border-border">
                <iframe
                  src={SITE_CONFIG.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Shila's Makeover & Academy location"
                />
              </div>
            </div>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-2xl">
            <EnquiryForm
              title="Send us an enquiry"
              description="Prefer to write to us? Send your enquiry below and we'll get back to you."
            />
          </div>
        </Container>
      </div>
  );
}

import Image from "next/image";
import type { ReactNode } from "react";
import type { Service } from "@/types";
import { whatsappServiceUrl } from "@/lib/whatsapp";

interface ServiceCardProps {
  service: Service;
  showWhatsApp?: boolean;
}

export function ServiceCard({ service, showWhatsApp = true }: ServiceCardProps) {
  return (
    <div className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream">
        <Image
          src={service.image || "/placeholder-service.jpg"}
          alt={service.name}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-heading text-lg font-medium text-foreground">{service.name}</h3>
        <p className="mt-1 text-sm text-muted">{service.shortDescription}</p>

        {service.startingPrice ? (
          <p className="mt-2 text-sm font-medium text-foreground">
            From ₹{service.startingPrice.toLocaleString()}
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted">Contact for pricing</p>
        )}

        {showWhatsApp && (
          <a
            key={service.id}
            href={whatsappServiceUrl(service.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D36F] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#1ebe65] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D36F]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.04 2.01C6.49 2.01 2.02 6.48 2.02 12.03c0 2.12.56 4.16 1.62 5.92l-1.05 3.77a.76.76 0 0 0 .95.95l3.86-1.11c1.68 1.02 3.6 1.54 5.61 1.54 5.55 0 10.04-4.47 10.04-10.02S17.6 2.01 12.04 2.01z" />
            </svg>
            Book via WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

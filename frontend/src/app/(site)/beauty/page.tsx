import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BEAUTY_SERVICES } from "@/lib/data";

export default function BeautyPage() {
  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          title="Beauty Services"
          subtitle="Rejuvenating beauty treatments for your skin, hair, and nails."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BEAUTY_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </div>
  );
}

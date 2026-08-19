import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MAKEUP_SERVICES } from "@/lib/data";

export default function MakeupPage() {
  return (
    <div className="py-16">
      <Container>
        <SectionHeading
          title="Makeup Services"
          subtitle="Professional makeup artistry tailored to every occasion and expression."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {MAKEUP_SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </div>
  );
}

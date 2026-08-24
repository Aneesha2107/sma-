import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { academyEnquiryMessage } from "@/lib/whatsapp";
import { COURSES } from "@/lib/data";
import {
  Clock,
  GraduationCap,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react";

export default function AcademyPage() {
  const course = COURSES.find((c) => c.featured) || COURSES[0];

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted">No courses available at this time.</p>
      </div>
    );
  }

  const highlights = course.highlights ?? [];
  const features = [
    {
      icon: <Clock size={20} className="text-accent" />,
      title: "Beginner & Advance Learning",
      desc: "From foundational techniques to advanced artistry — no prior experience required.",
    },
    {
      icon: <GraduationCap size={20} className="text-accent" />,
      title: "Hands-on Practical Training",
      desc: "Work directly on models with personalised, one-on-one guidance.",
    },
    {
      icon: <Users size={20} className="text-accent" />,
      title: "Small Batch Learning",
      desc: "Maximum 15 students per batch ensures individual attention.",
    },
    {
      icon: <Award size={20} className="text-accent" />,
      title: "Professional Certification",
      desc: "Earn a recognised certificate upon course completion.",
    },
    {
      icon: <CheckCircle2 size={20} className="text-accent" />,
      title: "Post-Course Support",
      desc: "Ongoing professional guidance, job referrals, and portfolio review.",
    },
  ];

  return (
    <>
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Learn Professional Makeup &amp; Build Your Career
            </h1>
            <p className="mt-6 text-sm uppercase tracking-widest text-muted">
              {course.duration} &middot; Hands-on Training &middot; Professional Certificate &middot; Small Batches
            </p>
          </div>

          <div className="mt-10 text-center">
            <WhatsAppButton
              message={academyEnquiryMessage()}
              label="Enquire About the Course"
              size="lg"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-medium text-foreground">
            About the Academy
          </h2>
          <p className="mt-4 text-muted">
            {course.description}
          </p>

          <p className="mt-4 text-sm italic text-muted">
            Curriculum details will be added once the owner provides them.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
            <div className="rounded-lg bg-cream p-4">
              <p className="font-heading text-2xl font-medium text-foreground">
                {course.duration}
              </p>
              <p className="text-xs uppercase tracking-wider text-muted">
                Duration
              </p>
            </div>
            {course.feeRange && (
              <div className="rounded-lg bg-cream p-4">
                <p className="font-heading text-2xl font-medium text-foreground">
                  ₹{course.feeRange.min.toLocaleString()}–{course.feeRange.max.toLocaleString()}
                </p>
                <p className="text-xs uppercase tracking-wider text-muted">
                  Course Fee
                </p>
              </div>
            )}
            <div className="rounded-lg bg-cream p-4">
              <p className="font-heading text-2xl font-medium text-foreground">
                {course.maxStudents}
              </p>
              <p className="text-xs uppercase tracking-wider text-muted">
                Max Students
              </p>
            </div>
            <div className="rounded-lg bg-cream p-4">
              <Award size={24} className="mx-auto text-accent" />
              <p className="text-xs uppercase tracking-wider text-muted mt-1">
                Certificate
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-medium text-foreground">
            What You&apos;ll Learn
          </h2>
          <p className="mt-2 text-sm text-muted">
            Curriculum will be added once verified.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex gap-4 rounded-xl bg-background p-6"
              >
                {feature.icon}
                <div>
                  <h3 className="font-medium text-foreground">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-medium text-foreground">
            Recommended Product Suppliers
          </h2>
          <p className="mt-4 text-sm text-muted">
            The academy partners with trusted suppliers to provide students with
            quality products at discounted rates. A list of recommended suppliers
            will be shared with enrolled students. Supplier details will be
            added here.
          </p>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-medium text-foreground">
            Student Showcase
          </h2>
          <p className="mt-4 text-sm text-muted">
            Student work and transformations will appear here once the academy
            begins accepting students.
          </p>
        </div>
      </section>

      <section className="py-20 bg-foreground text-background">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-medium sm:text-4xl">
            Ready to Start Your Makeup Career?
          </h2>
          <p className="mt-4 text-sm text-charcoal-light">
            Send us a quick enquiry and we&apos;ll get back to you about the next
            available batch.
          </p>
          <div className="mt-8">
            <WhatsAppButton
              message={academyEnquiryMessage()}
              label="Enquire About the Course"
              size="lg"
            />
          </div>
        </div>
      </section>
    </>
  );
}

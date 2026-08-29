import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { COURSES } from "@/lib/data";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EnrollButton } from "@/components/enrollment/EnrollButton";
import { academyEnquiryMessage } from "@/lib/whatsapp";
import { Clock, GraduationCap, Users, Award, FileText, Calendar } from "lucide-react";

interface CoursePageProps {
  params: Promise<{ course: string }>;
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { course: slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <div className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/academy"
          className="inline-flex items-center text-sm text-muted hover:text-foreground"
        >
          &larr; Back to Academy
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {course.title}
            </h1>
            <p className="mt-4 text-sm uppercase tracking-widest text-muted">
              {course.duration} &middot; Professional Certificate &middot; Small Batches
            </p>

            <div className="mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-cream">
              <Image
                src={course.image || "https://placehold.co/1200x675/f5f0e6/333333?text=Course+Image+Pending"}
                alt={course.title}
                width={1200}
                height={675}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-8">
              <h2 className="font-heading text-xl font-medium text-foreground">
                Course Description
              </h2>
              <p className="mt-3 text-muted">{course.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="font-heading text-xl font-medium text-foreground">
                Curriculum
              </h2>
              <p className="mt-3 text-sm italic text-muted">
                Detailed curriculum will be provided here once the course content
                is finalized and verified by the business owner.
              </p>
            </div>

            <div className="mt-8">
              <h2 className="font-heading text-xl font-medium text-foreground">
                Course Highlights
              </h2>
              {course.highlights && (
                <ul className="mt-3 space-y-2">
                  {course.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-0.5 text-accent">•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6 rounded-xl bg-cream p-6">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-accent" />
                <span className="text-sm">Duration: {course.duration}</span>
              </div>

              {course.feeRange && (
                <div className="flex items-center gap-2">
                  <GraduationCap size={18} className="text-accent" />
                  <span className="text-sm">
                    Fee: ₹{course.feeRange.min.toLocaleString()}–{course.feeRange.max.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Users size={18} className="text-accent" />
                <span className="text-sm">Max {course.maxStudents} students</span>
              </div>

              <div className="flex items-center gap-2">
                <Award size={18} className="text-accent" />
                <span className="text-sm">Professional Certificate</span>
              </div>

              {course.available && (
                <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">
                  Enrollment Open
                </span>
              )}

              <EnrollButton
                courseSlug={course.slug}
                courseTitle={course.title}
                className="w-full"
              />

              <WhatsAppButton
                message={academyEnquiryMessage()}
                label="Enquire Now"
                size="lg"
                className="w-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <h2 className="font-heading text-xl font-medium text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm italic text-muted">
            FAQ section will be added once common questions are collected from
            prospective students.
          </p>
        </div>
      </div>
    </div>
  );
}

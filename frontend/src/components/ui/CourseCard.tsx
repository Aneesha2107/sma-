import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/types";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { academyEnquiryMessage } from "@/lib/whatsapp";
import { Clock, GraduationCap, Users } from "lucide-react";

interface CourseCardProps {
  course: Course;
  featured?: boolean;
}

export function CourseCard({ course, featured = false }: CourseCardProps) {
  return (
    <div
      className={`group flex flex-col ${
        featured ? "md:flex-row md:gap-8" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl bg-cream ${
          featured ? "md:w-2/5 aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={course.image || "/placeholder-course.jpg"}
          alt={course.title}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes={featured ? "(max-width: 768px) 100vw, 40vw" : "(max-width: 768px) 100vw, 33vw"}
        />
      </div>

      <div
        className={`mt-6 flex flex-1 flex-col ${
          featured ? "md:mt-0" : ""
        }`}
      >
        <h3 className="font-heading text-xl font-medium text-foreground">
          {course.title}
        </h3>

        <p className="mt-3 text-sm text-muted">{course.description}</p>

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Clock size={14} className="text-accent" />
            {course.duration}
          </span>
          {course.feeRange && (
            <span className="flex items-center gap-1">
              <GraduationCap size={14} className="text-accent" />
              ₹{course.feeRange.min.toLocaleString()}–{course.feeRange.max.toLocaleString()}
            </span>
          )}
          {course.maxStudents && (
            <span className="flex items-center gap-1">
              <Users size={14} className="text-accent" />
              Max {course.maxStudents} students
            </span>
          )}
        </div>

        {course.highlights && course.highlights.length > 0 && (
          <ul className="mt-3 space-y-1 text-xs text-muted">
            {course.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="mt-0.5 text-accent">•</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6">
          <WhatsAppButton
            message={academyEnquiryMessage()}
            label="Enquire About the Course"
            size="sm"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { submitEnrollment } from "@/lib/enrollment";

interface EnrollButtonProps {
  courseSlug: string;
  courseTitle: string;
  className?: string;
}

type Status = "idle" | "loading" | "success" | "error";

export function EnrollButton({
  courseSlug,
  courseTitle,
  className = "",
}: EnrollButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading: authLoading } = useAuth();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleEnroll() {
    if (authLoading) return;

    if (!user) {
      router.push(`/login?from=${encodeURIComponent(pathname)}`);
      return;
    }

    setStatus("loading");
    setError("");
    try {
      await submitEnrollment({ course_slug: courseSlug });
      setStatus("success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      // 409 means an active request already exists — treat as a friendly state.
      if (message.toLowerCase().includes("already")) {
        setStatus("success");
        return;
      }
      setStatus("error");
      setError(message);
    }
  }

  if (status === "success") {
    return (
      <div
        className={`rounded-full border border-accent/40 bg-accent/10 px-4 py-3 text-center text-sm font-medium text-accent ${className}`}
      >
        Enrollment request received for “{courseTitle}”. We&apos;ll be in touch!
      </div>
    );
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={handleEnroll}
        disabled={status === "loading" || authLoading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" && (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {!user ? "Login to Enroll" : status === "loading" ? "Enrolling…" : "Enroll Now"}
      </button>
      {!user && !authLoading && (
        <p className="mt-2 text-center text-xs text-muted">
          <a
            href={`/register?from=${encodeURIComponent(pathname)}`}
            className="text-accent underline-offset-2 hover:underline"
          >
            Create an account
          </a>{" "}
          to enroll in this course.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-2 text-center text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

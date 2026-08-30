import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "amber" | "info" | "success" | "danger";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-secondary text-muted",
  amber: "bg-accent/10 text-accent",
  info: "bg-primary/10 text-primary",
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  danger: "bg-destructive/10 text-destructive",
};

export function StatusBadge({
  label,
  tone,
  className,
}: {
  label: string;
  tone: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        toneClasses[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}

export function enquiryStatusTone(status: string): BadgeTone {
  switch (status) {
    case "Pending":
      return "amber";
    case "Reviewed":
    case "Contacted":
      return "info";
    case "Closed":
    return "neutral";
    default:
      return "neutral";
  }
}

export function enrollmentStatusTone(status: string): BadgeTone {
  switch (status) {
    case "PENDING":
      return "amber";
    case "APPROVED":
    case "ENROLLED":
      return "info";
    case "COMPLETED":
      return "success";
    case "CANCELLED":
      return "danger";
    default:
      return "neutral";
  }
}

export function completionStatusTone(status: string): BadgeTone {
  switch (status) {
    case "NOT_STARTED":
      return "neutral";
    case "IN_PROGRESS":
      return "amber";
    case "COMPLETED":
      return "success";
    default:
      return "neutral";
  }
}

export function roleTone(role: string): BadgeTone {
  return role === "ADMIN" ? "info" : "neutral";
}

export function paymentStatusTone(status: string): BadgeTone {
  switch (status) {
    case "PAID":
    case "VERIFIED":
      return "success";
    case "PENDING":
    case "PROCESSING":
      return "amber";
    case "FAILED":
      return "danger";
    case "REFUNDED":
      return "neutral";
    default:
      return "neutral";
  }
}

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card/50 px-6 py-12 text-center">
      {icon && <div className="text-muted">{icon}</div>}
      <p className="font-medium text-foreground">{title}</p>
      {description && <p className="text-sm text-muted">{description}</p>}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
    >
      <p>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 font-medium underline underline-offset-2 hover:opacity-80"
        >
          Try again
        </button>
      )}
    </div>
  );
}

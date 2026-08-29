"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  MessageSquare,
  Clock,
  GraduationCap,
  CheckCircle2,
  Hourglass,
  Award,
} from "lucide-react";
import { getAdminStats } from "@/lib/admin";
import type { AdminStats } from "@/types";
import { ErrorState } from "@/components/ui/StatusBadge";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  function load() {
    getAdminStats()
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const cards = stats
    ? [
        {
          label: "Total Users",
          value: stats.total_users,
          icon: <Users size={20} />,
          href: "/admin/students",
        },
        {
          label: "Total Enquiries",
          value: stats.total_enquiries,
          icon: <MessageSquare size={20} />,
          href: "/admin/enquiries",
        },
        {
          label: "Pending Enquiries",
          value: stats.pending_enquiries,
          icon: <Clock size={20} />,
          href: "/admin/enquiries",
        },
        {
          label: "Total Enrollments",
          value: stats.total_enrollments,
          icon: <GraduationCap size={20} />,
          href: "/admin/enrollments",
        },
        {
          label: "Pending Enrollments",
          value: stats.pending_enrollments,
          icon: <Hourglass size={20} />,
          href: "/admin/enrollments",
        },
        {
          label: "Approved / Enrolled",
          value: stats.approved_enrolled_students,
          icon: <CheckCircle2 size={20} />,
          href: "/admin/enrollments",
        },
        {
          label: "Completed Students",
          value: stats.completed_students,
          icon: <Award size={20} />,
          href: "/admin/enrollments",
        },
      ]
    : [];

  return (
    <div>
      <div>
        <h1 className="font-heading text-2xl font-medium text-foreground">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted">
          Overview of students, enquiries, and enrollments.
        </p>
      </div>

      {error && (
        <div className="mt-6">
          <ErrorState message={error} onRetry={load} />
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-xl border border-border bg-card"
              />
            ))
          : cards.map((card) => (
              <Link
                key={card.label}
                href={card.href}
                className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-accent"
              >
                <div className="flex items-center gap-2 text-accent">
                  {card.icon}
                  <span className="text-xs uppercase tracking-wider text-muted">
                    {card.label}
                  </span>
                </div>
                <p className="mt-3 font-heading text-3xl font-medium text-foreground">
                  {card.value}
                </p>
              </Link>
            ))}
      </div>

      <div className="mt-10 rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="font-heading text-lg font-medium text-foreground">
          Quick actions
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Link
            href="/admin/enquiries"
            className="flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-center text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <MessageSquare size={16} /> Manage Enquiries
          </Link>
          <Link
            href="/admin/enrollments"
            className="flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-center text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <GraduationCap size={16} /> Manage Enrollments
          </Link>
          <Link
            href="/admin/students"
            className="flex items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-center text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Users size={16} /> View Students
          </Link>
        </div>
      </div>
    </div>
  );
}

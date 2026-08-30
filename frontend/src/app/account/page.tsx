"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { Container } from "@/components/ui/Container";
import { PaymentButton } from "@/components/payment/PaymentButton";
import { getMyEnquiries } from "@/lib/enquiry";
import { getMyEnrollments } from "@/lib/enrollment";
import { getMyPayments } from "@/lib/payments";
import type { UserEnquiry, UserEnrollment, UserPayment } from "@/types";

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
}

function StatusPill({ label, tone }: { label: string; tone: "neutral" | "accent" }) {
  return (
    <span
      className={
        "inline-block rounded-full px-2.5 py-0.5 text-xs font-medium " +
        (tone === "accent"
          ? "bg-accent/10 text-accent"
          : "bg-secondary text-foreground")
      }
    >
      {label}
    </span>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  const [enquiries, setEnquiries] = useState<UserEnquiry[] | null>(null);
  const [enrollments, setEnrollments] = useState<UserEnrollment[] | null>(null);
  const [payments, setPayments] = useState<UserPayment[] | null>(null);
  const [listError, setListError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?from=${encodeURIComponent("/account")}`);
    }
  }, [loading, user, router]);

  useEffect(() => {
    if (!user) return;
    let active = true;
    Promise.all([getMyEnquiries(), getMyEnrollments(), getMyPayments()])
      .then(([eq, en, pay]) => {
        if (!active) return;
        setEnquiries(eq);
        setEnrollments(en);
        setPayments(pay);
      })
      .catch((err: Error) => {
        if (active) setListError(err.message);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const refreshPayments = () => {
    getMyPayments()
      .then((pay) => setPayments(pay))
      .catch((err: Error) => setListError(err.message));
  };

  if (loading || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </main>
    );
  }

  const initials =
    (user.full_name?.slice(0, 2) ?? user.email.slice(0, 2)).toUpperCase();

  return (
    <main className="min-h-screen bg-background py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-medium text-accent-foreground">
              {initials}
            </div>
            <div>
              <h1 className="font-heading text-2xl font-medium text-foreground">
                {user.full_name ?? "Your account"}
              </h1>
              <p className="text-sm text-muted">{user.email}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">
                {user.role} member
              </p>
            </div>
          </div>

          {listError && (
            <p role="alert" className="mt-6 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {listError}
            </p>
          )}

          {/* My Enquiries */}
          <section className="mt-10">
            <h2 className="font-heading text-xl font-medium text-foreground">
              My Enquiries
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
              {enquiries === null ? (
                <div className="p-6 text-sm text-muted">Loading…</div>
              ) : enquiries.length === 0 ? (
                <div className="p-6 text-sm text-muted">
                  You have not submitted any enquiries yet.
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {enquiries.map((eq) => (
                    <li key={eq.id} className="p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-foreground">
                          {eq.subject || eq.message.slice(0, 60)}
                        </p>
                        <StatusPill label={eq.status} tone="neutral" />
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                        <span>Type: {eq.enquiry_type}</span>
                        <span>Submitted: {formatDate(eq.created_at)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* My Courses / Enrollments */}
          <section className="mt-10">
            <h2 className="font-heading text-xl font-medium text-foreground">
              My Courses
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
              {enrollments === null ? (
                <div className="p-6 text-sm text-muted">Loading…</div>
              ) : enrollments.length === 0 ? (
                <div className="p-6 text-sm text-muted">
                  You are not enrolled in any courses yet.
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {enrollments.map((en) => {
                    const paid =
                      payments?.some(
                        (p) =>
                          p.enrollment_id === en.id &&
                          (p.status === "PAID" || p.status === "VERIFIED"),
                      ) ?? false;
                    const canPay =
                      !paid && en.status !== "CANCELLED";
                    return (
                      <li key={en.id} className="p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-medium text-foreground">
                            {en.course?.title ?? `Course #${en.course_id}`}
                          </p>
                          <StatusPill label={en.status} tone="accent" />
                        </div>
                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                          <span>Completion: {en.completion_status}</span>
                          <span>Enrolled: {formatDate(en.created_at)}</span>
                        </div>
                        {canPay && (
                          <div className="mt-3">
                            <PaymentButton
                              enrollmentId={en.id}
                              onPaid={refreshPayments}
                            />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <div className="mt-4">
              <Link
                href="/academy"
                className="text-sm font-medium text-accent underline-offset-2 hover:underline"
              >
                Browse courses →
              </Link>
            </div>
          </section>

          {user.role === "admin" && (
            <Link
              href="/admin"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Go to admin dashboard →
            </Link>
          )}

          {/* My Payments */}
          <section className="mt-10">
            <h2 className="font-heading text-xl font-medium text-foreground">
              My Payments
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-card">
              {payments === null ? (
                <div className="p-6 text-sm text-muted">Loading…</div>
              ) : payments.length === 0 ? (
                <div className="p-6 text-sm text-muted">
                  You have not made any payments yet.
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  {payments.map((p) => (
                    <li key={p.id} className="p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-medium text-foreground">
                          {p.enrollment?.course?.title ??
                            `Enrollment #${p.enrollment_id ?? ""}`}
                        </p>
                        <StatusPill
                          label={p.status}
                          tone={p.status === "PAID" || p.status === "VERIFIED" ? "accent" : "neutral"}
                        />
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                        <span>
                          Amount: {p.currency} {p.amount}
                        </span>
                        <span>Paid: {formatDate(p.created_at)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <div className="mt-8">
            <LogoutButton />
          </div>
        </div>
      </Container>
    </main>
  );
}

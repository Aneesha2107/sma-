"use client";

import { useEffect, useMemo, useState } from "react";
import { CreditCard } from "lucide-react";
import { getAdminPayments } from "@/lib/admin";
import type { AdminPayment, PaymentStatus } from "@/types";
import {
  EmptyState,
  ErrorState,
  StatusBadge,
  paymentStatusTone,
} from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";

const STATUS_OPTIONS: PaymentStatus[] = [
  "PENDING",
  "PROCESSING",
  "PAID",
  "FAILED",
  "REFUNDED",
  "VERIFIED",
];

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
}

function formatAmount(payment: AdminPayment) {
  const amount = Number(payment.amount);
  const formatted = Number.isFinite(amount)
    ? amount.toLocaleString(undefined, { minimumFractionDigits: 2 })
    : String(payment.amount);
  return `${payment.currency} ${formatted}`;
}

export default function AdminPaymentsPage() {
  const [items, setItems] = useState<AdminPayment[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "All">(
    "All",
  );
  const [selected, setSelected] = useState<AdminPayment | null>(null);

  function load() {
    getAdminPayments()
      .then((data) => {
        setItems(data);
        setError("");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const filtered = useMemo(() => {
    if (!items) return [];
    return statusFilter === "All"
      ? items
      : items.filter((p) => p.status === statusFilter);
  }, [items, statusFilter]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-medium text-foreground">
            Payments
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review payments received from students.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-accent disabled:opacity-60"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <div className="mt-6 max-w-xs">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Status</span>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as PaymentStatus | "All")
            }
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="All">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6">
        {error && <ErrorState message={error} onRetry={load} />}

        {!error && loading && (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-xl border border-border bg-card"
              />
            ))}
          </div>
        )}

        {!error && !loading && filtered.length === 0 && (
          <EmptyState
            icon={<CreditCard size={28} />}
            title="No payments found"
            description="Payments will appear here as students complete checkout."
          />
        )}

        {!error && !loading && filtered.length > 0 && (
          <ul className="space-y-3">
            {filtered.map((payment) => (
              <li
                key={payment.id}
                className="rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-foreground">
                        {payment.enrollment?.course?.title ??
                          `Enrollment #${payment.enrollment_id ?? ""}`}
                      </span>
                      <StatusBadge
                        label={payment.status}
                        tone={paymentStatusTone(payment.status)}
                      />
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">
                      {payment.user
                        ? `${payment.user.full_name} · ${payment.user.email}`
                        : `User #${payment.user_id}`}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span>{formatAmount(payment)}</span>
                      <span>Paid: {formatDate(payment.created_at)}</span>
                      {payment.provider_payment_id && (
                        <span>Ref: {payment.provider_payment_id}</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(payment)}
                    className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-accent"
                  >
                    View
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={`Payment #${selected?.id ?? ""}`}
      >
        {selected && (
          <div className="space-y-4">
            <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <Field
                label="Student"
                value={
                  selected.user
                    ? selected.user.full_name
                    : `User #${selected.user_id}`
                }
              />
              <Field label="Email" value={selected.user?.email ?? "—"} />
              <Field
                label="Course"
                value={
                  selected.enrollment?.course?.title ??
                  `Enrollment #${selected.enrollment_id ?? ""}`
                }
              />
              <Field
                label="Amount"
                value={formatAmount(selected)}
              />
              <Field label="Status" value={selected.status} />
              <Field label="Paid" value={formatDate(selected.created_at)} />
              <Field
                label="Order ID"
                value={selected.razorpay_order_id ?? "—"}
              />
              <Field
                label="Payment ref"
                value={selected.provider_payment_id ?? "—"}
              />
              <Field label="Provider" value={selected.provider ?? "—"} />
            </dl>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-0.5 break-words text-foreground">{value}</dd>
    </div>
  );
}

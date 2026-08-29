"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { MessageSquare } from "lucide-react";
import {
  getAdminEnquiries,
  updateAdminEnquiry,
} from "@/lib/admin";
import type { EnquiryStatus, EnquiryType, UserEnquiry } from "@/types";
import {
  EmptyState,
  ErrorState,
  StatusBadge,
  enquiryStatusTone,
} from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";

const STATUS_OPTIONS: EnquiryStatus[] = [
  "Pending",
  "Reviewed",
  "Contacted",
  "Closed",
];
const TYPE_OPTIONS: (EnquiryType | "All")[] = [
  "All",
  "MAKEUP",
  "BEAUTY",
  "COURSE",
  "GENERAL",
  "OTHER",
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

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<UserEnquiry[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<EnquiryStatus | "All">("All");
  const [typeFilter, setTypeFilter] = useState<EnquiryType | "All">("All");

  const [selected, setSelected] = useState<UserEnquiry | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>("Pending");
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");
  const [success, setSuccess] = useState("");

  function load() {
    getAdminEnquiries()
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
    return items.filter((e) => {
      const statusOk = statusFilter === "All" || e.status === statusFilter;
      const typeOk = typeFilter === "All" || e.enquiry_type === typeFilter;
      return statusOk && typeOk;
    });
  }, [items, statusFilter, typeFilter]);

  function openDetail(enquiry: UserEnquiry) {
    setSelected(enquiry);
    setDraftStatus(enquiry.status);
    setUpdateError("");
  }

  async function saveStatus() {
    if (!selected) return;
    if (draftStatus === selected.status) return;
    setUpdating(true);
    setUpdateError("");
    try {
      const updated = await updateAdminEnquiry(selected.id, draftStatus);
      setItems((prev) =>
        prev ? prev.map((e) => (e.id === updated.id ? updated : e)) : prev,
      );
      setSelected(updated);
      setSuccess(`Enquiry #${updated.id} marked as ${updated.status}.`);
      window.setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setUpdateError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-medium text-foreground">
            Enquiries
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review and update customer enquiries.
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

      {success && (
        <p
          role="status"
          className="mt-4 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-400"
        >
          {success}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 flex-col gap-1 text-sm">
          <span className="text-muted">Status</span>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as EnquiryStatus | "All")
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
        <label className="flex flex-1 flex-col gap-1 text-sm">
          <span className="text-muted">Type</span>
          <select
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as EnquiryType | "All")
            }
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            {TYPE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t === "All" ? "All types" : t}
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
                className="h-20 animate-pulse rounded-xl border border-border bg-card"
              />
            ))}
          </div>
        )}

        {!error && !loading && filtered.length === 0 && (
          <EmptyState
            icon={<MessageSquare size={28} />}
            title="No enquiries found"
            description="Enquiries will appear here as customers submit them."
          />
        )}

        {!error && !loading && filtered.length > 0 && (
          <ul className="space-y-3">
            {filtered.map((enquiry) => (
              <li
                key={enquiry.id}
                className="rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-foreground">
                        {enquiry.subject || enquiry.message.slice(0, 60)}
                      </span>
                      <StatusBadge
                        label={enquiry.status}
                        tone={enquiryStatusTone(enquiry.status)}
                      />
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">
                      {enquiry.name} · {enquiry.email}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span>Type: {enquiry.enquiry_type}</span>
                      <span>Submitted: {formatDate(enquiry.created_at)}</span>
                      {enquiry.user && (
                        <span>Account: {enquiry.user.email}</span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDetail(enquiry)}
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
        title={`Enquiry #${selected?.id ?? ""}`}
      >
        {selected && (
          <div className="space-y-4">
            <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <Field label="Name" value={selected.name} />
              <Field label="Email" value={selected.email} />
              <Field label="Phone" value={selected.phone || "—"} />
              <Field label="Type" value={selected.enquiry_type} />
              <Field label="Submitted" value={formatDate(selected.created_at)} />
              <Field label="Account">
                {selected.user ? selected.user.email : "Guest / no account"}
              </Field>
            </dl>
            <div>
              <p className="text-sm font-medium text-foreground">Message</p>
              <p className="mt-1 whitespace-pre-wrap rounded-lg border border-border bg-background p-3 text-sm text-muted">
                {selected.message}
              </p>
            </div>

            <div>
              <label
                htmlFor="enquiry-status"
                className="block text-sm font-medium text-foreground"
              >
                Status
              </label>
              <select
                id="enquiry-status"
                value={draftStatus}
                onChange={(e) =>
                  setDraftStatus(e.target.value as EnquiryStatus)
                }
                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {updateError && (
              <p
                role="alert"
                className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
              >
                {updateError}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Close
              </button>
              <button
                type="button"
                onClick={saveStatus}
                disabled={updating || draftStatus === selected.status}
                className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? "Saving…" : "Save status"}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Field({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: ReactNode;
}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-0.5 text-foreground">{children ?? value}</dd>
    </div>
  );
}

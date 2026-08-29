"use client";

import { useEffect, useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import { getAdminEnrollments, updateAdminEnrollment } from "@/lib/admin";
import type {
  CompletionStatus,
  EnrollmentStatus,
  UserEnrollment,
} from "@/types";
import {
  EmptyState,
  ErrorState,
  StatusBadge,
  completionStatusTone,
  enrollmentStatusTone,
} from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";

const STATUS_OPTIONS: EnrollmentStatus[] = [
  "PENDING",
  "APPROVED",
  "ENROLLED",
  "COMPLETED",
  "CANCELLED",
];
const COMPLETION_OPTIONS: CompletionStatus[] = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "COMPLETED",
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

export default function AdminEnrollmentsPage() {
  const [items, setItems] = useState<UserEnrollment[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<EnrollmentStatus | "All">(
    "All",
  );
  const [completionFilter, setCompletionFilter] = useState<
    CompletionStatus | "All"
  >("All");
  const [courseFilter, setCourseFilter] = useState<string>("All");

  const [selected, setSelected] = useState<UserEnrollment | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnrollmentStatus>("PENDING");
  const [draftCompletion, setDraftCompletion] =
    useState<CompletionStatus>("NOT_STARTED");
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");
  const [success, setSuccess] = useState("");

  function load() {
    getAdminEnrollments()
      .then((data) => {
        setItems(data);
        setError("");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const courseOptions = useMemo(() => {
    if (!items) return [];
    const titles = new Set<string>();
    items.forEach((e) => {
      if (e.course?.title) titles.add(e.course.title);
    });
    return Array.from(titles).sort();
  }, [items]);

  const filtered = useMemo(() => {
    if (!items) return [];
    return items.filter((e) => {
      const statusOk = statusFilter === "All" || e.status === statusFilter;
      const compOk =
        completionFilter === "All" || e.completion_status === completionFilter;
      const courseOk =
        courseFilter === "All" || e.course?.title === courseFilter;
      return statusOk && compOk && courseOk;
    });
  }, [items, statusFilter, completionFilter, courseFilter]);

  function openDetail(enrollment: UserEnrollment) {
    setSelected(enrollment);
    setDraftStatus(enrollment.status);
    setDraftCompletion(enrollment.completion_status);
    setUpdateError("");
  }

  async function save() {
    if (!selected) return;
    if (
      draftStatus === selected.status &&
      draftCompletion === selected.completion_status
    ) {
      return;
    }
    setUpdating(true);
    setUpdateError("");
    try {
      const updated = await updateAdminEnrollment(selected.id, {
        status: draftStatus,
        completion_status: draftCompletion,
      });
      setItems((prev) =>
        prev ? prev.map((e) => (e.id === updated.id ? updated : e)) : prev,
      );
      setSelected(updated);
      setSuccess(`Enrollment #${updated.id} updated.`);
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
            Enrollments
          </h1>
          <p className="mt-1 text-sm text-muted">
            Approve, enroll, and track course completion.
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

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Status</span>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as EnrollmentStatus | "All")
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
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Completion</span>
          <select
            value={completionFilter}
            onChange={(e) =>
              setCompletionFilter(e.target.value as CompletionStatus | "All")
            }
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="All">All completion</option>
            {COMPLETION_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span className="text-muted">Course</span>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          >
            <option value="All">All courses</option>
            {courseOptions.map((c) => (
              <option key={c} value={c}>
                {c}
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
            icon={<GraduationCap size={28} />}
            title="No enrollments found"
            description="Enrollment requests will appear here as students sign up."
          />
        )}

        {!error && !loading && filtered.length > 0 && (
          <ul className="space-y-3">
            {filtered.map((enrollment) => (
              <li
                key={enrollment.id}
                className="rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium text-foreground">
                        {enrollment.course?.title ?? `Course #${enrollment.course_id}`}
                      </span>
                      <StatusBadge
                        label={enrollment.status}
                        tone={enrollmentStatusTone(enrollment.status)}
                      />
                    </div>
                    <p className="mt-1 truncate text-sm text-muted">
                      {enrollment.user
                        ? `${enrollment.user.full_name} · ${enrollment.user.email}`
                        : `User #${enrollment.user_id}`}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <span>
                        Completion:{" "}
                        <StatusBadge
                          label={enrollment.completion_status}
                          tone={completionStatusTone(enrollment.completion_status)}
                          className="ml-1"
                        />
                      </span>
                      <span>Enrolled: {formatDate(enrollment.created_at)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openDetail(enrollment)}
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
        title={`Enrollment #${selected?.id ?? ""}`}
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
              <Field
                label="Email"
                value={selected.user ? selected.user.email : "—"}
              />
              <Field
                label="Course"
                value={selected.course?.title ?? `Course #${selected.course_id}`}
              />
              <Field
                label="Course slug"
                value={selected.course?.slug ?? "—"}
              />
              <Field label="Enrolled" value={formatDate(selected.created_at)} />
              <Field label="User ID" value={String(selected.user_id)} />
            </dl>

            <div>
              <label
                htmlFor="enrollment-status"
                className="block text-sm font-medium text-foreground"
              >
                Enrollment status
              </label>
              <select
                id="enrollment-status"
                value={draftStatus}
                onChange={(e) =>
                  setDraftStatus(e.target.value as EnrollmentStatus)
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

            <div>
              <label
                htmlFor="completion-status"
                className="block text-sm font-medium text-foreground"
              >
                Completion status
              </label>
              <select
                id="completion-status"
                value={draftCompletion}
                onChange={(e) =>
                  setDraftCompletion(e.target.value as CompletionStatus)
                }
                className="mt-1 block w-full rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              >
                {COMPLETION_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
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
                onClick={save}
                disabled={
                  updating ||
                  (draftStatus === selected.status &&
                    draftCompletion === selected.completion_status)
                }
                className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? "Saving…" : "Save changes"}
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
}: {
  label: string;
  value?: string;
}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted">{label}</dt>
      <dd className="mt-0.5 break-words text-foreground">{value}</dd>
    </div>
  );
}

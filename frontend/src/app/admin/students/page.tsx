"use client";

import { useEffect, useState } from "react";
import { Users, Search } from "lucide-react";
import { getAdminUsers } from "@/lib/admin";
import type { AdminUser } from "@/types";
import {
  EmptyState,
  ErrorState,
  StatusBadge,
  roleTone,
} from "@/components/ui/StatusBadge";

function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString(undefined, { dateStyle: "medium" });
}

export default function AdminStudentsPage() {
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<AdminUser[] | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const handle = window.setTimeout(() => {
      setLoading(true);
      setError("");
      getAdminUsers(search.trim() || undefined)
        .then((data) => {
          if (active) setItems(data);
        })
        .catch((err: Error) => {
          if (active) setError(err.message);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);
    return () => {
      active = false;
      window.clearTimeout(handle);
    };
  }, [search]);

  return (
    <div>
      <div>
        <h1 className="font-heading text-2xl font-medium text-foreground">
          Students
        </h1>
        <p className="mt-1 text-sm text-muted">
          Registered accounts. Search by name or email.
        </p>
      </div>

      <div className="mt-6 relative max-w-md">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email…"
          className="w-full rounded-full border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      <div className="mt-6">
        {error && <ErrorState message={error} />}

        {!error && loading && (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-16 animate-pulse rounded-xl border border-border bg-card"
              />
            ))}
          </div>
        )}

        {!error && !loading && items && items.length === 0 && (
          <EmptyState
            icon={<Users size={28} />}
            title="No users found"
            description={
              search
                ? "No accounts match your search."
                : "No registered users yet."
            }
          />
        )}

        {!error && !loading && items && items.length > 0 && (
          <ul className="space-y-3">
            {items.map((user) => (
              <li
                key={user.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-foreground">
                      {user.full_name}
                    </span>
                    <StatusBadge label={user.role} tone={roleTone(user.role)} />
                  </div>
                  <p className="mt-1 truncate text-sm text-muted">
                    {user.email}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Joined {formatDate(user.created_at)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

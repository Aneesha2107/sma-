"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { Container } from "@/components/ui/Container";

export default function AccountPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?from=${encodeURIComponent("/account")}`);
    }
  }, [loading, user, router]);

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
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent text-2xl font-medium text-accent-foreground">
              {initials}
            </div>
            <div>
              <h1 className="font-heading text-2xl font-medium text-foreground">
                {user.full_name ?? "Your account"}
              </h1>
              <p className="text-sm text-muted">{user.email}</p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4">
              <dt className="text-xs uppercase tracking-wide text-muted">
                Role
              </dt>
              <dd className="mt-1 text-sm font-medium capitalize text-foreground">
                {user.role}
              </dd>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <dt className="text-xs uppercase tracking-wide text-muted">
                User ID
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">
                #{user.id}
              </dd>
            </div>
            {user.created_at && (
              <div className="rounded-xl border border-border bg-card p-4 sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-muted">
                  Member since
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {new Date(user.created_at).toLocaleDateString()}
                </dd>
              </div>
            )}
          </dl>

          {user.role === "admin" && (
            <Link
              href="/admin"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Go to admin dashboard →
            </Link>
          )}

          <div className="mt-8">
            <LogoutButton />
          </div>
        </div>
      </Container>
    </main>
  );
}

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LogoutButton } from "@/components/auth/LogoutButton";

function FullSpinner() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
    </main>
  );
}

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?from=${encodeURIComponent("/admin")}`);
    }
  }, [loading, user, router]);

  if (loading) return <FullSpinner />;
  if (!user) return null;

  if (user.role !== "admin") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <h1 className="font-heading text-xl text-foreground">
            Admin access required
          </h1>
          <p className="mt-2 text-sm text-muted">
            Your account does not have permission to view the admin area.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/account"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Back to account
            </Link>
            <LogoutButton />
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}

// Server-side helper to call the FastAPI backend.
// This runs on the Next.js server (route handlers, server components), never in
// the browser, so it can safely read server-only env vars.

import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export async function apiFetch(path: string, init: RequestInit = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
  return res;
}

/**
 * Forward an incoming same-origin request to the backend, translating the
 * HttpOnly session cookie into the Bearer token the API expects. Used by the
 * BFF proxy routes so the browser never sees the raw JWT.
 */
export async function forwardAuthed(req: NextRequest, path: string) {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const init: RequestInit = {
    method: req.method,
    headers,
    cache: "no-store",
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }

  const res = await apiFetch(path, init);
  const data = await res.json().catch(() => ({}));
  return NextResponse.json(data, { status: res.status });
}

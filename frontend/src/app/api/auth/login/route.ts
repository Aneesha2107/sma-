import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";
import { SESSION_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const res = await apiFetch("/api/auth/login", { method: "POST", body });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  }

  const data = await res.json();
  const token = data.access_token;
  if (!token) {
    return NextResponse.json(
      { detail: "No access token returned" },
      { status: 502 }
    );
  }

  const next = NextResponse.json({ ok: true, token_type: data.token_type });
  next.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return next;
}

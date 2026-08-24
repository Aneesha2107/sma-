import { NextResponse } from "next/server";
import { SESSION_COOKIE, expiredCookieOptions } from "@/lib/auth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", expiredCookieOptions());
  return res;
}

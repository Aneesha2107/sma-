import type { UserEnrollment } from "@/types";

export interface SubmitEnrollmentPayload {
  course_id?: number;
  course_slug?: string;
}

async function parseError(res: Response): Promise<never> {
  let detail = "Something went wrong. Please try again.";
  try {
    const data = await res.json();
    if (typeof data?.detail === "string") detail = data.detail;
    else if (Array.isArray(data?.detail) && data.detail[0]?.msg) {
      detail = data.detail[0].msg;
    }
  } catch {
    /* ignore */
  }
  throw new Error(detail);
}

export async function submitEnrollment(
  payload: SubmitEnrollmentPayload,
): Promise<UserEnrollment> {
  const res = await fetch("/api/enrollments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });
  if (!res.ok) {
    await parseError(res);
  }
  return (await res.json()) as UserEnrollment;
}

export async function getMyEnrollments(): Promise<UserEnrollment[]> {
  const res = await fetch("/api/enrollments/me", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!res.ok) {
    await parseError(res);
  }
  return (await res.json()) as UserEnrollment[];
}

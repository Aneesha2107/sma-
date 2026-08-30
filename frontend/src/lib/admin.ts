import type {
  AdminPayment,
  AdminStats,
  AdminUser,
  CompletionStatus,
  EnquiryStatus,
  EnrollmentStatus,
  PaymentStatus,
  UserEnquiry,
  UserEnrollment,
} from "@/types";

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

async function authedFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const res = await fetch(path, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
    credentials: "same-origin",
    cache: "no-store",
  });
  return res;
}

export async function getAdminStats(): Promise<AdminStats> {
  const res = await authedFetch("/api/admin/stats");
  if (!res.ok) await parseError(res);
  return (await res.json()) as AdminStats;
}

export async function getAdminEnquiries(
  statusFilter?: EnquiryStatus | "All",
): Promise<UserEnquiry[]> {
  const q =
    statusFilter && statusFilter !== "All"
      ? `?status_filter=${encodeURIComponent(statusFilter)}`
      : "";
  const res = await authedFetch(`/api/admin/enquiries${q}`);
  if (!res.ok) await parseError(res);
  return (await res.json()) as UserEnquiry[];
}

export async function updateAdminEnquiry(
  id: number,
  status: EnquiryStatus,
): Promise<UserEnquiry> {
  const res = await authedFetch(`/api/admin/enquiries/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
  if (!res.ok) await parseError(res);
  return (await res.json()) as UserEnquiry;
}

export async function getAdminEnrollments(
  statusFilter?: EnrollmentStatus | "All",
): Promise<UserEnrollment[]> {
  const q =
    statusFilter && statusFilter !== "All"
      ? `?status_filter=${encodeURIComponent(statusFilter)}`
      : "";
  const res = await authedFetch(`/api/admin/enrollments${q}`);
  if (!res.ok) await parseError(res);
  return (await res.json()) as UserEnrollment[];
}

export async function updateAdminEnrollment(
  id: number,
  payload: { status?: EnrollmentStatus; completion_status?: CompletionStatus },
): Promise<UserEnrollment> {
  const res = await authedFetch(`/api/admin/enrollments/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (!res.ok) await parseError(res);
  return (await res.json()) as UserEnrollment;
}

export async function getAdminUsers(search?: string): Promise<AdminUser[]> {
  const q = search ? `?search=${encodeURIComponent(search)}` : "";
  const res = await authedFetch(`/api/admin/users${q}`);
  if (!res.ok) await parseError(res);
  return (await res.json()) as AdminUser[];
}

export async function getAdminPayments(
  statusFilter?: PaymentStatus | "All",
): Promise<AdminPayment[]> {
  const q =
    statusFilter && statusFilter !== "All"
      ? `?status_filter=${encodeURIComponent(statusFilter)}`
      : "";
  const res = await authedFetch(`/api/admin/payments${q}`);
  if (!res.ok) await parseError(res);
  return (await res.json()) as AdminPayment[];
}

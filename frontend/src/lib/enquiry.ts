import type { EnquiryType, UserEnquiry } from "@/types";

export interface SubmitEnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  enquiry_type?: EnquiryType;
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

export async function submitEnquiry(
  payload: SubmitEnquiryPayload,
): Promise<UserEnquiry> {
  const res = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    credentials: "same-origin",
  });
  if (!res.ok) {
    await parseError(res);
  }
  return (await res.json()) as UserEnquiry;
}

export async function getMyEnquiries(): Promise<UserEnquiry[]> {
  const res = await fetch("/api/enquiries/me", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  if (!res.ok) {
    await parseError(res);
  }
  return (await res.json()) as UserEnquiry[];
}

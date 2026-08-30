import type { PaymentOrderResponse, UserPayment } from "@/types";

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

export async function createPaymentOrder(
  enrollmentId: number,
): Promise<PaymentOrderResponse> {
  const res = await authedFetch("/api/payments/create-order", {
    method: "POST",
    body: JSON.stringify({ enrollment_id: enrollmentId }),
  });
  if (!res.ok) await parseError(res);
  return (await res.json()) as PaymentOrderResponse;
}

export async function verifyPayment(
  payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  },
): Promise<{ payment: UserPayment }> {
  const res = await authedFetch("/api/payments/verify", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  if (!res.ok) await parseError(res);
  return (await res.json()) as { payment: UserPayment };
}

export async function getMyPayments(): Promise<UserPayment[]> {
  const res = await authedFetch("/api/payments/me");
  if (!res.ok) await parseError(res);
  return (await res.json()) as UserPayment[];
}

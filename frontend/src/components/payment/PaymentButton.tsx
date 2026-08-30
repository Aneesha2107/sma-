"use client";

import { useCallback, useState } from "react";
import { createPaymentOrder, verifyPayment } from "@/lib/payments";

// Razorpay's Checkout SDK global. The interface is not part of the project's
// TS types, so we treat it as any.
declare global {
  interface Window {
    Razorpay?: new (options: unknown) => {
      open: () => void;
    };
  }
}

const CHECKOUT_URL = "https://checkout.razorpay.com/v1/checkout.js";

let checkoutPromise: Promise<void> | null = null;

function loadRazorpay(): Promise<void> {
  if (typeof window.Razorpay !== "undefined") {
    return Promise.resolve();
  }
  if (!checkoutPromise) {
    checkoutPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = CHECKOUT_URL;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Could not load the payment gateway."));
      document.body.appendChild(script);
    });
  }
  return checkoutPromise;
}

export function PaymentButton({
  enrollmentId,
  onPaid,
}: {
  enrollmentId: number;
  onPaid?: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const pay = useCallback(async () => {
    setBusy(true);
    setError("");
    try {
      await loadRazorpay();
      if (typeof window.Razorpay === "undefined") {
        throw new Error("Payment gateway is unavailable right now.");
      }

      // Backend derives the amount and enforces eligibility, then returns a
      // one-time order plus the public key the SDK needs to render.
      const order = await createPaymentOrder(enrollmentId);

      const razorpay = new window.Razorpay({
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: "Shila's Makeover & Academy",
        description: "Course enrollment fee",
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await verifyPayment(response);
          onPaid?.();
        },
        modal: {
          ondismiss: () => setBusy(false),
        },
        theme: { color: "#d4af37" },
      });

      razorpay.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment could not be started.");
      setBusy(false);
    }
  }, [enrollmentId, onPaid]);

  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={pay}
        disabled={busy}
        className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Opening payment…" : "Pay Now"}
      </button>
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}

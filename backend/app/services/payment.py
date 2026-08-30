"""Razorpay integration helpers for the payments phase.

Centralises construction of the Razorpay client, order creation and all
signature verification so routes stay thin and security-critical logic is
covered in exactly one place. Keys come from settings (`.env`) and are never
exposed to clients; only ``key_id`` (public) leaves the server.
"""
from decimal import Decimal

from fastapi import HTTPException, status

from app.core.config import settings
from app.models.payment import Payment

import razorpay


def _auth() -> tuple[str, str]:
    """Return (key_id, key_secret) or raise a clear, self-contained error."""
    key_id = settings.RAZORPAY_KEY_ID
    key_secret = settings.RAZORPAY_KEY_SECRET
    if not key_id or not key_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=(
                "Razorpay is not configured on the server. "
                "Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET."
            ),
        )
    return key_id, key_secret


def get_client() -> razorpay.Client:
    key_id, key_secret = _auth()
    # ``auth`` is (key_id, key_secret), never the public-only pair.
    return razorpay.Client(auth=(key_id, key_secret))


def amount_to_paise(amount: Decimal) -> int:
    """Convert a Decimal rupee amount to integer paise (round half up)."""
    return int((amount * 100).quantize(Decimal("1"), rounding="ROUND_HALF_UP"))


def create_order(
    payment: Payment, amount: Decimal, currency: str
) -> dict:
    """Create a Razorpay order and return its raw response dict.

    ``payment`` is used only to derive the receipt identifier; the actual
    order is live on Razorpay's side. The caller persists the returned
    ``order_id`` back onto the payment row.
    """
    client = get_client()
    data = {
        "amount": amount_to_paise(amount),
        "currency": currency,
        "receipt": f"enr_{payment.enrollment_id or payment.id}",
        "payment_capture": 1,
    }
    try:
        return client.order.create(data)
    except razorpay.errors.RazorpayError as exc:  # pragma: no cover - upstream
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"Razorpay order creation failed: {exc}",
        )


def verify_payment_signature(
    razorpay_order_id: str,
    razorpay_payment_id: str,
    razorpay_signature: str,
) -> bool:
    """Verify the Checkout SDK's payment signature. Returns True on success."""
    client = get_client()
    try:
        client.utility.verify_payment_signature(
            {
                "razorpay_order_id": razorpay_order_id,
                "razorpay_payment_id": razorpay_payment_id,
                "razorpay_signature": razorpay_signature,
            }
        )
        return True
    except razorpay.errors.SignatureVerificationError:
        return False


def verify_webhook_signature(body: bytes, signature: str) -> bool:
    """Verify the signature Razorpay sends on webhook deliveries.

    Uses the webhook secret configured separately from the API key pair.
    """
    secret = settings.RAZORPAY_WEBHOOK_SECRET
    if not secret:
        # Without a configured secret we cannot trust a webhook; treat all
        # deliveries as invalid rather than accepting unauthenticated events.
        return False
    client = get_client()
    try:
        client.utility.verify_webhook_signature(body.decode("utf-8"), signature, secret)
        return True
    except razorpay.errors.SignatureVerificationError:
        return False

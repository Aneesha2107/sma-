import json
import logging

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.orm import Session, joinedload

from app.core.security import get_current_user
from app.database.connection import get_db
from app.models.course import Course
from app.models.enrollment import Enrollment, EnrollmentStatus
from app.models.payment import Payment, PaymentStatus
from app.models.user import Role, User
from app.schemas import (
    PaymentOrderCreate,
    PaymentOrderResponse,
    PaymentVerifyRequest,
    PaymentVerifyResponse,
    PaymentWithDetails,
)
from app.services import payment as payment_service

logger = logging.getLogger(__name__)

router = APIRouter(tags=["payments"])


def _load_payment_with_details(db: Session, payment_id: int) -> Payment | None:
    return (
        db.query(Payment)
        .options(
            joinedload(Payment.enrollment).joinedload(Enrollment.course),
        )
        .filter(Payment.id == payment_id)
        .first()
    )


def _payment_or_404(db: Session, payment_id: int, current_user: User) -> Payment:
    """Load a payment, enforcing user ownership unless the requester is admin."""

    payment = _load_payment_with_details(db, payment_id)
    if payment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Payment not found"
        )
    if payment.user_id != current_user.id and current_user.role != Role.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to view this payment",
        )
    return payment


# --------------------------- Order creation ---------------------------
@router.post(
    "/create-order",
    response_model=PaymentOrderResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_order(
    data: PaymentOrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Verify that a user may pay for an enrollment, then create a Razorpay order.

    Eligibility is decided here, server-side:
      * the enrollment must exist and belong to the caller,
      * the enrollment must not be cancelled,
      * there must be no already-PAID payment for this enrollment
        (prevents paying twice for the same enrollment).

    The public Razorpay key is returned only on success so the Checkout SDK
    can render the payment modal.
    """
    enrollment = (
        db.query(Enrollment)
        .options(joinedload(Enrollment.course))
        .filter(Enrollment.id == data.enrollment_id)
        .first()
    )
    if enrollment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enrollment not found"
        )
    if enrollment.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to pay for this enrollment",
        )
    if enrollment.status == EnrollmentStatus.CANCELLED:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This enrollment was cancelled and cannot be paid",
        )

    course: Course | None = enrollment.course
    if course is None or not course.fee:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This course has no fee configured",
        )

    # Prevent duplicate successful payments for the same enrollment.
    already_paid = (
        db.query(Payment)
        .filter(
            Payment.enrollment_id == enrollment.id,
            Payment.status == PaymentStatus.PAID,
        )
        .first()
    )
    if already_paid is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This enrollment has already been paid",
        )

    # Reuse an in-progress order for this enrollment if one exists, so a
    # retry does not spawn orphaned Razorpay orders.
    payment = (
        db.query(Payment)
        .filter(
            Payment.enrollment_id == enrollment.id,
            Payment.status.in_([PaymentStatus.PENDING, PaymentStatus.PROCESSING]),
        )
        .order_by(Payment.id.desc())
        .first()
    )
    if payment is None:
        payment = Payment(
            user_id=current_user.id,
            enrollment_id=enrollment.id,
            amount=course.fee,
            currency="INR",
            provider="razorpay",
            status=PaymentStatus.PROCESSING,
        )
        db.add(payment)

    order_id = payment.razorpay_order_id
    if not order_id:
        order = payment_service.create_order(payment, course.fee, "INR")
        order_id = order.get("id")
        if not order_id:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Razorpay did not return an order id",
            )
        payment.razorpay_order_id = order_id
        payment.status = PaymentStatus.PROCESSING

    db.commit()
    db.refresh(payment)

    return PaymentOrderResponse(
        payment_id=payment.id,
        order_id=order_id,
        amount=payment_service.amount_to_paise(payment.amount),
        currency=payment.currency,
        key_id=payment_service._auth()[0],
        receipt=f"enr_{payment.enrollment_id or payment.id}",
    )


# --------------------------- Payment verification ---------------------------
@router.post("/verify", response_model=PaymentVerifyResponse)
def verify_payment(
    data: PaymentVerifyRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Verify the Razorpay signature and mark the payment PAID.

    Idempotent: verifying an already-PAID payment with the same order id is a
    successful no-op so Checkout callbacks can be safely retried.
    """
    payment = (
        db.query(Payment)
        .filter(Payment.razorpay_order_id == data.razorpay_order_id)
        .first()
    )
    if payment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No payment found for this order",
        )
    if payment.user_id != current_user.id and current_user.role != Role.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to verify this payment",
        )

    if payment.status == PaymentStatus.PAID:
        payment = _load_payment_with_details(db, payment.id)
        return PaymentVerifyResponse(payment=payment)

    paid = payment_service.verify_payment_signature(
        data.razorpay_order_id,
        data.razorpay_payment_id,
        data.razorpay_signature,
    )
    if not paid:
        payment.status = PaymentStatus.FAILED
        db.commit()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Payment verification failed",
        )

    payment.status = PaymentStatus.PAID
    payment.provider_payment_id = data.razorpay_payment_id
    db.commit()

    payment = _load_payment_with_details(db, payment.id)
    return PaymentVerifyResponse(payment=payment)


# --------------------------- Webhook ---------------------------
@router.post("/webhook", include_in_schema=False)
async def razorpay_webhook(request: Request, db: Session = Depends(get_db)):
    """Server-authoritative handler for Razorpay events.

    This is the source of truth for payment success/failure/refund. The
    signature is verified against the webhook secret; unverifiable requests
    are rejected. Re-deliveries are idempotent.
    """
    body = await request.body()
    signature = request.headers.get("x-razorpay-signature", "")
    if not payment_service.verify_webhook_signature(body, signature):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid webhook signature",
        )

    try:
        event = json.loads(body.decode("utf-8"))
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid JSON payload"
        )

    event_name = event.get("event", "")
    payload = event.get("payload", {})
    entity = payload.get("payment", {}).get("entity", {}) if payload else {}
    order_id = entity.get("order_id")

    # Track captures so we can correlate, then resolve the local payment row.
    if event_name == "payment.captured" and order_id:
        payment = (
            db.query(Payment)
            .filter(Payment.razorpay_order_id == order_id)
            .first()
        )
        if payment is not None and payment.status != PaymentStatus.PAID:
            payment.status = PaymentStatus.PAID
            payment.provider_payment_id = entity.get("id") or payment.provider_payment_id
            db.commit()

    elif event_name == "payment.failed" and order_id:
        payment = (
            db.query(Payment)
            .filter(Payment.razorpay_order_id == order_id)
            .first()
        )
        if payment is not None and payment.status != PaymentStatus.PAID:
            payment.status = PaymentStatus.FAILED
            db.commit()

    elif event_name == "refund.created" and order_id:
        payment = (
            db.query(Payment)
            .filter(Payment.razorpay_order_id == order_id)
            .first()
        )
        if payment is not None and payment.status == PaymentStatus.PAID:
            payment.status = PaymentStatus.REFUNDED
            db.commit()

    return {"status": "ok"}


# --------------------------- User-facing reads ---------------------------
@router.get("/me", response_model=list[PaymentWithDetails])
def my_payments(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return the authenticated user's own payments with enrollment + course."""
    return (
        db.query(Payment)
        .options(
            joinedload(Payment.enrollment).joinedload(Enrollment.course),
        )
        .filter(Payment.user_id == current_user.id)
        .order_by(Payment.created_at.desc())
        .all()
    )


@router.get("/{payment_id}", response_model=PaymentWithDetails)
def get_payment(
    payment_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a single payment; users may view only their own."""
    return _payment_or_404(db, payment_id, current_user)

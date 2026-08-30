from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session, joinedload

from app.core.security import get_current_admin
from app.database.connection import get_db
from app.models.enquiry import Enquiry, EnquiryStatus
from app.models.enrollment import CompletionStatus, Enrollment, EnrollmentStatus
from app.models.payment import Payment, PaymentStatus
from app.models.user import User
from app.schemas import (
    AdminPaymentRead,
    AdminStats,
    EnquiryRead,
    EnquiryStatusUpdate,
    EnrollmentRead,
    EnrollmentStatusUpdate,
    UserRead,
)

router = APIRouter(tags=["admin"])


@router.get("/me", response_model=UserRead)
def admin_me(admin: User = Depends(get_current_admin)):
    """Admin-only: return the currently authenticated admin user."""
    return admin


# --------------------------- Enquiries (admin) ---------------------------
@router.get("/enquiries", response_model=list[EnquiryRead])
def list_enquiries(
    status_filter: EnquiryStatus | None = None,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: list all enquiries, optionally filtered by status."""
    query = db.query(Enquiry).options(joinedload(Enquiry.user))
    if status_filter is not None:
        query = query.filter(Enquiry.status == status_filter)
    return query.order_by(Enquiry.created_at.desc()).all()


@router.patch("/enquiries/{enquiry_id}", response_model=EnquiryRead)
def update_enquiry_status(
    enquiry_id: int,
    data: EnquiryStatusUpdate,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: update an enquiry's status."""
    enquiry = (
        db.query(Enquiry)
        .options(joinedload(Enquiry.user))
        .filter(Enquiry.id == enquiry_id)
        .first()
    )
    if enquiry is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enquiry not found"
        )
    enquiry.status = data.status
    db.commit()
    db.refresh(enquiry)
    return enquiry


# --------------------------- Enrollments (admin) ---------------------------
@router.get("/enrollments", response_model=list[EnrollmentRead])
def list_enrollments(
    status_filter: EnrollmentStatus | None = None,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: list all enrollments, optionally filtered by status."""
    query = db.query(Enrollment).options(
        joinedload(Enrollment.course), joinedload(Enrollment.user)
    )
    if status_filter is not None:
        query = query.filter(Enrollment.status == status_filter)
    return query.order_by(Enrollment.created_at.desc()).all()


@router.patch("/enrollments/{enrollment_id}", response_model=EnrollmentRead)
def update_enrollment_status(
    enrollment_id: int,
    data: EnrollmentStatusUpdate,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: update an enrollment's status and/or completion status."""
    enrollment = (
        db.query(Enrollment)
        .options(joinedload(Enrollment.course), joinedload(Enrollment.user))
        .filter(Enrollment.id == enrollment_id)
        .first()
    )
    if enrollment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enrollment not found"
        )
    if data.status is not None:
        enrollment.status = data.status
    if data.completion_status is not None:
        enrollment.completion_status = data.completion_status
    db.commit()
    db.refresh(enrollment)
    return enrollment


# --------------------------- Payments (admin) ---------------------------
@router.get("/payments", response_model=list[AdminPaymentRead])
def list_payments(
    status_filter: PaymentStatus | None = None,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: list all payments with student and course details."""
    query = db.query(Payment).options(
        joinedload(Payment.user),
        joinedload(Payment.enrollment).joinedload(Enrollment.course),
    )
    if status_filter is not None:
        query = query.filter(Payment.status == status_filter)
    return query.order_by(Payment.created_at.desc()).all()


@router.get("/payments/{payment_id}", response_model=AdminPaymentRead)
def get_payment(
    payment_id: int,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: view a single payment with student and course details."""
    payment = (
        db.query(Payment)
        .options(
            joinedload(Payment.user),
            joinedload(Payment.enrollment).joinedload(Enrollment.course),
        )
        .filter(Payment.id == payment_id)
        .first()
    )
    if payment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Payment not found"
        )
    return payment


# --------------------------- Students (admin) ---------------------------
@router.get("/users", response_model=list[UserRead])
def list_users(
    search: str | None = None,
    limit: int = 100,
    offset: int = 0,
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: list registered users, optionally filtered by name/email."""
    query = db.query(User)
    if search:
        like = f"%{search}%"
        query = query.filter(
            (User.full_name.ilike(like)) | (User.email.ilike(like))
        )
    return (
        query.order_by(User.created_at.desc())
        .limit(max(1, min(limit, 500)))
        .offset(max(0, offset))
        .all()
    )


# --------------------------- Dashboard stats (admin) ---------------------------
@router.get("/stats", response_model=AdminStats)
def dashboard_stats(
    admin: User = Depends(get_current_admin),
    db: Session = Depends(get_db),
):
    """Admin-only: aggregated counts for the dashboard overview.

    Every value is computed directly from the database; nothing is estimated.
    """
    total_users = db.query(func.count(User.id)).scalar() or 0
    total_enquiries = db.query(func.count(Enquiry.id)).scalar() or 0
    pending_enquiries = (
        db.query(func.count(Enquiry.id))
        .filter(Enquiry.status == EnquiryStatus.PENDING)
        .scalar()
        or 0
    )
    total_enrollments = db.query(func.count(Enrollment.id)).scalar() or 0
    pending_enrollments = (
        db.query(func.count(Enrollment.id))
        .filter(Enrollment.status == EnrollmentStatus.PENDING)
        .scalar()
        or 0
    )
    approved_enrolled_students = (
        db.query(func.count(Enrollment.id))
        .filter(
            Enrollment.status.in_(
                [EnrollmentStatus.APPROVED, EnrollmentStatus.ENROLLED]
            )
        )
        .scalar()
        or 0
    )
    completed_students = (
        db.query(func.count(Enrollment.id))
        .filter(Enrollment.completion_status == CompletionStatus.COMPLETED)
        .scalar()
        or 0
    )
    return AdminStats(
        total_users=total_users,
        total_enquiries=total_enquiries,
        pending_enquiries=pending_enquiries,
        total_enrollments=total_enrollments,
        pending_enrollments=pending_enrollments,
        approved_enrolled_students=approved_enrolled_students,
        completed_students=completed_students,
    )

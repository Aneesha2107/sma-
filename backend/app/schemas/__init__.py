from datetime import datetime
from decimal import Decimal
from enum import Enum
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.certificate import CertificateStatus
from app.models.enquiry import EnquiryStatus
from app.models.enrollment import CompletionStatus, EnrollmentStatus
from app.models.payment import PaymentStatus
from app.models.user import Role


class EnquiryType(str, Enum):
    MAKEUP = "MAKEUP"
    BEAUTY = "BEAUTY"
    COURSE = "COURSE"
    GENERAL = "GENERAL"
    OTHER = "OTHER"


# ----------------------------- User -----------------------------
class UserBase(BaseModel):
    full_name: str
    email: EmailStr


class UserCreate(UserBase):
    password: str = Field(min_length=8)
    role: Role = Role.USER


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[EmailStr] = None


class UserRead(UserBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    role: Role
    created_at: datetime
    updated_at: datetime


class UserSummary(BaseModel):
    """Safe, password-free projection of a user for admin listings."""

    model_config = ConfigDict(from_attributes=True)
    id: int
    full_name: str
    email: str


# --------------------------- Auth (Phase 2C) ---------------------------
class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


# ----------------------------- Enquiry -----------------------------
class EnquiryCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: Optional[str] = None
    message: str
    enquiry_type: EnquiryType = EnquiryType.GENERAL


class EnquiryRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    user_id: Optional[int] = None
    user: Optional[UserSummary] = None
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: Optional[str] = None
    message: str
    enquiry_type: str
    status: EnquiryStatus
    created_at: datetime
    updated_at: datetime


class EnquiryStatusUpdate(BaseModel):
    status: EnquiryStatus


# ----------------------------- Course -----------------------------
class CourseBase(BaseModel):
    title: str
    slug: str
    description: Optional[str] = None
    duration: Optional[str] = None
    fee: Optional[Decimal] = None
    curriculum: Optional[list | dict] = None
    image_url: Optional[str] = None
    is_active: bool = True


class CourseCreate(CourseBase):
    pass


class CourseUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None
    duration: Optional[str] = None
    fee: Optional[Decimal] = None
    curriculum: Optional[list | dict] = None
    image_url: Optional[str] = None
    is_active: Optional[bool] = None


class CourseRead(CourseBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime
    updated_at: datetime


# ----------------------------- Course (summary) -----------------------------
class CourseSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    title: str
    slug: str


# ----------------------------- Enrollment -----------------------------
class EnrollmentCreate(BaseModel):
    course_id: Optional[int] = None
    course_slug: Optional[str] = None


class EnrollmentRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    user_id: int
    user: Optional[UserSummary] = None
    course_id: int
    status: EnrollmentStatus
    completion_status: CompletionStatus
    created_at: datetime
    updated_at: datetime
    course: Optional[CourseSummary] = None


class AdminStats(BaseModel):
    """Aggregated, non-fabricated counts for the admin dashboard overview."""

    total_users: int
    total_enquiries: int
    pending_enquiries: int
    total_enrollments: int
    pending_enrollments: int
    approved_enrolled_students: int
    completed_students: int


class EnrollmentStatusUpdate(BaseModel):
    status: Optional[EnrollmentStatus] = None
    completion_status: Optional[CompletionStatus] = None


# ----------------------------- Payment -----------------------------
class PaymentCreate(BaseModel):
    enrollment_id: Optional[int] = None
    amount: Decimal
    currency: str = "INR"
    provider: Optional[str] = None
    provider_payment_id: Optional[str] = None
    status: PaymentStatus = PaymentStatus.PENDING


class PaymentRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    user_id: int
    enrollment_id: Optional[int] = None
    amount: Decimal
    currency: str
    provider: Optional[str] = None
    provider_payment_id: Optional[str] = None
    razorpay_order_id: Optional[str] = None
    status: PaymentStatus
    created_at: datetime
    updated_at: datetime


class PaymentWithDetails(PaymentRead):
    """User-facing payment including the related enrollment and course."""

    enrollment: Optional[EnrollmentRead] = None


class AdminPaymentRead(PaymentRead):
    """Admin-facing payment including the student and course details."""

    user: Optional[UserSummary] = None
    enrollment: Optional[EnrollmentRead] = None


class PaymentStatusFilter(str, Enum):
    PENDING = "PENDING"
    PROCESSING = "PROCESSING"
    PAID = "PAID"
    FAILED = "FAILED"
    REFUNDED = "REFUNDED"
    VERIFIED = "VERIFIED"


class PaymentOrderCreate(BaseModel):
    """Request to create a Razorpay order for a given enrollment."""

    enrollment_id: int


class PaymentOrderResponse(BaseModel):
    """Razorpay order ready to be handed to the Checkout SDK.

    ``amount`` is in paise (Razorpay's unit) and ``key_id`` is the public
    key the Checkout SDK needs to render the payment modal.
    """

    payment_id: int
    order_id: str
    amount: int
    currency: str
    key_id: str
    receipt: str


class PaymentVerifyRequest(BaseModel):
    """Payload the Checkout SDK returns to the client on success."""

    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


class PaymentVerifyResponse(BaseModel):
    payment: PaymentWithDetails


# ----------------------------- Certificate -----------------------------
class CertificateRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    user_id: int
    course_id: int
    enrollment_id: int
    certificate_number: Optional[str] = None
    status: CertificateStatus
    issued_at: Optional[datetime] = None
    certificate_url: Optional[str] = None
    created_at: datetime

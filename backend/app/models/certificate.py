import enum
from datetime import datetime

from sqlalchemy import DateTime, Enum as SAEnum, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base, TimestampMixin


class CertificateStatus(str, enum.Enum):
    NOT_ELIGIBLE = "NOT_ELIGIBLE"
    PENDING_VERIFICATION = "PENDING_VERIFICATION"
    ELIGIBLE = "ELIGIBLE"
    GENERATED = "GENERATED"
    CLAIMED = "CLAIMED"


class Certificate(Base, TimestampMixin):
    __tablename__ = "certificates"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"), nullable=False, index=True
    )
    course_id: Mapped[int] = mapped_column(
        ForeignKey("courses.id"), nullable=False, index=True
    )
    enrollment_id: Mapped[int] = mapped_column(
        ForeignKey("enrollments.id"), nullable=False, index=True
    )
    certificate_number: Mapped[str | None] = mapped_column(
        String(100), nullable=True, unique=True
    )
    status: Mapped[CertificateStatus] = mapped_column(
        SAEnum(CertificateStatus),
        default=CertificateStatus.NOT_ELIGIBLE,
        nullable=False,
    )
    issued_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    certificate_url: Mapped[str | None] = mapped_column(String(512), nullable=True)

    user = relationship("User", back_populates="certificates")
    course = relationship("Course")
    enrollment = relationship("Enrollment", back_populates="certificate")

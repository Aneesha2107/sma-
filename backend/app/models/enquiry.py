import enum

from sqlalchemy import Enum as SAEnum, ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base, TimestampMixin


class EnquiryStatus(str, enum.Enum):
    PENDING = "Pending"
    REVIEWED = "Reviewed"
    CONTACTED = "Contacted"
    CLOSED = "Closed"


class Enquiry(Base, TimestampMixin):
    __tablename__ = "enquiries"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int | None] = mapped_column(
        ForeignKey("users.id"), nullable=True, index=True
    )
    name: Mapped[str] = mapped_column(String(150))
    email: Mapped[str] = mapped_column(String(255))
    phone: Mapped[str | None] = mapped_column(String(30), nullable=True)
    subject: Mapped[str | None] = mapped_column(String(200), nullable=True)
    message: Mapped[str] = mapped_column(Text)
    enquiry_type: Mapped[str] = mapped_column(
        String(50), default="GENERAL", nullable=False
    )
    status: Mapped[EnquiryStatus] = mapped_column(
        SAEnum(EnquiryStatus), default=EnquiryStatus.PENDING, nullable=False
    )

    user = relationship("User", back_populates="enquiries")

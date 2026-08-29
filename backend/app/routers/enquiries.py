from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.connection import get_db
from app.models.enquiry import Enquiry, EnquiryStatus
from app.models.user import Role, User
from app.schemas import EnquiryCreate, EnquiryRead, EnquiryStatusUpdate

router = APIRouter(tags=["enquiries"])


@router.post(
    "",
    response_model=EnquiryRead,
    status_code=status.HTTP_201_CREATED,
)
def create_enquiry(
    data: EnquiryCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create an enquiry. The enquiry is always owned by the authenticated user;
    any `user_id` supplied by the client is ignored."""
    enquiry = Enquiry(
        user_id=current_user.id,
        name=data.name,
        email=data.email,
        phone=data.phone,
        subject=data.subject,
        message=data.message,
        enquiry_type=data.enquiry_type.value,
    )
    db.add(enquiry)
    db.commit()
    db.refresh(enquiry)
    return enquiry


@router.get("/me", response_model=list[EnquiryRead])
def my_enquiries(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return only the authenticated user's own enquiries, newest first."""
    return (
        db.query(Enquiry)
        .filter(Enquiry.user_id == current_user.id)
        .order_by(Enquiry.created_at.desc())
        .all()
    )


@router.get("/{enquiry_id}", response_model=EnquiryRead)
def get_enquiry(
    enquiry_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a single enquiry. Users may only view their own; ADMINs may view
    any. Ownership failures never leak another user's data."""
    enquiry = db.get(Enquiry, enquiry_id)
    if enquiry is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enquiry not found"
        )
    if enquiry.user_id != current_user.id and current_user.role != Role.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to view this enquiry",
        )
    return enquiry

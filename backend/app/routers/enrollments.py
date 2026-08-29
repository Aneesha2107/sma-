from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.core.security import get_current_user
from app.database.connection import get_db
from app.models.course import Course
from app.models.enrollment import (
    CompletionStatus,
    Enrollment,
    EnrollmentStatus,
)
from app.models.user import Role, User
from app.schemas import EnrollmentCreate, EnrollmentRead, EnrollmentStatusUpdate

router = APIRouter(tags=["enrollments"])


def _resolve_course(data: EnrollmentCreate, db: Session) -> Course:
    """Resolve the target course from either a numeric id or a slug.

    The client is never trusted to assert ownership; it only identifies the
    course it wants to enrol in.
    """
    course = None
    if data.course_id is not None:
        course = db.get(Course, data.course_id)
    elif data.course_slug:
        course = db.query(Course).filter(Course.slug == data.course_slug).first()
    if course is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
        )
    return course


@router.post(
    "",
    response_model=EnrollmentRead,
    status_code=status.HTTP_201_CREATED,
)
def create_enrollment(
    data: EnrollmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Request enrollment in a course. Owned by the authenticated user.

    Prevents a second active enrollment request for the same course.
    """
    if data.course_id is None and not data.course_slug:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Provide either course_id or course_slug",
        )

    course = _resolve_course(data, db)

    existing = (
        db.query(Enrollment)
        .filter(
            Enrollment.user_id == current_user.id,
            Enrollment.course_id == course.id,
        )
        .first()
    )
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You already have an enrollment request for this course.",
        )

    enrollment = Enrollment(
        user_id=current_user.id,
        course_id=course.id,
        status=EnrollmentStatus.PENDING,
        completion_status=CompletionStatus.NOT_STARTED,
    )
    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)

    # Reload with the course relationship for the response payload.
    return (
        db.query(Enrollment)
        .options(joinedload(Enrollment.course))
        .filter(Enrollment.id == enrollment.id)
        .first()
    )


@router.get("/me", response_model=list[EnrollmentRead])
def my_enrollments(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return only the authenticated user's own enrollments, with course info."""
    return (
        db.query(Enrollment)
        .options(joinedload(Enrollment.course))
        .filter(Enrollment.user_id == current_user.id)
        .order_by(Enrollment.created_at.desc())
        .all()
    )


@router.get("/{enrollment_id}", response_model=EnrollmentRead)
def get_enrollment(
    enrollment_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Return a single enrollment. Users may only view their own; ADMINs may
    view any. Ownership failures never leak another user's data."""
    enrollment = (
        db.query(Enrollment)
        .options(joinedload(Enrollment.course))
        .filter(Enrollment.id == enrollment_id)
        .first()
    )
    if enrollment is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Enrollment not found"
        )
    if enrollment.user_id != current_user.id and current_user.role != Role.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to view this enrollment",
        )
    return enrollment

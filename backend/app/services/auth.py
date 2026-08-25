from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_password_hash, verify_password
from app.models.user import Role, User
from app.schemas import LoginRequest, RegisterRequest


def register_user(db: Session, data: RegisterRequest) -> User:
    """Create a new USER account. Rejects duplicate emails."""
    existing = db.query(User).filter(User.email == data.email).first()
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )

    user = User(
        email=data.email,
        # Registration only supplies email + password; derive a display name.
        full_name=data.email.split("@")[0],
        password_hash=get_password_hash(data.password),
        role=Role.USER,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate_user(
    db: Session, email: str, password: str
) -> Optional[User]:
    """Return the user if credentials are valid, else None."""
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user

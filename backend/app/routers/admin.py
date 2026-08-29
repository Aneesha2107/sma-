from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.security import get_current_admin
from app.database.connection import get_db
from app.models.user import User
from app.schemas import UserRead

router = APIRouter(tags=["admin"])


@router.get("/me", response_model=UserRead)
def admin_me(admin: User = Depends(get_current_admin)):
    """Admin-only: return the currently authenticated admin user."""
    return admin

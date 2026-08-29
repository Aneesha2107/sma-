"""Seed the first admin user.

Reads credentials from environment variables (never hard-coded) and creates an
ADMIN user only if one with the same email does not already exist.

Usage (from the backend/ directory):
    set ADMIN_EMAIL=admin@example.com
    set ADMIN_PASSWORD=strong-password
    set ADMIN_FULL_NAME="Shila Admin"
    python -m app.seed_admin

No secrets or passwords are printed.
"""
import os
import sys

from app.database.connection import SessionLocal
from app.models.user import Role, User
from app.core.security import get_password_hash


def main() -> None:
    email = os.getenv("ADMIN_EMAIL")
    password = os.getenv("ADMIN_PASSWORD")
    full_name = os.getenv("ADMIN_FULL_NAME") or "Administrator"

    if not email or not password:
        print("ERROR: ADMIN_EMAIL and ADMIN_PASSWORD must be set.")
        sys.exit(1)

    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == email).first()
        if existing is not None:
            print(f"Admin user already exists (id={existing.id}); nothing to do.")
            return

        user = User(
            email=email,
            full_name=full_name,
            password_hash=get_password_hash(password),
            role=Role.ADMIN,
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        print(f"Created admin user (id={user.id}, email={user.email}).")
    finally:
        db.close()


if __name__ == "__main__":
    main()

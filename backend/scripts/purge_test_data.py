"""One-off purge of Phase 2E validation test data. Not part of the app.

Deletes ONLY:
  - testuser@example.com
  - carol@example.com
  - any u<guid>@example.com users created during validation
  - their enquiries & enrollments (cascade)
Never deletes admin accounts, real users, or courses.
"""
import re
import os
import sys

# Ensure the backend package root is importable when run as a script.
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.database.connection import SessionLocal
from app.models.enquiry import Enquiry
from app.models.enrollment import Enrollment
from app.models.payment import Payment
from app.models.user import Role, User

UUID_RE = re.compile(r"^u[0-9a-f]{8}@example\.com$")
EXPLICIT = {"testuser@example.com", "carol@example.com"}


def main() -> None:
    db = SessionLocal()
    try:
        candidates = (
            db.query(User)
            .filter(
                (User.email.in_(EXPLICIT)) | (User.email.like("u________@example.com"))
            )
            .all()
        )
        target_ids = []
        for u in candidates:
            if u.email in EXPLICIT or UUID_RE.match(u.email):
                if u.role == Role.ADMIN:
                    print(f"SKIP (admin): {u.email}")
                    continue
                target_ids.append(u.id)

        print("Matched test users:", [(i) for i in target_ids])

        # Delete dependent records first (safe even with ORM cascade).
        for uid in target_ids:
            db.query(Payment).filter(Payment.user_id == uid).delete(
                synchronize_session=False
            )
            db.query(Enrollment).filter(Enrollment.user_id == uid).delete(
                synchronize_session=False
            )
            db.query(Enquiry).filter(Enquiry.user_id == uid).delete(
                synchronize_session=False
            )
        db.flush()

        for uid in target_ids:
            u = db.get(User, uid)
            if u is not None:
                db.delete(u)
        db.commit()
        print(f"Purged {len(target_ids)} test user(s) and their records.")
    finally:
        db.close()


if __name__ == "__main__":
    main()

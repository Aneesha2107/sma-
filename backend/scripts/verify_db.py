"""Verify real PostgreSQL connectivity and that all models' tables can be created.

This is a preparation/verification helper (no authentication, no app servers).
It connects using the same DATABASE_URL the app uses, runs
Base.metadata.create_all, and confirms every expected table exists.

Usage (from the backend/ directory):
    python scripts/verify_db.py
"""
import os
import sys

# Ensure the backend package root is importable when run as a script.
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import inspect, text

from app.core.config import settings
from app.database.base import Base
from app.database.connection import engine

import app.models  # noqa: F401  (populates Base.metadata)

EXPECTED_TABLES = {
    "users",
    "enquiries",
    "courses",
    "enrollments",
    "payments",
    "certificates",
}


def main() -> int:
    driver = settings.DATABASE_URL.split("://", 1)[0]
    print(f"Using driver : {driver}")
    print("Database URL : (hidden) loaded from environment")

    # 1) Connectivity
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        print("[OK] Connected to PostgreSQL.")
    except Exception as exc:
        print(f"[FAIL] Could not connect to the database:\n  {exc}")
        return 1

    # 2) Create tables (idempotent)
    try:
        Base.metadata.create_all(bind=engine)
        print("[OK] create_all() completed.")
    except Exception as exc:
        print(f"[FAIL] Failed to create tables:\n  {exc}")
        return 1

    # 3) Confirm expected tables exist
    inspector = inspect(engine)
    existing = set(inspector.get_table_names())
    print(f"[OK] Tables present ({len(existing)}): {', '.join(sorted(existing))}")

    missing = EXPECTED_TABLES - existing
    if missing:
        print(f"[FAIL] Missing expected tables: {', '.join(sorted(missing))}")
        return 1

    print("[OK] All expected tables created successfully in PostgreSQL.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

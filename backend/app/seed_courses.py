"""Seed initial courses into the database.

Idempotent: courses are matched by slug and updated in place, so it is safe to
run repeatedly. Used to make the public course catalog enrollable end-to-end.

Run with:  python -m app.seed_courses
"""
from decimal import Decimal

from app.database.connection import SessionLocal
from app.models.course import Course

SEED_COURSES = [
    {
        "title": "Professional Makeup Course",
        "slug": "professional-makeup-course",
        "description": (
            "A comprehensive program combining theory and hands-on practical "
            "training in professional makeup artistry. Suitable for beginners and "
            "those looking to advance their skills."
        ),
        "duration": "4 months",
        "fee": Decimal("35000.00"),
        "image_url": None,
        "is_active": True,
    },
    {
        "title": "Advanced Bridal Makeup Mastery",
        "slug": "advanced-bridal-makeup-mastery",
        "description": (
            "Specialised bridal makeup training covering HD, airbrush, and "
            "traditional looks with live client practice."
        ),
        "duration": "2 months",
        "fee": Decimal("18000.00"),
        "image_url": None,
        "is_active": True,
    },
]


def seed_courses() -> None:
    db = SessionLocal()
    try:
        for data in SEED_COURSES:
            existing = (
                db.query(Course).filter(Course.slug == data["slug"]).first()
            )
            if existing is not None:
                for key, value in data.items():
                    setattr(existing, key, value)
                print(f"Updated course: {data['slug']}")
            else:
                db.add(Course(**data))
                print(f"Created course: {data['slug']}")
        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed_courses()

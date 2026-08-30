import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text

from app.core.config import settings
from app.database.base import Base
from app.database.connection import engine
from app.routers import auth as auth_router
from app.routers import admin as admin_router
from app.routers import enquiries as enquiries_router
from app.routers import enrollments as enrollments_router
from app.routers import payments as payments_router

# Ensure all models are imported so Base.metadata is populated for create_all.
import app.models  # noqa: F401

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Dev convenience: create tables on startup. In production, use migrations
    # (e.g. Alembic). Failures are logged but do not crash the app.
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables ensured.")
    except Exception as exc:  # pragma: no cover - environment dependent
        logger.warning("Could not create database tables on startup: %s", exc)
    yield


app = FastAPI(
    title=settings.PROJECT_NAME,
    version="0.1.0",
    description="Backend API for Shila's Makeover & Academy (Phase 2 foundation).",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router, prefix="/api/auth")
app.include_router(admin_router.router, prefix="/api/admin")
app.include_router(enquiries_router.router, prefix="/api/enquiries")
app.include_router(enrollments_router.router, prefix="/api/enrollments")
app.include_router(payments_router.router, prefix="/api/payments")


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled error processing %s", request.url.path)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error."},
    )


@app.get("/api/health", tags=["health"])
def health_check():
    """Liveness/readiness probe.

    Reports overall status and database connectivity. Returns 200 with
    {"status": "healthy"} when the database is reachable.
    """
    db_status = "unavailable"
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        db_status = "connected"
    except Exception as exc:  # pragma: no cover - environment dependent
        logger.warning("Health check database ping failed: %s", exc)
        db_status = "unavailable"

    status = "healthy" if db_status == "connected" else "degraded"
    return {"status": status, "database": db_status}

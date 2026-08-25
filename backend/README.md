# Shila's Makeover & Academy — Backend (Phase 2)

FastAPI backend with PostgreSQL (SQLAlchemy) for **Shila's Makeover & Academy**.

This is the **Phase 2 foundation**: application setup, database connection,
models, and a health endpoint. Authentication, routers, and business logic
are implemented incrementally in later Phase 2 steps.

## Tech Stack

- **Python 3.12**
- **FastAPI** — web framework
- **Uvicorn** — ASGI server
- **SQLAlchemy 2** — ORM
- **PostgreSQL** (via `psycopg3`)
- **Pydantic / Pydantic Settings** — validation & config
- **pwdlib (bcrypt)** — password hashing (used in auth phase)

## Project Structure

```
backend/
├── app/
│   ├── main.py            # FastAPI app, CORS, error handling, /api/health
│   ├── core/
│   │   ├── config.py      # Environment configuration
│   │   └── security.py    # Password hashing helpers
│   ├── database/
│   │   ├── connection.py  # Engine + SessionLocal + get_db dependency
│   │   └── base.py        # Declarative Base + TimestampMixin
│   ├── models/            # SQLAlchemy models
│   ├── schemas/           # Pydantic schemas
│   ├── routers/           # API routers (added in later steps)
│   └── services/          # Business logic (added in later steps)
├── requirements.txt
├── .env.example
└── README.md
```

## Setup

```bash
cd backend

# Create and activate a virtual environment (recommended)
python -m venv .venv
.venv\Scripts\activate      # Windows (PowerShell)
# source .venv/bin/activate # macOS / Linux

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env and set DATABASE_URL to your PostgreSQL instance.
```

## Running

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.
Interactive docs (Swagger UI): `http://localhost:8000/docs`
Alternative docs (ReDoc): `http://localhost:8000/redoc`

## Health Check

```bash
curl http://localhost:8000/api/health
```

Expected (when the database is reachable):

```json
{
  "status": "healthy",
  "database": "connected"
}
```

When the database is unavailable, the endpoint still responds but reports
`"status": "degraded"` so the app boots and can be inspected without a DB.

## Database

- Tables are auto-created on startup for convenience (dev only). Production
  should use migrations (e.g. Alembic) — not yet implemented.
- Model definitions live in `app/models/`: `User`, `Enquiry`, `Course`,
  `Enrollment`, `Payment`, `Certificate`.

### Configuring PostgreSQL (`DATABASE_URL`)

The app reads `DATABASE_URL` from `backend/.env`. Copy the example file and
set the value to your real PostgreSQL connection string:

```bash
cd backend
cp .env.example .env
```

Then edit `backend/.env` and set `DATABASE_URL` using this format:

```env
DATABASE_URL=postgresql+psycopg://<USER>:<PASSWORD>@<HOST>:<PORT>/<DBNAME>
```

Important:
- The scheme **must** be `postgresql+psycopg` (psycopg3 driver, already installed).
- The database `<DBNAME>` must already exist — `create_all` creates **tables**,
  not the database itself. Create it via your Postgres console / provider UI.
- For hosted databases (Supabase, Neon, RDS) that require TLS, append the
  SSL mode, e.g. `?sslmode=require`.

Examples:

```env
# Local PostgreSQL
DATABASE_URL=postgresql+psycopg://postgres:mysecret@localhost:5432/shilas_makeover

# Supabase
DATABASE_URL=postgresql+psycopg://postgres:<PASSWORD>@db.<PROJECT>.supabase.co:5432/postgres

# Neon (pooled, TLS required)
DATABASE_URL=postgresql+psycopg://<USER>:<PASSWORD>@ep-xxxx-pooler.region.aws.neon.tech/neondb?sslmode=require
```

> Run `uvicorn` from the `backend/` directory so that `.env` is discovered.

### Verifying the database

**Option A — health endpoint (connectivity):**

```bash
uvicorn app.main:app --reload --port 8000
curl http://127.0.0.1:8000/api/health
# -> {"status":"healthy","database":"connected"}
```

On startup the app also runs `Base.metadata.create_all`, so the server log will
show `Database tables ensured.` when tables were created successfully.

**Option B — explicit table check (connectivity + all tables):**

```bash
python scripts/verify_db.py
```

This connects with the same `DATABASE_URL`, creates all tables, and confirms
that `users`, `enquiries`, `courses`, `enrollments`, `payments`, and
`certificates` all exist.

## Authentication (Phase 2C)

JWT-based authentication. Passwords are hashed with bcrypt; tokens are signed
with `SECRET_KEY` (HS256) and carry `sub` (user id) and `exp`.

### Required environment variables

```env
SECRET_KEY=<strong-random-secret>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

Generate a strong secret, e.g.:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

### Endpoints

| Method | Path                 | Auth | Description                |
| ------ | -------------------- | ---- | -------------------------- |
| POST   | `/api/auth/register` | —    | Register a new user (201)  |
| POST   | `/api/auth/login`    | —    | Login, returns JWT (200)   |
| GET    | `/api/auth/me`       | JWT  | Current user info (200)    |

### Register

```bash
curl -X POST http://127.0.0.1:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPassword123!"}'
```

### Login

```bash
curl -X POST http://127.0.0.1:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"TestPassword123!"}'
# -> {"access_token":"<jwt>","token_type":"bearer"}
```

### Current user (Authorization header)

```bash
curl http://127.0.0.1:8000/api/auth/me \
  -H "Authorization: Bearer <jwt>"
# -> {"id":1,"email":"test@example.com","role":"USER","created_at":"...","updated_at":"..."}
```

Invalid/expired tokens and missing tokens return `401`. Duplicate registration
returns `409`.

### Reusable dependencies (for future phases)

- `get_current_user` — resolves the `User` from a Bearer token; raises `401`
  on missing/invalid/expired tokens or unknown users.
- `require_admin` — wraps `get_current_user` and allows only `ADMIN` roles
  (raises `403`). Use this in upcoming enrollment/payment/certificate/admin
  routers.

## Status

- ✅ FastAPI app, CORS, global error handling, `/api/health`
- ✅ PostgreSQL connection (SQLAlchemy)
- ✅ Database models & Pydantic schemas
- ✅ Authentication (Phase 2C): register / login / `/me`, JWT, bcrypt,
  `get_current_user` + `require_admin` dependencies
- ⏳ Authorization rollout, enrollment, payment, certificate, admin dashboard (later phases)

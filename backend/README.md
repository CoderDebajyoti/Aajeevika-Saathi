# Aajeevika Saathi API

FastAPI service for beneficiary profiles, skill catalog, training programs, and provider organizations. FastAPI publishes interactive OpenAPI docs at `/docs` and ReDoc at `/redoc`.

## Start with Docker

From this directory:

```sh
docker compose up --build
```

The API is available at `http://localhost:8000`, with docs at `http://localhost:8000/docs`. PostgreSQL data persists in the `postgres_data` volume. The API container runs `alembic upgrade head` before starting.

## Run locally

Use Python 3.12 or newer and a PostgreSQL database. Create a virtual environment, install dependencies, and configure the environment:

```sh
python -m venv .venv
# Windows PowerShell: .\.venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
Copy-Item .env.example .env # PowerShell; on macOS/Linux copy .env.example .env
```

Set `DATABASE_URL` and `JWT_SECRET_KEY` in `.env`, then apply migrations and start the API:

```sh
alembic upgrade head
uvicorn app.main:app --reload
```

## Authentication and roles

Register with `POST /api/v1/auth/register` using JSON: `email`, `full_name`, `password` (at least 8 characters), and optional `role` (`beneficiary` or `provider`). Sign in with `POST /api/v1/auth/login` using form fields `username` (the email) and `password`. Send the returned access token as `Authorization: Bearer <token>`.

The public registration endpoint cannot create admin accounts. Admin users must be provisioned by a trusted operator directly in the database; admin-only operations include listing beneficiaries and creating skills. Beneficiaries can manage their own profile and selected skills. Providers create their organization profile and can publish, edit, and deactivate their own programs.

Provider, skill, and program records default to unverified. Public provider and skill catalogs include only verified records. Public program listings additionally require an active, verified program from a verified provider, and exclude qualification code `SGJ/Q0101` both on the program and its linked skills. There is no eligibility decision endpoint; scheme eligibility must remain a human-authorized process.

## API groups

- `authentication`: register, login, and current user
- `beneficiaries`: own profile and admin listing
- `skills`: public catalog and admin creation
- `providers`: public listing and provider's own profile
- `programs`: public active listings with location and skill filters; provider-owned create and update

List endpoints support bounded `offset` and `limit` pagination. Use Alembic revisions for schema changes (`alembic revision --autogenerate -m "describe change"`, then review the generated migration).

## Backend tests

Install test dependencies with `pip install -r requirements-test.txt`. Unit tests live in `tests/unit`; PostgreSQL integration tests live in `tests/postgres_integration`. Integration tests require a dedicated PostgreSQL database ending in `_test`, migrated to Alembic head. They use synthetic rows inside rollback-only transactions and never drop tables or volumes.

```powershell
$env:DATABASE_URL = "postgresql+psycopg://aajeevika:aajeevika@localhost:5432/aajeevika_saathi_test"
$env:TEST_DATABASE_URL = $env:DATABASE_URL
alembic upgrade head
pytest tests/unit
pytest tests/postgres_integration
```

`test_expired_batch_exclusion_contract` is an expected failure: the current API has no batch entity or expiry field, so expiry cannot yet be represented or enforced without a separate feature decision.

## Configuration

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLAlchemy PostgreSQL URL using the psycopg 3 driver |
| `JWT_SECRET_KEY` | Secret used to sign access tokens; set a strong random value outside local development |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access token lifetime (default 60) |
| `CORS_ORIGINS` | Comma-separated allowed app origins |

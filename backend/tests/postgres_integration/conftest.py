import os
from collections.abc import Iterator
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, text
from sqlalchemy.engine import Engine, make_url
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.security import create_access_token
from app.main import app
from app.models import Program, Provider, Skill, User


@pytest.fixture(scope="session")
def postgres_engine() -> Iterator[Engine]:
    url_text = os.getenv("TEST_DATABASE_URL")
    if not url_text:
        pytest.skip("Set TEST_DATABASE_URL to a dedicated PostgreSQL *_test database")
    url = make_url(url_text)
    if not url.drivername.startswith("postgresql") or not url.database or not url.database.endswith("_test"):
        pytest.fail("TEST_DATABASE_URL must target a PostgreSQL database whose name ends in _test")
    engine = create_engine(url_text, pool_pre_ping=True)
    try:
        with engine.connect() as connection:
            try:
                revision = connection.scalar(text("SELECT version_num FROM alembic_version"))
            except Exception as exc:
                pytest.fail(f"TEST_DATABASE_URL is not migrated to Alembic head: {type(exc).__name__}")
            if revision != "0002_catalog_publication_gates":
                pytest.fail("Run alembic upgrade head against TEST_DATABASE_URL before integration tests")
        yield engine
    finally:
        engine.dispose()


@pytest.fixture
def postgres_api(postgres_engine: Engine) -> Iterator[tuple[TestClient, Session]]:
    connection = postgres_engine.connect()
    outer_transaction = connection.begin()
    session = Session(bind=connection, join_transaction_mode="create_savepoint", expire_on_commit=False)

    def override_db():
        yield session

    app.dependency_overrides[get_db] = override_db
    try:
        with TestClient(app) as client:
            yield client, session
    finally:
        app.dependency_overrides.clear()
        session.close()
        outer_transaction.rollback()
        connection.close()


@pytest.fixture
def seed_catalog(postgres_api):
    _, db = postgres_api

    def seed(*, provider_verified=True, program_verified=True, active=True, qualification_code=None, skill_code=None, skill_verified=True):
        email = f"qa-{uuid4().hex}@example.test"
        user = User(email=email, full_name="Synthetic QA Provider", hashed_password="not-used", role="provider")
        db.add(user)
        db.flush()
        provider = Provider(user_id=user.id, organization_name=f"Synthetic Org {uuid4().hex[:8]}", verified=provider_verified)
        db.add(provider)
        skill = Skill(name=f"Synthetic Skill {uuid4().hex[:8]}", qualification_code=skill_code, verified=skill_verified)
        db.add(skill)
        db.flush()
        program = Program(
            provider_id=provider.id,
            title=f"Synthetic Program {uuid4().hex[:8]}",
            description="Synthetic integration test record",
            qualification_code=qualification_code,
            is_active=active,
            verified=program_verified,
            skills=[skill],
        )
        db.add(program)
        db.flush()
        return provider, skill, program

    return seed

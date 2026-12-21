from uuid import uuid4

import pytest

from app.models import User


@pytest.mark.postgres
def test_registration_login_and_beneficiary_role_restrictions(postgres_api):
    client, db = postgres_api
    email = f"beneficiary-{uuid4().hex}@example.test"
    registration = client.post(
        "/api/v1/auth/register",
        json={"email": email, "full_name": "Synthetic Beneficiary", "password": "Synthetic-Password-123!"},
    )
    assert registration.status_code == 201
    token = registration.json()["access_token"]
    user = db.query(User).filter_by(email=email).one()
    assert user.hashed_password != "Synthetic-Password-123!"

    login = client.post("/api/v1/auth/login", data={"username": email, "password": "Synthetic-Password-123!"})
    assert login.status_code == 200
    assert client.get("/api/v1/beneficiaries/me", headers={"Authorization": f"Bearer {token}"}).status_code == 200
    assert client.get("/api/v1/beneficiaries/me").status_code == 401
    assert client.post(
        "/api/v1/skills", json={"name": "Synthetic Skill"}, headers={"Authorization": f"Bearer {token}"}
    ).status_code == 403

    invalid_login = client.post("/api/v1/auth/login", data={"username": email, "password": "wrong-password"})
    assert invalid_login.status_code == 401
    assert client.get("/api/v1/auth/me", headers={"Authorization": "Bearer invalid.token.value"}).status_code == 401


@pytest.mark.postgres
def test_provider_cannot_read_beneficiary_profile(postgres_api):
    client, _ = postgres_api
    registration = client.post(
        "/api/v1/auth/register",
        json={
            "email": f"provider-{uuid4().hex}@example.test",
            "full_name": "Synthetic Provider",
            "password": "Synthetic-Password-123!",
            "role": "provider",
        },
    )
    assert registration.status_code == 201
    token = registration.json()["access_token"]
    response = client.get("/api/v1/beneficiaries/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 403


@pytest.mark.postgres
def test_registration_rejects_admin_role_and_invalid_password(postgres_api):
    client, _ = postgres_api
    base = {"email": f"invalid-{uuid4().hex}@example.test", "full_name": "Synthetic User"}
    assert client.post("/api/v1/auth/register", json={**base, "password": "Synthetic-Password-123!", "role": "admin"}).status_code == 422
    assert client.post("/api/v1/auth/register", json={**base, "password": "short"}).status_code == 422

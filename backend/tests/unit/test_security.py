import jwt
import pytest

from app.core.config import settings
from app.core.security import create_access_token, hash_password, verify_password


def test_passwords_are_hashed_and_verified():
    password = "Synthetic-Password-123!"
    hashed = hash_password(password)
    assert hashed != password
    assert verify_password(password, hashed)
    assert not verify_password("incorrect-password", hashed)


def test_access_token_signature_and_expiration(monkeypatch):
    token = create_access_token("42")
    claims = jwt.decode(token, settings.jwt_secret_key, algorithms=["HS256"])
    assert claims["sub"] == "42"
    with pytest.raises(jwt.InvalidTokenError):
        jwt.decode(token, "wrong-test-secret", algorithms=["HS256"])

    monkeypatch.setattr(settings, "access_token_expire_minutes", -1)
    expired = create_access_token("42")
    with pytest.raises(jwt.ExpiredSignatureError):
        jwt.decode(expired, settings.jwt_secret_key, algorithms=["HS256"])

import pytest

from app.models import Program, Provider, Skill
from app.schemas import ProgramCreate, ProgramRead, ProviderCreate, ProviderRead, SkillCreate, SkillRead


def test_publication_fields_match_orm_and_response_schemas():
    assert {"qualification_code", "verified"} <= set(Skill.__table__.columns.keys())
    assert {"qualification_code", "verified"} <= set(SkillRead.model_fields)
    assert "verified" in Provider.__table__.columns
    assert "verified" in ProviderRead.model_fields
    assert {"qualification_code", "is_active", "verified"} <= set(Program.__table__.columns.keys())
    assert {"qualification_code", "is_active", "verified"} <= set(ProgramRead.model_fields)


def test_clients_cannot_self_assert_publication_verification():
    assert "verified" not in SkillCreate.model_fields
    assert "verified" not in ProviderCreate.model_fields
    assert "verified" not in ProgramCreate.model_fields


def test_publication_defaults_match_migration_defaults():
    for model in (Skill, Provider, Program):
        column = model.__table__.columns["verified"]
        assert column.default is not None and column.default.arg is False
        assert column.server_default is not None
        assert str(column.server_default.arg).lower() == "false"
    active = Program.__table__.columns["is_active"]
    assert active.default is not None and active.default.arg is True
    assert active.server_default is not None
    assert str(active.server_default.arg).lower() == "true"


@pytest.mark.xfail(strict=True, reason="Program and schema have no batch expiry field, so expired-batch exclusion is not implementable without adding the omitted batch feature.")
def test_expired_batch_exclusion_contract():
    assert "batch_expires_at" in Program.__table__.columns

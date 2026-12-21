import pytest


@pytest.mark.postgres
@pytest.mark.parametrize(
    ("case", "kwargs", "expected_count"),
    [
        ("unverified-provider", {"provider_verified": False}, 0),
        ("unverified-program", {"program_verified": False}, 0),
        ("inactive-program", {"active": False}, 0),
        ("unverified-linked-skill", {"skill_verified": False}, 0),
        ("blocked-code-on-program", {"qualification_code": " sGj/q0101 "}, 0),
        ("blocked-code-on-linked-skill", {"skill_code": "SGJ/Q0101"}, 0),
        ("valid-verified-catalog", {}, 1),
    ],
)
def test_program_publication_gates(postgres_api, seed_catalog, case, kwargs, expected_count):
    client, _ = postgres_api
    _, _, program = seed_catalog(**kwargs)
    response = client.get("/api/v1/programs")
    assert response.status_code == 200, case
    records = response.json()
    ids = {record["id"] for record in records}
    assert (program.id in ids) == (expected_count == 1), case
    if expected_count:
        published = next(record for record in records if record["id"] == program.id)
        assert published["verified"] is True
        assert published["provider"]["verified"] is True
        assert all(skill["verified"] is True for skill in published["skills"])


@pytest.mark.postgres
def test_public_provider_and_skill_lists_exclude_unverified_records(postgres_api, seed_catalog):
    client, _ = postgres_api
    unverified_provider, unverified_skill, _ = seed_catalog(provider_verified=False, skill_verified=False)
    verified_provider, verified_skill, _ = seed_catalog()
    providers = client.get("/api/v1/providers")
    skills = client.get("/api/v1/skills")
    assert providers.status_code == skills.status_code == 200
    assert all(record["verified"] is True for record in providers.json())
    assert all(record["verified"] is True for record in skills.json())
    provider_ids = {record["id"] for record in providers.json()}
    skill_ids = {record["id"] for record in skills.json()}
    assert unverified_provider.id not in provider_ids
    assert verified_provider.id in provider_ids
    assert unverified_skill.id not in skill_ids
    assert verified_skill.id in skill_ids

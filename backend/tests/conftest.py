import os

# Application imports in unit tests must not depend on a developer's .env database.
os.environ["DATABASE_URL"] = "sqlite+pysqlite:///:memory:"
os.environ["JWT_SECRET_KEY"] = "unit-test-secret-do-not-use-outside-tests"

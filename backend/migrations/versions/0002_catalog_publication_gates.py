"""Add publication verification and qualification code fields."""

from alembic import op
import sqlalchemy as sa

revision = "0002_catalog_publication_gates"
down_revision = "0001_initial_schema"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("skills", sa.Column("qualification_code", sa.String(length=30), nullable=True))
    op.create_unique_constraint("uq_skills_qualification_code", "skills", ["qualification_code"])
    op.add_column("skills", sa.Column("verified", sa.Boolean(), server_default=sa.false(), nullable=False))
    op.add_column("programs", sa.Column("qualification_code", sa.String(length=30), nullable=True))
    op.add_column("programs", sa.Column("verified", sa.Boolean(), server_default=sa.false(), nullable=False))


def downgrade() -> None:
    op.drop_column("programs", "verified")
    op.drop_column("programs", "qualification_code")
    op.drop_column("skills", "verified")
    op.drop_constraint("uq_skills_qualification_code", "skills", type_="unique")
    op.drop_column("skills", "qualification_code")

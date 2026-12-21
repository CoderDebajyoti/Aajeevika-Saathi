from datetime import datetime

from sqlalchemy import Boolean, Column, DateTime, ForeignKey, String, Table, Text, UniqueConstraint, false, func, true
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

beneficiary_skills = Table(
    "beneficiary_skills", Base.metadata,
    Column("beneficiary_id", ForeignKey("beneficiaries.id", ondelete="CASCADE"), primary_key=True),
    Column("skill_id", ForeignKey("skills.id", ondelete="CASCADE"), primary_key=True),
)
program_skills = Table(
    "program_skills", Base.metadata,
    Column("program_id", ForeignKey("programs.id", ondelete="CASCADE"), primary_key=True),
    Column("skill_id", ForeignKey("skills.id", ondelete="CASCADE"), primary_key=True),
)


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    full_name: Mapped[str] = mapped_column(String(160))
    hashed_password: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(20), default="beneficiary")
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    beneficiary: Mapped["Beneficiary | None"] = relationship(back_populates="user", uselist=False)
    provider: Mapped["Provider | None"] = relationship(back_populates="user", uselist=False)


class Beneficiary(Base):
    __tablename__ = "beneficiaries"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    phone: Mapped[str | None] = mapped_column(String(30))
    location: Mapped[str | None] = mapped_column(String(200))
    education: Mapped[str | None] = mapped_column(String(120))
    user: Mapped[User] = relationship(back_populates="beneficiary")
    skills: Mapped[list["Skill"]] = relationship(secondary=beneficiary_skills, back_populates="beneficiaries")


class Skill(Base):
    __tablename__ = "skills"
    __table_args__ = (UniqueConstraint("qualification_code", name="uq_skills_qualification_code"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    qualification_code: Mapped[str | None] = mapped_column(String(30))
    description: Mapped[str | None] = mapped_column(Text)
    nsqf_level: Mapped[str | None] = mapped_column(String(30))
    verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default=false())
    beneficiaries: Mapped[list[Beneficiary]] = relationship(secondary=beneficiary_skills, back_populates="skills")
    programs: Mapped[list["Program"]] = relationship(secondary=program_skills, back_populates="skills")


class Provider(Base):
    __tablename__ = "providers"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), unique=True)
    organization_name: Mapped[str] = mapped_column(String(180))
    description: Mapped[str | None] = mapped_column(Text)
    location: Mapped[str | None] = mapped_column(String(200))
    verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default=false())
    user: Mapped[User] = relationship(back_populates="provider")
    programs: Mapped[list["Program"]] = relationship(back_populates="provider", cascade="all, delete-orphan")


class Program(Base):
    __tablename__ = "programs"
    __table_args__ = (UniqueConstraint("provider_id", "title", name="uq_program_provider_title"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    provider_id: Mapped[int] = mapped_column(ForeignKey("providers.id", ondelete="CASCADE"), index=True)
    title: Mapped[str] = mapped_column(String(180))
    qualification_code: Mapped[str | None] = mapped_column(String(30))
    description: Mapped[str] = mapped_column(Text)
    location: Mapped[str | None] = mapped_column(String(200))
    duration: Mapped[str | None] = mapped_column(String(100))
    application_url: Mapped[str | None] = mapped_column(String(500))
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, server_default=true())
    verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default=false())
    provider: Mapped[Provider] = relationship(back_populates="programs")
    skills: Mapped[list[Skill]] = relationship(secondary=program_skills, back_populates="programs")

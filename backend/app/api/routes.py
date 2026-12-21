from fastapi import APIRouter, Depends, HTTPException, Query, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import func, or_, select
from sqlalchemy.orm import Session, joinedload, selectinload

from app.api.deps import get_current_user, require_roles
from app.core.security import create_access_token, hash_password, verify_password
from app.db.session import get_db
from app.models import Beneficiary, Program, Provider, Skill, User
from app.schemas import (
    BeneficiaryRead, BeneficiaryUpdate, ProgramCreate, ProgramRead,
    ProgramUpdate, ProviderCreate, ProviderRead, RegisterRequest, SkillCreate,
    SkillRead, TokenResponse, UserRead,
)

api = APIRouter(prefix="/api/v1")


@api.post("/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED, tags=["authentication"])
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    if db.scalar(select(User).where(User.email == payload.email)):
        raise HTTPException(status_code=409, detail="Email is already registered")
    user = User(email=payload.email, full_name=payload.full_name, hashed_password=hash_password(payload.password), role=payload.role)
    db.add(user)
    db.flush()
    if user.role == "beneficiary":
        db.add(Beneficiary(user_id=user.id))
    db.commit()
    db.refresh(user)
    return TokenResponse(access_token=create_access_token(str(user.id)), user=user)


@api.post("/auth/login", response_model=TokenResponse, tags=["authentication"])
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == form.username))
    if not user or not verify_password(form.password, user.hashed_password) or not user.is_active:
        raise HTTPException(status_code=401, detail="Incorrect email or password", headers={"WWW-Authenticate": "Bearer"})
    return TokenResponse(access_token=create_access_token(str(user.id)), user=user)


@api.get("/auth/me", response_model=UserRead, tags=["authentication"])
def me(user: User = Depends(get_current_user)):
    return user


@api.get("/beneficiaries", response_model=list[BeneficiaryRead], tags=["beneficiaries"])
def list_beneficiaries(
    offset: int = Query(default=0, ge=0), limit: int = Query(default=50, ge=1, le=100),
    user: User = Depends(require_roles("admin")), db: Session = Depends(get_db),
):
    return db.scalars(select(Beneficiary).options(joinedload(Beneficiary.user), selectinload(Beneficiary.skills)).offset(offset).limit(limit)).unique().all()


@api.get("/beneficiaries/me", response_model=BeneficiaryRead, tags=["beneficiaries"])
def my_beneficiary_profile(user: User = Depends(require_roles("beneficiary")), db: Session = Depends(get_db)):
    profile = db.scalar(select(Beneficiary).options(joinedload(Beneficiary.user), selectinload(Beneficiary.skills)).where(Beneficiary.user_id == user.id))
    if not profile:
        raise HTTPException(status_code=404, detail="Beneficiary profile not found")
    return profile


@api.patch("/beneficiaries/me", response_model=BeneficiaryRead, tags=["beneficiaries"])
def update_my_beneficiary_profile(payload: BeneficiaryUpdate, user: User = Depends(require_roles("beneficiary")), db: Session = Depends(get_db)):
    profile = db.scalar(select(Beneficiary).options(joinedload(Beneficiary.user), selectinload(Beneficiary.skills)).where(Beneficiary.user_id == user.id))
    if not profile:
        raise HTTPException(status_code=404, detail="Beneficiary profile not found")
    changes = payload.model_dump(exclude_unset=True)
    skill_ids = changes.pop("skill_ids", None)
    for key, value in changes.items():
        setattr(profile, key, value)
    if skill_ids is not None:
        skills = db.scalars(select(Skill).where(Skill.id.in_(skill_ids))).all()
        if len(skills) != len(set(skill_ids)):
            raise HTTPException(status_code=422, detail="One or more skill IDs do not exist")
        profile.skills = list(skills)
    db.commit()
    db.refresh(profile)
    return profile


@api.get("/skills", response_model=list[SkillRead], tags=["skills"])
def list_skills(offset: int = Query(default=0, ge=0), limit: int = Query(default=100, ge=1, le=200), db: Session = Depends(get_db)):
    return db.scalars(select(Skill).where(Skill.verified.is_(True)).order_by(Skill.name).offset(offset).limit(limit)).all()


@api.post("/skills", response_model=SkillRead, status_code=201, tags=["skills"])
def create_skill(payload: SkillCreate, _: User = Depends(require_roles("admin")), db: Session = Depends(get_db)):
    skill = Skill(**payload.model_dump())
    db.add(skill)
    try:
        db.commit()
    except Exception:
        db.rollback()
        raise HTTPException(status_code=409, detail="A skill with this name already exists") from None
    db.refresh(skill)
    return skill


@api.get("/providers", response_model=list[ProviderRead], tags=["providers"])
def list_providers(offset: int = Query(default=0, ge=0), limit: int = Query(default=50, ge=1, le=100), db: Session = Depends(get_db)):
    return db.scalars(select(Provider).where(Provider.verified.is_(True)).order_by(Provider.organization_name).offset(offset).limit(limit)).all()


@api.post("/providers/me", response_model=ProviderRead, status_code=201, tags=["providers"])
def create_my_provider(payload: ProviderCreate, user: User = Depends(require_roles("provider")), db: Session = Depends(get_db)):
    if db.scalar(select(Provider).where(Provider.user_id == user.id)):
        raise HTTPException(status_code=409, detail="Provider profile already exists")
    provider = Provider(user_id=user.id, **payload.model_dump())
    db.add(provider)
    db.commit()
    db.refresh(provider)
    return provider


@api.get("/providers/me", response_model=ProviderRead, tags=["providers"])
def my_provider(user: User = Depends(require_roles("provider")), db: Session = Depends(get_db)):
    provider = db.scalar(select(Provider).where(Provider.user_id == user.id))
    if not provider:
        raise HTTPException(status_code=404, detail="Provider profile not found")
    return provider


def _owned_provider(db: Session, user: User) -> Provider:
    provider = db.scalar(select(Provider).where(Provider.user_id == user.id))
    if not provider:
        raise HTTPException(status_code=409, detail="Create your provider profile first")
    return provider


@api.get("/programs", response_model=list[ProgramRead], tags=["programs"])
def list_programs(
    location: str | None = None, skill_id: int | None = None,
    offset: int = Query(default=0, ge=0), limit: int = Query(default=50, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = (
        select(Program)
        .join(Program.provider)
        .options(joinedload(Program.provider), selectinload(Program.skills))
        .where(
            Program.is_active.is_(True),
            Program.verified.is_(True),
            Provider.verified.is_(True),
            or_(Program.qualification_code.is_(None), func.upper(func.trim(Program.qualification_code)) != "SGJ/Q0101"),
            ~Program.skills.any(Skill.verified.is_(False)),
            ~Program.skills.any(func.upper(func.trim(Skill.qualification_code)) == "SGJ/Q0101"),
        )
    )
    if location:
        query = query.where(Program.location.ilike(f"%{location}%"))
    if skill_id is not None:
        query = query.join(Program.skills).where(Skill.id == skill_id)
    return db.scalars(query.order_by(Program.title).offset(offset).limit(limit)).unique().all()


@api.post("/programs", response_model=ProgramRead, status_code=201, tags=["programs"])
def create_program(payload: ProgramCreate, user: User = Depends(require_roles("provider")), db: Session = Depends(get_db)):
    provider = _owned_provider(db, user)
    values = payload.model_dump(exclude={"skill_ids"})
    if values.get("application_url"):
        values["application_url"] = str(values["application_url"])
    skill_ids = payload.skill_ids
    skills = db.scalars(select(Skill).where(Skill.id.in_(skill_ids))).all() if skill_ids else []
    if len(skills) != len(set(skill_ids)):
        raise HTTPException(status_code=422, detail="One or more skill IDs do not exist")
    program = Program(provider_id=provider.id, **values, skills=list(skills))
    db.add(program)
    db.commit()
    return db.scalar(select(Program).options(joinedload(Program.provider), selectinload(Program.skills)).where(Program.id == program.id))


@api.patch("/programs/{program_id}", response_model=ProgramRead, tags=["programs"])
def update_program(program_id: int, payload: ProgramUpdate, user: User = Depends(require_roles("provider")), db: Session = Depends(get_db)):
    provider = _owned_provider(db, user)
    program = db.scalar(select(Program).options(joinedload(Program.provider), selectinload(Program.skills)).where(Program.id == program_id, Program.provider_id == provider.id))
    if not program:
        raise HTTPException(status_code=404, detail="Program not found")
    changes = payload.model_dump(exclude_unset=True)
    skill_ids = changes.pop("skill_ids", None)
    if skill_ids is not None:
        skills = db.scalars(select(Skill).where(Skill.id.in_(skill_ids))).all()
        if len(skills) != len(set(skill_ids)):
            raise HTTPException(status_code=422, detail="One or more skill IDs do not exist")
        program.skills = list(skills)
    for key, value in changes.items():
        setattr(program, key, str(value) if key == "application_url" and value else value)
    db.commit()
    db.refresh(program)
    return program

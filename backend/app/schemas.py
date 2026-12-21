from pydantic import BaseModel, ConfigDict, EmailStr, Field, HttpUrl


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class RegisterRequest(BaseModel):
    email: EmailStr
    full_name: str = Field(min_length=2, max_length=160)
    password: str = Field(min_length=8, max_length=128)
    role: str = Field(default="beneficiary", pattern="^(beneficiary|provider)$")


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserRead(ORMModel):
    id: int
    email: EmailStr
    full_name: str
    role: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserRead


class SkillBase(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    qualification_code: str | None = Field(default=None, max_length=30)
    description: str | None = None
    nsqf_level: str | None = Field(default=None, max_length=30)


class SkillCreate(SkillBase):
    pass


class SkillRead(ORMModel, SkillBase):
    id: int
    verified: bool


class BeneficiaryRead(ORMModel):
    id: int
    user_id: int
    phone: str | None
    location: str | None
    education: str | None
    skills: list[SkillRead]
    user: UserRead


class BeneficiaryUpdate(BaseModel):
    phone: str | None = Field(default=None, max_length=30)
    location: str | None = Field(default=None, max_length=200)
    education: str | None = Field(default=None, max_length=120)
    skill_ids: list[int] | None = None


class ProviderBase(BaseModel):
    organization_name: str = Field(min_length=2, max_length=180)
    description: str | None = None
    location: str | None = Field(default=None, max_length=200)


class ProviderCreate(ProviderBase):
    pass


class ProviderRead(ORMModel, ProviderBase):
    id: int
    user_id: int
    verified: bool


class ProgramBase(BaseModel):
    title: str = Field(min_length=3, max_length=180)
    qualification_code: str | None = Field(default=None, max_length=30)
    description: str = Field(min_length=5)
    location: str | None = Field(default=None, max_length=200)
    duration: str | None = Field(default=None, max_length=100)
    application_url: HttpUrl | None = None
    is_active: bool = True
    skill_ids: list[int] = Field(default_factory=list)


class ProgramCreate(ProgramBase):
    pass


class ProgramUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=3, max_length=180)
    qualification_code: str | None = Field(default=None, max_length=30)
    description: str | None = Field(default=None, min_length=5)
    location: str | None = Field(default=None, max_length=200)
    duration: str | None = Field(default=None, max_length=100)
    application_url: HttpUrl | None = None
    is_active: bool | None = None
    skill_ids: list[int] | None = None


class ProgramRead(ORMModel):
    id: int
    provider_id: int
    title: str
    qualification_code: str | None
    description: str
    location: str | None
    duration: str | None
    application_url: str | None
    is_active: bool
    verified: bool
    skills: list[SkillRead]
    provider: ProviderRead

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import api
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    description="Authentication and livelihood ecosystem APIs for beneficiaries, skills, programs, and providers.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(api)


@app.get("/health", tags=["system"])
def health():
    return {"status": "ok"}

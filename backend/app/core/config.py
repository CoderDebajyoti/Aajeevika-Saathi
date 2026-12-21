from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Aajeevika Saathi API"
    database_url: str = "postgresql+psycopg://aajeevika:aajeevika@localhost:5432/aajeevika_saathi"
    jwt_secret_key: str = "local-development-secret-change-before-deploying"
    access_token_expire_minutes: int = 60
    cors_origins: str = "http://localhost:8081,http://localhost:19006"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def allowed_origins(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()

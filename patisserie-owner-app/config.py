"""Environment configuration for the Patisserie Owner App."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def _load_dotenv(env_path: Path) -> None:
    """Load key=value pairs from .env without overriding already-set env vars."""
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


_load_dotenv(BASE_DIR / ".env")


@dataclass(frozen=True)
class AppConfig:
    db_provider: str
    database_path: Path
    local_storage_dir: Path
    supabase_url: str
    supabase_anon_key: str
    supabase_service_role_key: str
    supabase_storage_bucket: str
    host: str
    port: int
    default_currency: str
    low_stock_threshold: int

    @property
    def supabase_key(self) -> str:
        return self.supabase_service_role_key or self.supabase_anon_key

    @property
    def is_supabase_configured(self) -> bool:
        return bool(self.supabase_url.strip() and self.supabase_key.strip())


def load_config() -> AppConfig:
    provider = os.environ.get("DB_PROVIDER", "sqlite").strip().lower() or "sqlite"
    db_rel = os.environ.get("DATABASE_PATH", "data/patisserie.db").strip()
    storage_rel = os.environ.get("LOCAL_STORAGE_DIR", "storage/cakes").strip()

    db_path = Path(db_rel)
    if not db_path.is_absolute():
        db_path = BASE_DIR / db_path

    storage_dir = Path(storage_rel)
    if not storage_dir.is_absolute():
        storage_dir = BASE_DIR / storage_dir

    return AppConfig(
        db_provider=provider,
        database_path=db_path,
        local_storage_dir=storage_dir,
        supabase_url=os.environ.get("SUPABASE_URL", "").strip().rstrip("/"),
        supabase_anon_key=os.environ.get("SUPABASE_ANON_KEY", "").strip(),
        supabase_service_role_key=os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "").strip(),
        supabase_storage_bucket=os.environ.get("SUPABASE_STORAGE_BUCKET", "cakes-images").strip() or "cakes-images",
        host=os.environ.get("HOST", "127.0.0.1").strip() or "127.0.0.1",
        port=int(os.environ.get("PORT", "5050")),
        default_currency=os.environ.get("DEFAULT_CURRENCY", "₹").strip() or "₹",
        low_stock_threshold=max(1, int(os.environ.get("LOW_STOCK_THRESHOLD", "4"))),
    )

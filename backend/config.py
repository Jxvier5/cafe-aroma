# config.py  — única fuente de configuración del backend
import os
from decimal import Decimal
from dotenv import load_dotenv

load_dotenv()


def _lista(nombre: str, defecto: str) -> list[str]:
    return [x.strip() for x in os.getenv(nombre, defecto).split(",") if x.strip()]


ENTORNO = os.getenv("ENTORNO", "desarrollo")

JWT_SECRET = os.getenv("JWT_SECRET", "")
if len(JWT_SECRET) < 32:
    raise RuntimeError("Define JWT_SECRET (mínimo 32 caracteres) en backend/.env")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

CORS_ORIGINS = _lista("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")

TASA_IMPUESTO = Decimal(os.getenv("TASA_IMPUESTO", "0.07"))
UTC_OFFSET_HORAS = int(os.getenv("UTC_OFFSET_HORAS", "-5"))  # Panamá

MAX_UPLOAD_BYTES = int(os.getenv("MAX_UPLOAD_MB", "8")) * 1024 * 1024

ROLES = ("admin", "trabajador", "cliente")
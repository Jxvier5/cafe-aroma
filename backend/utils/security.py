# utils/security.py
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

import config
from database import get_db
from models.usuario import UsuarioModel

security_scheme = HTTPBearer(auto_error=False)


# ---------- Contraseñas ----------
def verificar_contrasena(plana: str, hasheada: str) -> bool:
    try:
        return bcrypt.checkpw(plana.encode("utf-8"), hasheada.encode("utf-8"))
    except ValueError:
        return False


def generar_hash_contrasena(contrasena: str) -> str:
    return bcrypt.hashpw(contrasena.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


# ---------- JWT ----------
def crear_token_acceso(data: dict) -> str:
    payload = data.copy()
    payload["exp"] = datetime.now(timezone.utc) + timedelta(minutes=config.ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode(payload, config.JWT_SECRET, algorithm=config.JWT_ALGORITHM)


def obtener_usuario_actual(credentials: HTTPAuthorizationCredentials = Depends(security_scheme)) -> dict:
    if not credentials:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "No autenticado",
                            headers={"WWW-Authenticate": "Bearer"})
    try:
        return jwt.decode(credentials.credentials, config.JWT_SECRET, algorithms=[config.JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Tu sesión ha expirado, inicia sesión de nuevo",
                            headers={"WWW-Authenticate": "Bearer"})
    except jwt.PyJWTError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Token inválido",
                            headers={"WWW-Authenticate": "Bearer"})


# ---------- RBAC ----------
def requerir_roles(*roles: str):
    """Dependencia: usuario autenticado, ACTIVO y con rol permitido (se valida contra la BD
    en cada request, así un cambio de rol o una desactivación aplica de inmediato)."""
    def dependencia(payload: dict = Depends(obtener_usuario_actual), db: Session = Depends(get_db)) -> UsuarioModel:
        try:
            usuario = db.get(UsuarioModel, int(payload.get("sub")))
        except (TypeError, ValueError):
            usuario = None
        if not usuario or not usuario.Activo:
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Cuenta inexistente o desactivada")
        if roles and usuario.Rol not in roles:
            raise HTTPException(status.HTTP_403_FORBIDDEN, "No tienes permisos para esta acción")
        return usuario
    return dependencia


usuario_autenticado = requerir_roles()
solo_admin = requerir_roles("admin")
solo_staff = requerir_roles("admin", "trabajador")


# ---------- Anti fuerza bruta (en memoria; en producción multi-proceso usa Redis) ----------
_INTENTOS: dict[str, deque] = defaultdict(deque)


def limitar_login(request: Request, max_intentos: int = 10, ventana_seg: int = 300):
    ip = request.client.host if request.client else "desconocida"
    ahora, cola = time.monotonic(), _INTENTOS[ip]
    while cola and ahora - cola[0] > ventana_seg:
        cola.popleft()
    if len(cola) >= max_intentos:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS,
                            "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.")
    cola.append(ahora)
# // utils/security.py
import os
from datetime import datetime, timedelta, timezone
import bcrypt
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

JWT_SECRET = os.getenv("JWT_SECRET", "secreto_temporal_por_si_falla_el_env")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))

security_scheme = HTTPBearer()

def verificar_contrasena(contrasena_plana: str, contrasena_encriptada: str) -> bool:
    return bcrypt.checkpw(
        contrasena_plana.encode('utf-8'), 
        contrasena_encriptada.encode('utf-8')
    )

def generar_hash_contrasena(contrasena: str) -> str:
    salt = bcrypt.gensalt()
    hash_bytes = bcrypt.hashpw(contrasena.encode('utf-8'), salt)
    return hash_bytes.decode('utf-8')

def crear_token_acceso(data: dict) -> str:
    datos_a_encriptar = data.copy()    
    tiempo_expiracion = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    datos_a_encriptar.update({"exp": tiempo_expiracion})
    return jwt.encode(datos_a_encriptar, JWT_SECRET, algorithm=JWT_ALGORITHM)

def obtener_usuario_actual(credentials: HTTPAuthorizationCredentials = Depends(security_scheme)) -> dict:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Tu sesión ha expirado, por favor inicia sesión de nuevo",
            headers={"WWW-Authenticate": "Bearer"}
        )
    except jwt.PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido o corrupto",
            headers={"WWW-Authenticate": "Bearer"}
        )

def verificar_admin(usuario_logueado: dict = Depends(obtener_usuario_actual)) -> dict:
    if usuario_logueado.get("rol") != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Acceso denegado: Se requieren permisos de administrador"
        )
    return usuario_logueado
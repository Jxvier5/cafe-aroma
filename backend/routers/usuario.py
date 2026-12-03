# // routers/usuario.py
from typing import List, Any
from fastapi import APIRouter, Depends, HTTPException, status, File, UploadFile
from sqlalchemy.orm import Session

from database import get_db
from schemas.usuario import UserResponse, UserUpdateProfile, CambiarPasswordRequest
from services.usuario import UsuarioService
from utils.security import verificar_admin, obtener_usuario_actual

router = APIRouter(prefix="/api/usuarios", tags=["Usuarios"])

def _extraer_usuario_id(usuario_actual: Any) -> int:
    """Función auxiliar para extraer e interpretar el ID del usuario desde la autenticación."""
    if isinstance(usuario_actual, dict):
        usuario_id = (
            usuario_actual.get("id") or 
            usuario_actual.get("sub") or 
            usuario_actual.get("usuario_id") or 
            usuario_actual.get("user_id")
        )
    else:
        usuario_id = getattr(usuario_actual, "id", None)

    try:
        return int(usuario_id)
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No se pudo identificar al usuario desde la autenticación"
        )

@router.get("/perfil", response_model=UserResponse)
def obtener_mi_perfil(
    db: Session = Depends(get_db),
    usuario_actual = Depends(obtener_usuario_actual)
):
    usuario_id = _extraer_usuario_id(usuario_actual)
    return UsuarioService.buscar_por_id(db, usuario_id)

@router.put("/perfil", response_model=UserResponse)
def actualizar_mi_perfil(
    datos: UserUpdateProfile,
    db: Session = Depends(get_db),
    usuario_actual = Depends(obtener_usuario_actual)
):
    usuario_id = _extraer_usuario_id(usuario_actual)
    return UsuarioService.actualizar_perfil(db, usuario_id, datos)

@router.post("/perfil/foto", response_model=UserResponse)
def subir_foto_perfil(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    usuario_actual = Depends(obtener_usuario_actual)
):
    usuario_id = _extraer_usuario_id(usuario_actual)
    return UsuarioService.subir_foto_perfil(db, usuario_id, file)

@router.post("/perfil/banner", response_model=UserResponse)
def subir_banner_perfil(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    usuario_actual = Depends(obtener_usuario_actual)
):
    usuario_id = _extraer_usuario_id(usuario_actual)
    return UsuarioService.subir_banner_perfil(db, usuario_id, file)

@router.put("/perfil/cambiar-password")
def cambiar_password(
    datos: CambiarPasswordRequest,
    db: Session = Depends(get_db),
    usuario_actual = Depends(obtener_usuario_actual)
):
    usuario_id = _extraer_usuario_id(usuario_actual)
    UsuarioService.cambiar_contrasena(db, usuario_id, datos)
    return {"mensaje": "Contraseña actualizada exitosamente"}

@router.get("/", response_model=List[UserResponse])
def listar_usuarios(
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):      
    return UsuarioService.listar_todos(db)

@router.get("/{usuario_id}", response_model=UserResponse)
def obtener_usuario(
    usuario_id: int, 
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):      
    return UsuarioService.buscar_por_id(db, usuario_id)
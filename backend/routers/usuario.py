# routers/usuario.py
from typing import List
from fastapi import APIRouter, Depends, File, UploadFile, status
from sqlalchemy.orm import Session

from database import get_db
from models.usuario import UsuarioModel
from schemas.usuario import (AdminUserCreate, AdminUserUpdate, CambiarPasswordRequest,
                             UserResponse, UserUpdateProfile)
from services.usuario import UsuarioService
from utils.security import solo_admin, usuario_autenticado

router = APIRouter(prefix="/api/usuarios", tags=["Usuarios"])


# ---------- Perfil propio (cualquier rol) ----------
@router.get("/perfil", response_model=UserResponse)
def mi_perfil(db: Session = Depends(get_db), yo: UsuarioModel = Depends(usuario_autenticado)):
    return UsuarioService.buscar_por_id(db, yo.id)


@router.put("/perfil", response_model=UserResponse)
def actualizar_mi_perfil(datos: UserUpdateProfile, db: Session = Depends(get_db),
                         yo: UsuarioModel = Depends(usuario_autenticado)):
    return UsuarioService.actualizar_perfil(db, yo.id, datos)


@router.post("/perfil/foto", response_model=UserResponse)
def subir_foto(file: UploadFile = File(...), db: Session = Depends(get_db),
               yo: UsuarioModel = Depends(usuario_autenticado)):
    return UsuarioService.subir_foto_perfil(db, yo.id, file)


@router.post("/perfil/banner", response_model=UserResponse)
def subir_banner(file: UploadFile = File(...), db: Session = Depends(get_db),
                 yo: UsuarioModel = Depends(usuario_autenticado)):
    return UsuarioService.subir_banner_perfil(db, yo.id, file)


@router.put("/perfil/cambiar-password")
def cambiar_password(datos: CambiarPasswordRequest, db: Session = Depends(get_db),
                     yo: UsuarioModel = Depends(usuario_autenticado)):
    UsuarioService.cambiar_contrasena(db, yo.id, datos)
    return {"mensaje": "Contraseña actualizada exitosamente"}


# ---------- Gestión de equipo (solo admin) ----------
@router.get("/", response_model=List[UserResponse])
def listar(db: Session = Depends(get_db), _: UsuarioModel = Depends(solo_admin)):
    return UsuarioService.listar_todos(db)


@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def crear_empleado(datos: AdminUserCreate, db: Session = Depends(get_db),
                   _: UsuarioModel = Depends(solo_admin)):
    return UsuarioService.admin_crear(db, datos)


@router.patch("/{usuario_id}", response_model=UserResponse)
def actualizar_usuario(usuario_id: int, datos: AdminUserUpdate, db: Session = Depends(get_db),
                       admin: UsuarioModel = Depends(solo_admin)):
    return UsuarioService.admin_actualizar(db, admin, usuario_id, datos)
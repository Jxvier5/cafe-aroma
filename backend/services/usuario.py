# // services/usuario.py
import os
import uuid
import shutil
from typing import List, Optional
from sqlalchemy.orm import Session
from fastapi import HTTPException, status, UploadFile

from repositories.usuario import UsuarioRepository
from schemas.usuario import (
    LoginRequest, 
    LoginResponse, 
    UserData, 
    UserRegister, 
    UserUpdateProfile, 
    CambiarPasswordRequest
)
from utils.security import verificar_contrasena, generar_hash_contrasena, crear_token_acceso

UPLOAD_DIR_AVATARS = os.path.join("static", "uploads", "avatars")
UPLOAD_DIR_BANNERS = os.path.join("static", "uploads", "banners")

os.makedirs(UPLOAD_DIR_AVATARS, exist_ok=True)
os.makedirs(UPLOAD_DIR_BANNERS, exist_ok=True)


class UsuarioService:

    @classmethod
    def autenticar_usuario(cls, db: Session, datos_login: LoginRequest) -> LoginResponse:
        usuario = UsuarioRepository.obtener_por_correo(db, datos_login.Correo)

        if not usuario or not verificar_contrasena(datos_login.Contrasena, usuario.Contrasena):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Correo o contraseña incorrectos"
            )

        payload_token = {
            "sub": str(usuario.id),
            "correo": usuario.Correo,
            "rol": usuario.Rol
        }

        token_acceso = crear_token_acceso(payload_token)
        respuesta_usuario = UserData(id=usuario.id, Nombre=usuario.Nombre, Rol=usuario.Rol)

        return LoginResponse(
            token=token_acceso,
            user=respuesta_usuario
        )

    @classmethod
    def registrar_usuario(cls, db: Session, datos_registro: UserRegister):
        usuario_existente = UsuarioRepository.obtener_por_correo(db, datos_registro.Correo)
        if usuario_existente:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="El correo ya está registrado en el sistema"
            )

        hash_seguro = generar_hash_contrasena(datos_registro.Contrasena)

        return UsuarioRepository.crear_usuario_con_cliente(
            db=db,
            nombre=datos_registro.Nombre,
            correo=datos_registro.Correo,
            contrasena_hasheada=hash_seguro,
            rol=datos_registro.Rol
        )

    @classmethod
    def listar_todos(cls, db: Session) -> List:
        return UsuarioRepository.obtener_todos(db)

    @classmethod
    def buscar_por_id(cls, db: Session, usuario_id: int):
        usuario = UsuarioRepository.obtener_por_id(db, usuario_id)
        if not usuario:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Usuario no encontrado"
            )
        return usuario

    @classmethod
    def actualizar_perfil(cls, db: Session, usuario_id: int, datos: UserUpdateProfile):
        usuario = cls.buscar_por_id(db, usuario_id)

        if datos.email != usuario.Correo:
            email_existe = UsuarioRepository.obtener_por_correo_excluyendo_id(db, datos.email, usuario_id)
            if email_existe:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="El correo electrónico ya está registrado por otro usuario"
                )

        return UsuarioRepository.actualizar_datos_perfil(
            db=db,
            usuario=usuario,
            nombre=datos.nombre,
            correo=datos.email,
            telefono=datos.telefono
        )

    @classmethod
    def cambiar_contrasena(cls, db: Session, usuario_id: int, datos: CambiarPasswordRequest):
        usuario = cls.buscar_por_id(db, usuario_id)

        if not verificar_contrasena(datos.contrasena_actual, usuario.Contrasena):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="La contraseña actual es incorrecta"
            )

        nueva_hash = generar_hash_contrasena(datos.contrasena_nueva)
        return UsuarioRepository.actualizar_contrasena(db, usuario_id, nueva_hash)

    @classmethod
    def subir_foto_perfil(cls, db: Session, usuario_id: int, file: UploadFile):
        cls.buscar_por_id(db, usuario_id)

        if not file.content_type or not file.content_type.startswith("image/"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="El archivo subido no es una imagen válida."
            )

        extension = file.filename.split(".")[-1] if "." in file.filename else "png"
        nombre_archivo = f"avatar_{usuario_id}_{uuid.uuid4().hex[:8]}.{extension}"
        ruta_guardado = os.path.join(UPLOAD_DIR_AVATARS, nombre_archivo)

        with open(ruta_guardado, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        foto_url = f"/static/uploads/avatars/{nombre_archivo}"
        return UsuarioRepository.actualizar_foto_perfil(db, usuario_id, foto_url)

    @classmethod
    def subir_banner_perfil(cls, db: Session, usuario_id: int, file: UploadFile):
        cls.buscar_por_id(db, usuario_id)

        if not file.content_type or not file.content_type.startswith("image/"):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="El archivo subido no es una imagen válida."
            )

        extension = file.filename.split(".")[-1] if "." in file.filename else "png"
        nombre_archivo = f"banner_{usuario_id}_{uuid.uuid4().hex[:8]}.{extension}"
        ruta_guardado = os.path.join(UPLOAD_DIR_BANNERS, nombre_archivo)

        with open(ruta_guardado, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        banner_url = f"/static/uploads/banners/{nombre_archivo}"
        return UsuarioRepository.actualizar_banner_perfil(db, usuario_id, banner_url)
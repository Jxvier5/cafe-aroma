# services/usuario.py
from typing import List
from fastapi import HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from models.usuario import UsuarioModel
from repositories.usuario import UsuarioRepository
from schemas.usuario import (AdminUserCreate, AdminUserUpdate, CambiarPasswordRequest, LoginRequest,
                             LoginResponse, UserData, UserRegister, UserUpdateProfile)
from utils.images import borrar_imagen_local, guardar_imagen
from utils.security import crear_token_acceso, generar_hash_contrasena, verificar_contrasena


class UsuarioService:

    @classmethod
    def autenticar_usuario(cls, db: Session, datos: LoginRequest) -> LoginResponse:
        usuario = UsuarioRepository.obtener_por_correo(db, datos.Correo.strip().lower()) \
            or UsuarioRepository.obtener_por_correo(db, datos.Correo.strip())
        if not usuario or not verificar_contrasena(datos.Contrasena, usuario.Contrasena):
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Correo o contraseña incorrectos")
        if not usuario.Activo:
            raise HTTPException(status.HTTP_403_FORBIDDEN, "Tu cuenta está desactivada. Contacta al administrador.")
        token = crear_token_acceso({"sub": str(usuario.id), "correo": usuario.Correo, "rol": usuario.Rol})
        return LoginResponse(token=token, user=UserData(id=usuario.id, Nombre=usuario.Nombre, Rol=usuario.Rol))

    @classmethod
    def registrar_usuario(cls, db: Session, datos: UserRegister, rol: str = "cliente") -> UsuarioModel:
        correo = datos.Correo.lower()
        if UsuarioRepository.obtener_por_correo(db, correo):
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "El correo ya está registrado")
        return UsuarioRepository.crear_usuario_con_cliente(
            db, datos.Nombre, correo, generar_hash_contrasena(datos.Contrasena), rol)

    @classmethod
    def admin_crear(cls, db: Session, datos: AdminUserCreate) -> UsuarioModel:
        return cls.registrar_usuario(db, datos, rol=datos.Rol)

    @classmethod
    def admin_actualizar(cls, db: Session, actor: UsuarioModel, usuario_id: int, datos: AdminUserUpdate):
        usuario = cls.buscar_por_id(db, usuario_id)
        campos = datos.model_dump(exclude_unset=True)
        if actor.id == usuario_id and (campos.get("Activo") is False or
                                       ("Rol" in campos and campos["Rol"] != usuario.Rol)):
            raise HTTPException(status.HTTP_400_BAD_REQUEST,
                                "No puedes cambiar tu propio rol ni desactivar tu propia cuenta")
        return UsuarioRepository.actualizar_admin(db, usuario, campos)

    @classmethod
    def listar_todos(cls, db: Session) -> List[UsuarioModel]:
        return UsuarioRepository.obtener_todos(db)

    @classmethod
    def buscar_por_id(cls, db: Session, usuario_id: int) -> UsuarioModel:
        usuario = UsuarioRepository.obtener_por_id(db, usuario_id)
        if not usuario:
            raise HTTPException(status.HTTP_404_NOT_FOUND, "Usuario no encontrado")
        return usuario

    @classmethod
    def actualizar_perfil(cls, db: Session, usuario_id: int, datos: UserUpdateProfile):
        usuario = cls.buscar_por_id(db, usuario_id)
        correo = datos.email.lower()
        if correo != usuario.Correo and UsuarioRepository.obtener_por_correo_excluyendo_id(db, correo, usuario_id):
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "Ese correo ya está registrado por otro usuario")
        return UsuarioRepository.actualizar_datos_perfil(db, usuario, datos.nombre, correo, datos.telefono or None)

    @classmethod
    def cambiar_contrasena(cls, db: Session, usuario_id: int, datos: CambiarPasswordRequest):
        usuario = cls.buscar_por_id(db, usuario_id)
        if not verificar_contrasena(datos.contrasena_actual, usuario.Contrasena):
            raise HTTPException(status.HTTP_400_BAD_REQUEST, "La contraseña actual es incorrecta")
        return UsuarioRepository.actualizar_contrasena(db, usuario_id, generar_hash_contrasena(datos.contrasena_nueva))

    @classmethod
    def subir_foto_perfil(cls, db: Session, usuario_id: int, file: UploadFile):
        usuario = cls.buscar_por_id(db, usuario_id)
        anterior = usuario.Foto_Perfil
        ruta = guardar_imagen(file, "avatars", f"avatar_{usuario_id}", max_px=800)
        resultado = UsuarioRepository.actualizar_foto_perfil(db, usuario_id, ruta)
        borrar_imagen_local(anterior)
        return resultado

    @classmethod
    def subir_banner_perfil(cls, db: Session, usuario_id: int, file: UploadFile):
        usuario = cls.buscar_por_id(db, usuario_id)
        anterior = usuario.Banner_Perfil
        ruta = guardar_imagen(file, "banners", f"banner_{usuario_id}", max_px=1920)
        resultado = UsuarioRepository.actualizar_banner_perfil(db, usuario_id, ruta)
        borrar_imagen_local(anterior)
        return resultado
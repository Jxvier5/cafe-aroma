# repositories/usuario.py
from typing import List, Optional
from sqlalchemy.orm import Session, joinedload
from models.usuario import ClienteModel, UsuarioModel


class UsuarioRepository:

    @classmethod
    def obtener_por_correo(cls, db: Session, correo: str) -> Optional[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)) \
            .filter(UsuarioModel.Correo == correo).first()

    @classmethod
    def obtener_por_correo_excluyendo_id(cls, db: Session, correo: str, usuario_id: int):
        return db.query(UsuarioModel).filter(UsuarioModel.Correo == correo, UsuarioModel.id != usuario_id).first()

    @classmethod
    def obtener_por_id(cls, db: Session, usuario_id: int) -> Optional[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)) \
            .filter(UsuarioModel.id == usuario_id).first()

    @classmethod
    def obtener_todos(cls, db: Session) -> List[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)) \
            .order_by(UsuarioModel.Rol, UsuarioModel.Nombre).all()

    @classmethod
    def crear_usuario_con_cliente(cls, db: Session, nombre: str, correo: str,
                                  contrasena_hasheada: str, rol: str) -> UsuarioModel:
        nuevo = UsuarioModel(Nombre=nombre, Correo=correo, Contrasena=contrasena_hasheada, Rol=rol, Activo=True)
        db.add(nuevo)
        db.flush()
        # Todos los roles tienen ficha de cliente (así también pueden hacer pedidos y guardar teléfono)
        db.add(ClienteModel(Usuario_ID=nuevo.id, Nombre=nombre, Telefono=None))
        db.commit()
        return cls.obtener_por_id(db, nuevo.id)

    @classmethod
    def actualizar_datos_perfil(cls, db: Session, usuario: UsuarioModel, nombre: str,
                                correo: str, telefono: Optional[str] = None) -> UsuarioModel:
        usuario.Nombre, usuario.Correo = nombre, correo
        cliente = db.query(ClienteModel).filter(ClienteModel.Usuario_ID == usuario.id).first()
        if cliente:
            cliente.Nombre = nombre
            cliente.Telefono = telefono
        else:
            db.add(ClienteModel(Nombre=nombre, Telefono=telefono, Usuario_ID=usuario.id))
        db.commit()
        return cls.obtener_por_id(db, usuario.id)

    @classmethod
    def actualizar_admin(cls, db: Session, usuario: UsuarioModel, campos: dict) -> UsuarioModel:
        for k in ("Nombre", "Rol", "Activo"):
            if k in campos and campos[k] is not None:
                setattr(usuario, k, campos[k])
        if campos.get("Nombre") and usuario.cliente:
            usuario.cliente.Nombre = campos["Nombre"]
        db.commit()
        return cls.obtener_por_id(db, usuario.id)

    @classmethod
    def actualizar_contrasena(cls, db: Session, usuario_id: int, hash_nuevo: str):
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Contrasena = hash_nuevo
            db.commit()
        return usuario

    @classmethod
    def actualizar_foto_perfil(cls, db: Session, usuario_id: int, ruta: str):
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Foto_Perfil = ruta
            db.commit()
            db.refresh(usuario)
        return usuario

    @classmethod
    def actualizar_banner_perfil(cls, db: Session, usuario_id: int, ruta: str):
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Banner_Perfil = ruta
            db.commit()
            db.refresh(usuario)
        return usuario
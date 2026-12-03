# // repositories/usuario.py
from typing import Optional, List
from sqlalchemy.orm import Session, joinedload
from models.usuario import UsuarioModel, ClienteModel

class UsuarioRepository:

    @classmethod
    def obtener_por_correo(cls, db: Session, correo: str) -> Optional[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)).filter(UsuarioModel.Correo == correo).first()

    @classmethod
    def obtener_por_correo_excluyendo_id(cls, db: Session, correo: str, usuario_id: int) -> Optional[UsuarioModel]:
        return db.query(UsuarioModel).filter(
            UsuarioModel.Correo == correo,
            UsuarioModel.id != usuario_id
        ).first()

    @classmethod
    def obtener_por_id(cls, db: Session, usuario_id: int) -> Optional[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)).filter(UsuarioModel.id == usuario_id).first()

    @classmethod
    def obtener_todos(cls, db: Session) -> List[UsuarioModel]:
        return db.query(UsuarioModel).options(joinedload(UsuarioModel.cliente)).all()

    @classmethod
    def crear_usuario_con_cliente(
        cls, 
        db: Session, 
        nombre: str, 
        correo: str, 
        contrasena_hasheada: str, 
        rol: str
    ) -> UsuarioModel:
        nuevo_usuario = UsuarioModel(
            Nombre=nombre,
            Correo=correo,
            Contrasena=contrasena_hasheada,
            Rol=rol
        )
        db.add(nuevo_usuario)
        db.flush()

        if rol == "cliente":
            nuevo_cliente = ClienteModel(
                Usuario_ID=nuevo_usuario.id,
                Nombre=nombre,
                Telefono=""
            )
            db.add(nuevo_cliente)

        db.commit()
        db.refresh(nuevo_usuario)
        return cls.obtener_por_id(db, nuevo_usuario.id)

    @classmethod
    def actualizar_datos_perfil(
        cls, 
        db: Session, 
        usuario: UsuarioModel, 
        nombre: str, 
        correo: str, 
        telefono: Optional[str] = None
    ) -> UsuarioModel:
        usuario.Nombre = nombre
        usuario.Correo = correo

        cliente = db.query(ClienteModel).filter(ClienteModel.Usuario_ID == usuario.id).first()
        if cliente:
            cliente.Nombre = nombre
            if telefono is not None:
                cliente.Telefono = telefono
        else:
            cliente = ClienteModel(
                Nombre=nombre,
                Telefono=telefono,
                Usuario_ID=usuario.id
            )
            db.add(cliente)

        db.commit()
        return cls.obtener_por_id(db, usuario.id)

    @classmethod
    def actualizar_contrasena(cls, db: Session, usuario_id: int, contrasena_hasheada: str) -> Optional[UsuarioModel]:
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Contrasena = contrasena_hasheada
            db.commit()
            db.refresh(usuario)
        return usuario

    @classmethod
    def actualizar_foto_perfil(cls, db: Session, usuario_id: int, ruta_foto: str) -> Optional[UsuarioModel]:
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Foto_Perfil = ruta_foto
            db.commit()
            db.refresh(usuario)
        return usuario

    @classmethod
    def actualizar_banner_perfil(cls, db: Session, usuario_id: int, ruta_banner: str) -> Optional[UsuarioModel]:
        usuario = cls.obtener_por_id(db, usuario_id)
        if usuario:
            usuario.Banner_Perfil = ruta_banner
            db.commit()
            db.refresh(usuario)
        return usuario
# models/usuario.py
from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import relationship
from database import Base


class UsuarioModel(Base):
    __tablename__ = "usuario"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Nombre = Column(String(100), nullable=False)
    Correo = Column(String(100), unique=True, nullable=False)
    Contrasena = Column(String(255), nullable=False)
    Rol = Column(String(20), nullable=False, default="cliente")  # admin | trabajador | cliente
    Activo = Column(Boolean, nullable=False, default=True, server_default="1")
    Foto_Perfil = Column(String(255), nullable=True)
    Banner_Perfil = Column(String(255), nullable=True)
    FechaCreacion = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    cliente = relationship("ClienteModel", back_populates="usuario", uselist=False,
                           lazy="joined", cascade="all, delete-orphan")

    @property
    def Telefono(self):
        return self.cliente.Telefono if self.cliente else None


class ClienteModel(Base):
    __tablename__ = "cliente"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Nombre = Column(String(100), nullable=False)
    Telefono = Column(String(20), nullable=True)
    Usuario_ID = Column(Integer, ForeignKey("usuario.id"), nullable=False)

    usuario = relationship("UsuarioModel", back_populates="cliente")
# models/usuario.py
from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from database import Base

class UsuarioModel(Base):
    __tablename__ = "usuario" 

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Nombre = Column(String(100), nullable=False)
    Correo = Column(String(100), unique=True, nullable=False)
    Contrasena = Column(String(255), nullable=False)
    Rol = Column(String(20), nullable=False)
    Foto_Perfil = Column(String(255), nullable=True)
    Banner_Perfil = Column(String(255), nullable=True)    

    cliente = relationship(
        "ClienteModel", 
        back_populates="usuario", 
        uselist=False, 
        lazy="joined",
        cascade="all, delete-orphan"
    )
    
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
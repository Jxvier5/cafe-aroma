# models/producto.py
from sqlalchemy import Boolean, Column, Integer, Numeric, String
from database import Base


class ProductoModel(Base):
    __tablename__ = "producto"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Nombre = Column(String(100), nullable=False)
    Descripcion = Column(String(255), nullable=True)
    Precio = Column(Numeric(10, 2), nullable=False)
    Categoria = Column(String(50), nullable=False, index=True)
    Disponible = Column(Boolean, default=True)
    Foto = Column(String(255), nullable=True)
    Cantidad = Column(Integer, nullable=False, default=0)
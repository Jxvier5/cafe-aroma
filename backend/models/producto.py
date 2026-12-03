# // models/producto.py
from sqlalchemy import Column, Integer, String, Numeric, Boolean
from database import Base

class ProductoModel(Base):
    __tablename__ = "producto"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Nombre = Column(String(100), nullable=False)
    Precio = Column(Numeric(10, 2), nullable=False)
    Categoria = Column(String(50), nullable=False)
    Disponible = Column(Boolean, default=True)
    Foto = Column(String(255), nullable=True)    
    Cantidad = Column(Integer, nullable=False, default=10)
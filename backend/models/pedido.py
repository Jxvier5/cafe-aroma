# // models/pedido.py
from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Numeric
from sqlalchemy.orm import relationship

from database import Base

class PedidoModel(Base):
    __tablename__ = "pedido" 

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    NumPedido = Column(String(50), nullable=False)
    Cliente_ID = Column(Integer, ForeignKey("cliente.id"), nullable=False) 
    Subtotal = Column(Numeric(10, 2), nullable=False, default=0.00)
    Impuesto = Column(Numeric(10, 2), nullable=False, default=0.00)
    PrecioTotal = Column(Numeric(10, 2), nullable=False, default=0.00)
    Estado = Column(String(50), nullable=False, default="Pendiente")
    Fecha = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    detalles = relationship("DetallePedidoModel", back_populates="pedido", cascade="all, delete-orphan")


class DetallePedidoModel(Base):
    __tablename__ = "detalle_pedido" 

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Pedido_ID = Column(Integer, ForeignKey("pedido.id"), nullable=False)
    Producto_ID = Column(Integer, ForeignKey("producto.id"), nullable=False)
    Cantidad = Column(Integer, nullable=False)
    PrecioUnitario = Column(Numeric(10, 2), nullable=False)
    Subtotal = Column(Numeric(10, 2), nullable=False)

    pedido = relationship("PedidoModel", back_populates="detalles")
    producto = relationship("ProductoModel")
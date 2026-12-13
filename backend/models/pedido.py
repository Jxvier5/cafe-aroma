# models/pedido.py
from datetime import datetime, timezone
from sqlalchemy import Column, DateTime, ForeignKey, Index, Integer, Numeric, String
from sqlalchemy.orm import relationship

from database import Base
from models.usuario import ClienteModel  # noqa: F401
from models.producto import ProductoModel  # noqa: F401


class PedidoModel(Base):
    __tablename__ = "pedido"
    __table_args__ = (Index("idx_pedido_estado_fecha", "Estado", "Fecha"),)

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    NumPedido = Column(String(50), nullable=False, unique=True)
    Cliente_ID = Column(Integer, ForeignKey("cliente.id"), nullable=False, index=True)
    Subtotal = Column(Numeric(10, 2), nullable=False, default=0)
    Impuesto = Column(Numeric(10, 2), nullable=False, default=0)
    PrecioTotal = Column(Numeric(10, 2), nullable=False, default=0)
    Estado = Column(String(50), nullable=False, default="Pendiente")
    Notas = Column(String(500), nullable=True)
    Fecha = Column(DateTime, default=lambda: datetime.now(timezone.utc))  # UTC

    cliente = relationship("ClienteModel", lazy="joined")
    detalles = relationship("DetallePedidoModel", back_populates="pedido",
                            cascade="all, delete-orphan", lazy="selectin")

    @property
    def Cliente_Nombre(self):
        return self.cliente.Nombre if self.cliente else None


class DetallePedidoModel(Base):
    __tablename__ = "detalle_pedido"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    Pedido_ID = Column(Integer, ForeignKey("pedido.id"), nullable=False)
    Producto_ID = Column(Integer, ForeignKey("producto.id"), nullable=False)
    Cantidad = Column(Integer, nullable=False)
    PrecioUnitario = Column(Numeric(10, 2), nullable=False)
    Subtotal = Column(Numeric(10, 2), nullable=False)
    Notas = Column(String(255), nullable=True)

    pedido = relationship("PedidoModel", back_populates="detalles")
    producto = relationship("ProductoModel", lazy="joined")

    @property
    def Producto_Nombre(self):
        return self.producto.Nombre if self.producto else None
# repositories/pedido.py
from datetime import datetime
from typing import List
from sqlalchemy import func
from sqlalchemy.orm import Session

from models.pedido import PedidoModel
from models.producto import ProductoModel
from models.usuario import ClienteModel

ESTADOS_FINALES = ("Entregado", "Cancelado")


class PedidoRepository:

    @classmethod
    def guardar_pedido(cls, db: Session, pedido: PedidoModel) -> PedidoModel:
        db.add(pedido)
        db.commit()
        db.refresh(pedido)
        return pedido

    @classmethod
    def obtener_por_id(cls, db: Session, pedido_id: int):
        return db.query(PedidoModel).filter(PedidoModel.id == pedido_id).first()

    @classmethod
    def obtener_todos(cls, db: Session, solo_activos: bool = False, limit: int = 500) -> List[PedidoModel]:
        q = db.query(PedidoModel)
        if solo_activos:
            q = q.filter(PedidoModel.Estado.notin_(ESTADOS_FINALES))
        return q.order_by(PedidoModel.Fecha.desc(), PedidoModel.id.desc()).limit(limit).all()

    @classmethod
    def obtener_por_cliente(cls, db: Session, cliente_id: int) -> List[PedidoModel]:
        return db.query(PedidoModel).filter(PedidoModel.Cliente_ID == cliente_id) \
            .order_by(PedidoModel.Fecha.desc(), PedidoModel.id.desc()).limit(100).all()

    @classmethod
    def actualizar_estado(cls, db: Session, pedido: PedidoModel, nuevo_estado: str) -> PedidoModel:
        pedido.Estado = nuevo_estado
        db.commit()
        db.refresh(pedido)
        return pedido

    @classmethod
    def obtener_cliente_por_usuario_id(cls, db: Session, usuario_id: int):
        return db.query(ClienteModel).filter(ClienteModel.Usuario_ID == usuario_id).first()

    @classmethod
    def obtener_productos_bloqueados(cls, db: Session, ids: List[int]) -> List[ProductoModel]:
        """SELECT ... FOR UPDATE ordenado por id: evita sobreventa y deadlocks."""
        return db.query(ProductoModel).filter(ProductoModel.id.in_(ids)) \
            .order_by(ProductoModel.id).with_for_update().all()

    @classmethod
    def sumar_ventas_rango_fecha(cls, db: Session, inicio_utc: datetime, fin_utc: datetime) -> float:
        total = db.query(func.sum(PedidoModel.PrecioTotal)).filter(
            PedidoModel.Fecha >= inicio_utc, PedidoModel.Fecha <= fin_utc,
            PedidoModel.Estado == "Entregado").scalar()
        return float(total) if total else 0.0
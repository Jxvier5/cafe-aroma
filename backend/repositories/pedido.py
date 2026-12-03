# // repositories/pedido.py
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import func
from models.pedido import PedidoModel
from models.producto import ProductoModel
from models.usuario import ClienteModel

class PedidoRepository:

    @classmethod
    def guardar_pedido(cls, db: Session, nuevo_pedido: PedidoModel):
        db.add(nuevo_pedido)
        db.commit()
        db.refresh(nuevo_pedido)
        return nuevo_pedido

    @classmethod
    def obtener_por_id(cls, db: Session, pedido_id: int):
        return db.query(PedidoModel).filter(PedidoModel.id == pedido_id).first()

    @classmethod
    def obtener_todos(cls, db: Session):
        return db.query(PedidoModel).all()

    @classmethod
    def obtener_por_cliente(cls, db: Session, cliente_id: int):
        return db.query(PedidoModel).filter(PedidoModel.Cliente_ID == cliente_id).all()
    
    @classmethod
    def actualizar_estado(cls, db: Session, pedido_model: PedidoModel, nuevo_estado: str):
        pedido_model.Estado = nuevo_estado
        db.commit()
        db.refresh(pedido_model)
        return pedido_model
    
    @classmethod
    def obtener_cliente_por_usuario_id(cls, db: Session, usuario_id: int) -> ClienteModel | None:
        return db.query(ClienteModel).filter(ClienteModel.Usuario_ID == usuario_id).first()

    @classmethod
    def obtener_cliente_por_id(cls, db: Session, cliente_id: int) -> ClienteModel | None:
        return db.query(ClienteModel).filter(ClienteModel.id == cliente_id).first()
    
    @classmethod
    def obtener_producto_por_id(cls, db: Session, producto_id: int) -> ProductoModel | None:
        return db.query(ProductoModel).filter(ProductoModel.id == producto_id).first()

    @classmethod
    def sumar_ventas_rango_fecha(cls, db: Session, inicio_utc: datetime, fin_utc: datetime) -> float:
        total = db.query(func.sum(PedidoModel.PrecioTotal))\
            .filter(
                PedidoModel.Fecha >= inicio_utc,
                PedidoModel.Fecha <= fin_utc,
                PedidoModel.Estado == 'Entregado'
            ).scalar()
        return float(total) if total else 0.0
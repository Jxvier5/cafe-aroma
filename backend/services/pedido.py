# services/pedido.py
import random
from datetime import datetime, time, timedelta, timezone
from decimal import ROUND_HALF_UP, Decimal

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

import config
from models.pedido import DetallePedidoModel, PedidoModel
from repositories.pedido import PedidoRepository
from schemas.pedido import PedidoCreate

CENT = Decimal("0.01")

# Máquina de estados: solo se permiten estos saltos
FLUJO = {
    "Pendiente": {"Preparando", "Cancelado"},
    "Preparando": {"Listo", "Cancelado"},
    "Listo": {"Entregado", "Cancelado"},
    "Entregado": set(),
    "Cancelado": set(),
}


class PedidoService:

    @classmethod
    def obtener_ventas_hoy(cls, db: Session) -> float:
        tz = timezone(timedelta(hours=config.UTC_OFFSET_HORAS))
        hoy = datetime.now(tz).date()
        ini = datetime.combine(hoy, time.min, tzinfo=tz).astimezone(timezone.utc).replace(tzinfo=None)
        fin = datetime.combine(hoy, time.max, tzinfo=tz).astimezone(timezone.utc).replace(tzinfo=None)
        return PedidoRepository.sumar_ventas_rango_fecha(db, ini, fin)

    @classmethod
    def crear_pedido(cls, db: Session, data: PedidoCreate, usuario_id: int) -> PedidoModel:
        cliente = PedidoRepository.obtener_cliente_por_usuario_id(db, usuario_id)
        if not cliente:
            raise HTTPException(status.HTTP_404_NOT_FOUND, "Tu usuario no tiene perfil de cliente asociado.")

        # Los precios SIEMPRE se leen de la BD; el total del frontend se ignora por completo.
        ids = sorted({d.Producto_ID for d in data.detalles})
        productos = {p.id: p for p in PedidoRepository.obtener_productos_bloqueados(db, ids)}

        subtotal = Decimal("0.00")
        detalles = []
        for item in data.detalles:
            p = productos.get(item.Producto_ID)
            if not p:
                raise HTTPException(status.HTTP_404_NOT_FOUND, f"El producto #{item.Producto_ID} ya no existe en el menú.")
            if not p.Disponible or p.Cantidad <= 0:
                raise HTTPException(status.HTTP_400_BAD_REQUEST, f"'{p.Nombre}' no está disponible en este momento.")
            if p.Cantidad < item.Cantidad:
                raise HTTPException(status.HTTP_400_BAD_REQUEST,
                                    f"Stock insuficiente para '{p.Nombre}'. Disponibles: {p.Cantidad}.")
            p.Cantidad -= item.Cantidad
            if p.Cantidad == 0:
                p.Disponible = False

            precio = Decimal(str(p.Precio))
            sub_item = (precio * item.Cantidad).quantize(CENT)
            subtotal += sub_item
            detalles.append(DetallePedidoModel(
                Producto_ID=p.id, Cantidad=item.Cantidad, PrecioUnitario=precio,
                Subtotal=sub_item, Notas=(item.Notas or None)))

        impuesto = (subtotal * config.TASA_IMPUESTO).quantize(CENT, ROUND_HALF_UP)
        pedido = PedidoModel(
            NumPedido=f"PED-{datetime.now().strftime('%y%m%d%H%M%S')}-{random.randint(100, 999)}",
            Cliente_ID=cliente.id, Subtotal=subtotal, Impuesto=impuesto,
            PrecioTotal=subtotal + impuesto, Estado="Pendiente",
            Notas=(data.Notas or None), detalles=detalles)
        return PedidoRepository.guardar_pedido(db, pedido)   # un solo commit: pedido + stock

    @classmethod
    def listar_todos(cls, db: Session, solo_activos: bool = False, limit: int = 500):
        return PedidoRepository.obtener_todos(db, solo_activos, limit)

    @classmethod
    def obtener_detalle(cls, db: Session, pedido_id: int) -> PedidoModel:
        pedido = PedidoRepository.obtener_por_id(db, pedido_id)
        if not pedido:
            raise HTTPException(status.HTTP_404_NOT_FOUND, f"El pedido {pedido_id} no existe.")
        return pedido

    @classmethod
    def cambiar_estado(cls, db: Session, pedido_id: int, nuevo_estado: str) -> PedidoModel:
        pedido = cls.obtener_detalle(db, pedido_id)
        if nuevo_estado == pedido.Estado:
            return pedido
        if nuevo_estado not in FLUJO.get(pedido.Estado, set()):
            raise HTTPException(status.HTTP_400_BAD_REQUEST,
                                f"No se puede pasar de '{pedido.Estado}' a '{nuevo_estado}'.")

        if nuevo_estado == "Cancelado":     # devolver stock en la misma transacción
            ids = sorted({d.Producto_ID for d in pedido.detalles})
            productos = {p.id: p for p in PedidoRepository.obtener_productos_bloqueados(db, ids)}
            for d in pedido.detalles:
                p = productos.get(d.Producto_ID)
                if p:
                    estaba_agotado = p.Cantidad == 0
                    p.Cantidad += d.Cantidad
                    if estaba_agotado:
                        p.Disponible = True
        return PedidoRepository.actualizar_estado(db, pedido, nuevo_estado)

    @classmethod
    def listar_mis_pedidos(cls, db: Session, usuario_id: int):
        cliente = PedidoRepository.obtener_cliente_por_usuario_id(db, usuario_id)
        return PedidoRepository.obtener_por_cliente(db, cliente.id) if cliente else []
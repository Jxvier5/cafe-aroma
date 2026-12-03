# // services/pedido.py
import random
from decimal import Decimal
from datetime import datetime, time, timedelta, timezone
from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from models.pedido import PedidoModel, DetallePedidoModel
from repositories.pedido import PedidoRepository
from schemas.pedido import PedidoCreate

class PedidoService:

    @classmethod
    def _enriquecer_pedidos(cls, db: Session, pedidos):
        """Agrega los nombres de cliente y productos a las respuestas del ORM."""
        if not pedidos:
            return pedidos
        
        es_lista = isinstance(pedidos, list)
        lista_pedidos = pedidos if es_lista else [pedidos]

        for p in lista_pedidos:
            cliente = PedidoRepository.obtener_cliente_por_id(db, p.Cliente_ID)
            p.Cliente_Nombre = getattr(cliente, "Nombre", f"Cliente #{p.Cliente_ID}") if cliente else f"Cliente #{p.Cliente_ID}"

            for d in p.detalles:
                producto = PedidoRepository.obtener_producto_por_id(db, d.Producto_ID)
                d.Producto_Nombre = producto.Nombre if producto else f"Producto #{d.Producto_ID}"

        return pedidos if es_lista else lista_pedidos[0]

    @classmethod
    def obtener_ventas_hoy(cls, db: Session) -> float:
        panama_tz = timezone(timedelta(hours=-5))
        hoy_panama = datetime.now(panama_tz).date()
        
        inicio_local = datetime.combine(hoy_panama, time.min).replace(tzinfo=panama_tz)
        fin_local = datetime.combine(hoy_panama, time.max).replace(tzinfo=panama_tz)
        
        inicio_utc = inicio_local.astimezone(timezone.utc).replace(tzinfo=None)
        fin_utc = fin_local.astimezone(timezone.utc).replace(tzinfo=None)
        
        return PedidoRepository.sumar_ventas_rango_fecha(db, inicio_utc, fin_utc)

    @classmethod
    def crear_pedido(cls, db: Session, pedido_data: PedidoCreate, usuario_id: int):
        cliente = PedidoRepository.obtener_cliente_por_usuario_id(db, usuario_id)
        if not cliente:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="El usuario actual no tiene un perfil de cliente asociado."
            )

        fecha_str = datetime.now().strftime("%Y%m%d%H%M%S")
        num_pedido = f"PED-{fecha_str}-{random.randint(100, 999)}"

        subtotal_pedido = Decimal("0.00")
        detalles_modelos = []

        for item in pedido_data.detalles:
            producto = PedidoRepository.obtener_producto_por_id(db, item.Producto_ID)

            if not producto:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Producto con ID {item.Producto_ID} no encontrado en el menú."
                )

            if not producto.Disponible:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"El producto '{producto.Nombre}' no está disponible en este momento."
                )

            if producto.Cantidad < item.Cantidad:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Stock insuficiente para '{producto.Nombre}'. Disponibles: {producto.Cantidad}, Solicitados: {item.Cantidad}"
                )

            # Descontar stock
            producto.Cantidad -= item.Cantidad
            if producto.Cantidad == 0:
                producto.Disponible = False

            precio_unitario = Decimal(str(producto.Precio))
            subtotal_item = precio_unitario * item.Cantidad
            subtotal_pedido += subtotal_item

            nuevo_detalle = DetallePedidoModel(
                Producto_ID=item.Producto_ID,
                Cantidad=item.Cantidad,
                PrecioUnitario=precio_unitario,
                Subtotal=subtotal_item
            )
            detalles_modelos.append(nuevo_detalle)

        TASA_IMPUESTO = Decimal("0.07")
        impuesto_pedido = subtotal_pedido * TASA_IMPUESTO
        total_pedido = subtotal_pedido + impuesto_pedido

        nuevo_pedido = PedidoModel(
            NumPedido=num_pedido,
            Cliente_ID=cliente.id,
            Subtotal=subtotal_pedido,
            Impuesto=impuesto_pedido,
            PrecioTotal=total_pedido,
            Estado="Pendiente",
            detalles=detalles_modelos 
        )

        pedido_guardado = PedidoRepository.guardar_pedido(db, nuevo_pedido)
        return cls._enriquecer_pedidos(db, pedido_guardado)

    @classmethod
    def listar_todos(cls, db: Session):
        pedidos = PedidoRepository.obtener_todos(db)
        return cls._enriquecer_pedidos(db, pedidos)

    @classmethod
    def obtener_detalle(cls, db: Session, pedido_id: int):
        pedido = PedidoRepository.obtener_por_id(db, pedido_id)
        if not pedido:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"El pedido con ID {pedido_id} no fue encontrado."
            )
        return cls._enriquecer_pedidos(db, pedido) 

    @classmethod
    def cambiar_estado(cls, db: Session, pedido_id: int, nuevo_estado: str):
        pedido = PedidoRepository.obtener_por_id(db, pedido_id)
        if not pedido:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"El pedido con ID {pedido_id} no fue encontrado."
            )

        if pedido.Estado == "Cancelado":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No se puede modificar el estado de un pedido que ya ha sido cancelado."
            )

        estados_validos = ["Pendiente", "Preparando", "Listo", "Entregado", "Cancelado"]
        if nuevo_estado not in estados_validos:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Estado inválido. Los permitidos son: {', '.join(estados_validos)}"
            )

        if nuevo_estado == "Cancelado":
            from services.producto import ProductoService
            for detalle in pedido.detalles:
                ProductoService.devolver_stock(db, detalle.Producto_ID, detalle.Cantidad)

        pedido_actualizado = PedidoRepository.actualizar_estado(db, pedido, nuevo_estado)
        return cls._enriquecer_pedidos(db, pedido_actualizado)

    @classmethod
    def listar_mis_pedidos(cls, db: Session, usuario_id: int):
        cliente = PedidoRepository.obtener_cliente_por_usuario_id(db, usuario_id)
        if not cliente:
            return []
        pedidos = PedidoRepository.obtener_por_cliente(db, cliente.id)
        return cls._enriquecer_pedidos(db, pedidos)
# // schemas/pedido.py
from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
from decimal import Decimal

class DetallePedidoCreate(BaseModel):
    Producto_ID: int = Field(..., description="ID del café o producto")
    Cantidad: int = Field(..., gt=0, description="La cantidad debe ser mayor a cero")

class PedidoCreate(BaseModel):
    detalles: List[DetallePedidoCreate] = Field(..., min_length=1, description="El pedido debe tener al menos un producto")

class ActualizarEstadoSchema(BaseModel):
    estado: str

class DetallePedidoResponse(BaseModel):
    id: int
    Producto_ID: int
    Producto_Nombre: Optional[str] = None
    Cantidad: int
    PrecioUnitario: Decimal
    Subtotal: Decimal

    class Config:
        from_attributes = True

class PedidoResponse(BaseModel):
    id: int
    NumPedido: str
    Cliente_ID: int
    Cliente_Nombre: Optional[str] = None
    Subtotal: Decimal
    Impuesto: Decimal
    PrecioTotal: Decimal
    Estado: str
    Fecha: datetime
    detalles: List[DetallePedidoResponse] 

    class Config:
        from_attributes = True
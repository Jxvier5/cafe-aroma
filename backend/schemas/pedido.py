# schemas/pedido.py
from datetime import datetime, timezone
from typing import List, Literal, Optional
from pydantic import BaseModel, ConfigDict, Field, field_serializer


class DetallePedidoCreate(BaseModel):
    Producto_ID: int
    Cantidad: int = Field(..., gt=0, le=50)
    Notas: Optional[str] = Field(None, max_length=255)


class PedidoCreate(BaseModel):
    detalles: List[DetallePedidoCreate] = Field(..., min_length=1, max_length=50)
    Notas: Optional[str] = Field(None, max_length=500)


class ActualizarEstadoSchema(BaseModel):
    estado: Literal["Pendiente", "Preparando", "Listo", "Entregado", "Cancelado"]


class DetallePedidoResponse(BaseModel):
    id: int
    Producto_ID: int
    Producto_Nombre: Optional[str] = None
    Cantidad: int
    PrecioUnitario: float
    Subtotal: float
    Notas: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)


class PedidoResponse(BaseModel):
    id: int
    NumPedido: str
    Cliente_ID: int
    Cliente_Nombre: Optional[str] = None
    Subtotal: float
    Impuesto: float
    PrecioTotal: float
    Estado: str
    Notas: Optional[str] = None
    Fecha: datetime
    detalles: List[DetallePedidoResponse]
    model_config = ConfigDict(from_attributes=True)

    @field_serializer("Fecha")
    def _fecha_utc(self, v: datetime) -> str:
        # La BD guarda UTC "naive"; se envía con zona para que el navegador la convierta bien.
        return (v.replace(tzinfo=timezone.utc) if v.tzinfo is None else v).isoformat()
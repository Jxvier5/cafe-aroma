# // schemas/producto.py
from pydantic import BaseModel, Field, HttpUrl
from typing import Optional

class ProductoCreate(BaseModel):
    Nombre: str = Field(..., min_length=1, max_length=100, description="El nombre no puede estar vacío")
    Precio: float = Field(..., gt=0, description="El precio debe ser mayor a 0")
    Categoria: str = Field(..., min_length=1, max_length=50)
    Disponible: Optional[bool] = True
    Foto: Optional[str] = None
    Cantidad: int

class ProductoResponse(BaseModel):
    id: int
    Nombre: str
    Precio: float
    Categoria: str
    Disponible: bool
    Foto: Optional[str] = None
    Cantidad: int

    class Config:
        from_attributes = True
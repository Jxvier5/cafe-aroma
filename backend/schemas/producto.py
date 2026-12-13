# schemas/producto.py
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ProductoCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    Nombre: str = Field(..., min_length=1, max_length=100)
    Descripcion: Optional[str] = Field(None, max_length=255)
    Precio: float = Field(..., gt=0, le=100000)
    Categoria: str = Field(..., min_length=1, max_length=50)
    Disponible: bool = True
    Cantidad: int = Field(0, ge=0, le=100000)


class ProductoUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    Nombre: Optional[str] = Field(None, min_length=1, max_length=100)
    Descripcion: Optional[str] = Field(None, max_length=255)
    Precio: Optional[float] = Field(None, gt=0, le=100000)
    Categoria: Optional[str] = Field(None, min_length=1, max_length=50)
    Disponible: Optional[bool] = None
    Cantidad: Optional[int] = Field(None, ge=0, le=100000)


class StockUpdate(BaseModel):
    """Lo único que puede tocar un trabajador."""
    Cantidad: Optional[int] = Field(None, ge=0, le=100000)
    Disponible: Optional[bool] = None


class ProductoResponse(BaseModel):
    id: int
    Nombre: str
    Descripcion: Optional[str] = None
    Precio: float
    Categoria: str
    Disponible: bool
    Foto: Optional[str] = None
    Cantidad: int
    model_config = ConfigDict(from_attributes=True)
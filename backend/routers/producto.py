# routers/producto.py
from typing import List, Optional
from fastapi import APIRouter, Depends, File, UploadFile, status
from sqlalchemy.orm import Session

from database import get_db
from schemas.producto import ProductoCreate, ProductoResponse, ProductoUpdate, StockUpdate
from services.producto import ProductoService
from utils.security import solo_admin, solo_staff

router = APIRouter(prefix="/api/productos", tags=["Productos"])


@router.get("/", response_model=List[ProductoResponse])
def listar(busqueda: Optional[str] = None, categoria: Optional[str] = None,
           solo_disponibles: Optional[bool] = None, db: Session = Depends(get_db)):
    return ProductoService.listar_con_filtros(db, busqueda, categoria, solo_disponibles)


@router.get("/{producto_id}", response_model=ProductoResponse)
def obtener(producto_id: int, db: Session = Depends(get_db)):
    return ProductoService.buscar_por_id(db, producto_id)


@router.post("/", response_model=ProductoResponse, status_code=status.HTTP_201_CREATED)
def crear(producto: ProductoCreate, db: Session = Depends(get_db), _=Depends(solo_admin)):
    return ProductoService.crear_nuevo(db, producto)


@router.patch("/{producto_id}", response_model=ProductoResponse)
def actualizar(producto_id: int, datos: ProductoUpdate, db: Session = Depends(get_db), _=Depends(solo_admin)):
    return ProductoService.actualizar_producto(db, producto_id, datos.model_dump(exclude_unset=True))


@router.patch("/{producto_id}/stock", response_model=ProductoResponse)
def actualizar_stock(producto_id: int, datos: StockUpdate, db: Session = Depends(get_db), _=Depends(solo_staff)):
    """Trabajador y admin: solo stock y disponibilidad (nunca precios ni eliminación)."""
    return ProductoService.actualizar_producto(db, producto_id, datos.model_dump(exclude_unset=True))


@router.delete("/{producto_id}")
def eliminar(producto_id: int, db: Session = Depends(get_db), _=Depends(solo_admin)):
    return ProductoService.eliminar_producto(db, producto_id)


@router.post("/{producto_id}/imagen")
def subir_imagen(producto_id: int, file: UploadFile = File(...), db: Session = Depends(get_db), _=Depends(solo_admin)):
    return ProductoService.procesar_y_subir_imagen(db, producto_id, file)
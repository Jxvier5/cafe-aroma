# // routers/producto.py
from typing import List, Optional
from fastapi import APIRouter, Depends, status, UploadFile, File
from sqlalchemy.orm import Session

from database import get_db
from schemas.producto import ProductoCreate, ProductoResponse
from services.producto import ProductoService 
from utils.security import verificar_admin

router = APIRouter(prefix="/api/productos", tags=["Productos"])

@router.get("/", response_model=List[ProductoResponse])
def listar_productos(
    busqueda: Optional[str] = None, 
    categoria: Optional[str] = None, 
    solo_disponibles: Optional[bool] = None, 
    db: Session = Depends(get_db)
):
    return ProductoService.listar_con_filtros(
        db=db, 
        busqueda=busqueda, 
        categoria=categoria, 
        solo_disponibles=solo_disponibles
    )

@router.get("/{producto_id}", response_model=ProductoResponse)
def obtener_producto(producto_id: int, db: Session = Depends(get_db)):
    return ProductoService.buscar_por_id(db, producto_id)

@router.post("/", response_model=ProductoResponse, status_code=status.HTTP_201_CREATED)
def crear_producto(
    producto: ProductoCreate, 
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):
    return ProductoService.crear_nuevo(db, producto)

@router.put("/{producto_id}", response_model=ProductoResponse)
def actualizar_producto(
    producto_id: int,
    producto_data: ProductoCreate,
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):
    try:
        datos_dict = producto_data.model_dump(exclude_unset=True)
    except AttributeError:
        datos_dict = producto_data.dict(exclude_unset=True)

    return ProductoService.actualizar_producto(db, producto_id, datos_dict)

@router.delete("/{producto_id}", status_code=status.HTTP_200_OK)
def eliminar_producto(
    producto_id: int, 
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):
    return ProductoService.eliminar_producto(db, producto_id)

@router.post("/{producto_id}/imagen", status_code=status.HTTP_200_OK)
def subir_imagen_producto(
    producto_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):
    return ProductoService.procesar_y_subir_imagen(db, producto_id, file)
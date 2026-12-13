# services/producto.py
from typing import List, Optional
from fastapi import HTTPException, UploadFile, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from models.producto import ProductoModel
from repositories.producto import ProductoRepository
from schemas.producto import ProductoCreate
from utils.images import borrar_imagen_local, guardar_imagen


class ProductoService:

    @classmethod
    def listar_con_filtros(cls, db: Session, busqueda: Optional[str] = None,
                           categoria: Optional[str] = None,
                           solo_disponibles: Optional[bool] = None) -> List[ProductoModel]:
        return ProductoRepository.obtener_con_filtros(db, busqueda, categoria, solo_disponibles)

    @classmethod
    def buscar_por_id(cls, db: Session, producto_id: int) -> ProductoModel:
        producto = ProductoRepository.obtener_por_id(db, producto_id)
        if not producto:
            raise HTTPException(status.HTTP_404_NOT_FOUND, "Producto no encontrado")
        return producto

    @classmethod
    def crear_nuevo(cls, db: Session, data: ProductoCreate) -> ProductoModel:
        return ProductoRepository.crear(db, data)

    @classmethod
    def actualizar_producto(cls, db: Session, producto_id: int, datos: dict) -> ProductoModel:
        return ProductoRepository.actualizar(db, cls.buscar_por_id(db, producto_id), datos)

    @classmethod
    def eliminar_producto(cls, db: Session, producto_id: int) -> dict:
        producto = cls.buscar_por_id(db, producto_id)
        nombre, foto = producto.Nombre, producto.Foto
        try:
            ProductoRepository.eliminar(db, producto)
        except IntegrityError:
            db.rollback()
            raise HTTPException(status.HTTP_409_CONFLICT,
                                "Este producto tiene pedidos asociados y no se puede eliminar. "
                                "Márcalo como no disponible.")
        borrar_imagen_local(foto)
        return {"detail": f"Producto '{nombre}' eliminado correctamente."}

    @classmethod
    def procesar_y_subir_imagen(cls, db: Session, producto_id: int, file: UploadFile) -> dict:
        producto = cls.buscar_por_id(db, producto_id)
        anterior = producto.Foto
        url = guardar_imagen(file, "products", f"producto_{producto_id}", max_px=1200)
        ProductoRepository.actualizar_foto(db, producto, url)
        borrar_imagen_local(anterior)
        return {"detail": "Imagen subida con éxito", "foto_url": url}
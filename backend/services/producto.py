# // services/producto.py
import os
import time
import shutil
from typing import Optional, List
from fastapi import HTTPException, status, UploadFile
from sqlalchemy.orm import Session

from models.producto import ProductoModel
from repositories.producto import ProductoRepository
from schemas.producto import ProductoCreate

class ProductoService:

    @classmethod
    def listar_todos(cls, db: Session) -> List[ProductoModel]:
        return ProductoRepository.obtener_todos(db)

    @classmethod
    def buscar_por_id(cls, db: Session, producto_id: int) -> ProductoModel:
        producto = ProductoRepository.obtener_por_id(db, producto_id)
        if not producto:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Producto no encontrado"
            )
        return producto

    @classmethod
    def crear_nuevo(cls, db: Session, producto_data: ProductoCreate) -> ProductoModel:
        return ProductoRepository.crear(db, producto_data)

    @classmethod
    def listar_con_filtros(
        cls,
        db: Session,
        busqueda: Optional[str] = None,
        categoria: Optional[str] = None,
        solo_disponibles: Optional[bool] = None
    ) -> List[ProductoModel]:
        return ProductoRepository.obtener_con_filtros(db, busqueda, categoria, solo_disponibles)

    @classmethod
    def actualizar_producto(cls, db: Session, producto_id: int, datos_nuevos: dict) -> ProductoModel:
        producto = cls.buscar_por_id(db, producto_id)
        return ProductoRepository.actualizar(db, producto, datos_nuevos)

    @classmethod
    def devolver_stock(cls, db: Session, producto_id: int, cantidad_a_devolver: int) -> ProductoModel:
        producto = cls.buscar_por_id(db, producto_id)
        nueva_cantidad = producto.Cantidad + cantidad_a_devolver
        
        datos_actualizar = {"Cantidad": nueva_cantidad}
        if not producto.Disponible and nueva_cantidad > 0:
            datos_actualizar["Disponible"] = True

        return ProductoRepository.actualizar(db, producto, datos_actualizar)

    @classmethod
    def eliminar_producto(cls, db: Session, producto_id: int) -> dict:
        producto = cls.buscar_por_id(db, producto_id)
        nombre_producto = producto.Nombre
        
        ProductoRepository.eliminar(db, producto)
        return {"detail": f"Producto '{nombre_producto}' eliminado correctamente."}

    @classmethod
    def procesar_y_subir_imagen(cls, db: Session, producto_id: int, file: UploadFile) -> dict:
        producto = cls.buscar_por_id(db, producto_id)

        extension = file.filename.split(".")[-1].lower() if "." in file.filename else ""
        if extension not in ["jpg", "jpeg", "png", "webp"]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Formato de imagen no permitido (solo jpg, jpeg, png, webp)"
            )

        os.makedirs(os.path.join("static", "uploads"), exist_ok=True)
        
        timestamp = int(time.time())
        nombre_archivo = f"producto_{producto_id}_{timestamp}.{extension}"
        ruta_guardado = os.path.join("static", "uploads", nombre_archivo)

        with open(ruta_guardado, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        url_imagen = f"http://127.0.0.1:8000/static/uploads/{nombre_archivo}"
        ProductoRepository.actualizar_foto(db, producto, url_imagen)

        return {"detail": "Imagen subida con éxito", "foto_url": url_imagen}
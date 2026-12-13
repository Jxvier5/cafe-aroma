# repositories/producto.py
from typing import List, Optional
from sqlalchemy.orm import Session
from models.producto import ProductoModel
from schemas.producto import ProductoCreate

CAMPOS_EDITABLES = {"Nombre", "Descripcion", "Precio", "Categoria", "Disponible", "Cantidad"}


class ProductoRepository:

    @classmethod
    def obtener_por_id(cls, db: Session, producto_id: int) -> Optional[ProductoModel]:
        return db.query(ProductoModel).filter(ProductoModel.id == producto_id).first()

    @classmethod
    def obtener_con_filtros(cls, db: Session, busqueda: Optional[str] = None,
                            categoria: Optional[str] = None,
                            solo_disponibles: Optional[bool] = None) -> List[ProductoModel]:
        q = db.query(ProductoModel)
        if busqueda:
            q = q.filter(ProductoModel.Nombre.ilike(f"%{busqueda}%"))
        if categoria:
            q = q.filter(ProductoModel.Categoria.ilike(categoria))
        if solo_disponibles is True:
            q = q.filter(ProductoModel.Disponible == True, ProductoModel.Cantidad > 0)  # noqa: E712
        elif solo_disponibles is False:
            q = q.filter(ProductoModel.Disponible == False)  # noqa: E712
        return q.order_by(ProductoModel.Categoria, ProductoModel.Nombre).all()

    @classmethod
    def crear(cls, db: Session, data: ProductoCreate) -> ProductoModel:
        producto = ProductoModel(
            Nombre=data.Nombre, Descripcion=data.Descripcion, Precio=data.Precio,
            Categoria=data.Categoria, Cantidad=data.Cantidad,
            Disponible=bool(data.Disponible and data.Cantidad > 0),
        )
        db.add(producto)
        db.commit()
        db.refresh(producto)
        return producto

    @classmethod
    def actualizar(cls, db: Session, producto: ProductoModel, datos: dict) -> ProductoModel:
        for k, v in datos.items():
            if k in CAMPOS_EDITABLES:
                setattr(producto, k, v)
        if producto.Cantidad <= 0:          # regla de negocio: sin stock = no disponible
            producto.Disponible = False
        db.commit()
        db.refresh(producto)
        return producto

    @classmethod
    def actualizar_foto(cls, db: Session, producto: ProductoModel, url: str) -> ProductoModel:
        producto.Foto = url
        db.commit()
        db.refresh(producto)
        return producto

    @classmethod
    def eliminar(cls, db: Session, producto: ProductoModel) -> None:
        db.delete(producto)
        db.commit()
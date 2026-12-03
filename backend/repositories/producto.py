# // repositories/producto.py
from typing import Optional, List
from sqlalchemy.orm import Session
from models.producto import ProductoModel
from schemas.producto import ProductoCreate

class ProductoRepository:
    
    @classmethod
    def obtener_todos(cls, db: Session) -> List[ProductoModel]:
        return db.query(ProductoModel).all()

    @classmethod
    def obtener_por_id(cls, db: Session, producto_id: int) -> Optional[ProductoModel]:
        return db.query(ProductoModel).filter(ProductoModel.id == producto_id).first()

    @classmethod
    def obtener_con_filtros(
        cls, 
        db: Session, 
        busqueda: Optional[str] = None, 
        categoria: Optional[str] = None, 
        solo_disponibles: Optional[bool] = None
    ) -> List[ProductoModel]:
        query = db.query(ProductoModel)

        if busqueda:
            query = query.filter(ProductoModel.Nombre.ilike(f"%{busqueda}%"))
        if categoria:
            query = query.filter(ProductoModel.Categoria.ilike(categoria))
        if solo_disponibles is True:
            query = query.filter(ProductoModel.Disponible == True, ProductoModel.Cantidad > 0)
        elif solo_disponibles is False:
            query = query.filter(ProductoModel.Disponible == False)

        return query.all()

    @classmethod
    def crear(cls, db: Session, producto_data: ProductoCreate) -> ProductoModel:
        db_producto = ProductoModel(
            Nombre=producto_data.Nombre,
            Precio=producto_data.Precio,
            Categoria=producto_data.Categoria,
            Disponible=producto_data.Disponible,
            Foto=producto_data.Foto
        )
        db.add(db_producto)
        db.commit()
        db.refresh(db_producto)
        return db_producto

    @classmethod
    def actualizar(cls, db: Session, producto: ProductoModel, datos_nuevos: dict) -> ProductoModel:
        for llave, valor in datos_nuevos.items():
            if hasattr(producto, llave):
                setattr(producto, llave, valor)

        if producto.Cantidad == 0:
            producto.Disponible = False

        db.commit()
        db.refresh(producto)
        return producto

    @classmethod
    def actualizar_foto(cls, db: Session, producto: ProductoModel, url_foto: str) -> ProductoModel:
        producto.Foto = url_foto
        db.commit()
        db.refresh(producto)
        return producto

    @classmethod
    def eliminar(cls, db: Session, producto: ProductoModel) -> None:
        db.delete(producto)
        db.commit()
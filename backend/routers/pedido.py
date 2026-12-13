# routers/pedido.py
from typing import List
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from database import get_db
from models.usuario import UsuarioModel
from schemas.pedido import ActualizarEstadoSchema, PedidoCreate, PedidoResponse
from services.pedido import PedidoService
from utils.security import solo_admin, solo_staff, usuario_autenticado

router = APIRouter(prefix="/api/pedidos", tags=["Pedidos"])


@router.get("/ventas-hoy")
def ventas_hoy(db: Session = Depends(get_db), _=Depends(solo_admin)):   # finanzas: solo admin
    return {"ventas_hoy": PedidoService.obtener_ventas_hoy(db)}


@router.post("/", response_model=PedidoResponse, status_code=status.HTTP_201_CREATED)
def crear(data: PedidoCreate, db: Session = Depends(get_db), yo: UsuarioModel = Depends(usuario_autenticado)):
    return PedidoService.crear_pedido(db, data, yo.id)


@router.get("/", response_model=List[PedidoResponse])
def listar(activos: bool = False, limit: int = Query(500, ge=1, le=2000),
           db: Session = Depends(get_db), _=Depends(solo_staff)):
    return PedidoService.listar_todos(db, activos, limit)


@router.get("/mis-pedidos", response_model=List[PedidoResponse])
def mis_pedidos(db: Session = Depends(get_db), yo: UsuarioModel = Depends(usuario_autenticado)):
    return PedidoService.listar_mis_pedidos(db, yo.id)


@router.get("/{id}", response_model=PedidoResponse)
def detalle(id: int, db: Session = Depends(get_db), _=Depends(solo_staff)):
    return PedidoService.obtener_detalle(db, id)


@router.patch("/{id}/estado", response_model=PedidoResponse)
def cambiar_estado(id: int, payload: ActualizarEstadoSchema, db: Session = Depends(get_db), _=Depends(solo_staff)):
    return PedidoService.cambiar_estado(db, id, payload.estado)
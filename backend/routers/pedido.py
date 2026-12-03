# // routers/pedido.py
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from database import get_db
from schemas.pedido import PedidoCreate, PedidoResponse, ActualizarEstadoSchema
from services.pedido import PedidoService
from utils.security import obtener_usuario_actual, verificar_admin

router = APIRouter(prefix="/api/pedidos", tags=["Pedidos"])

@router.get("/ventas-hoy")
def obtener_ventas_del_dia(db: Session = Depends(get_db)):
    total = PedidoService.obtener_ventas_hoy(db)
    return {"ventas_hoy": total}

@router.post("/", response_model=PedidoResponse, status_code=status.HTTP_201_CREATED)
def crear_nuevo_pedido(
    pedido_data: PedidoCreate,
    db: Session = Depends(get_db),
    usuario_logueado: dict = Depends(obtener_usuario_actual)
):
    usuario_id = int(usuario_logueado.get("sub"))
    return PedidoService.crear_pedido(db, pedido_data, usuario_id)

@router.get("/", response_model=List[PedidoResponse])
def listar_pedidos(
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin) 
):
    return PedidoService.listar_todos(db)

@router.get("/mis-pedidos", response_model=List[PedidoResponse])
def listar_mis_pedidos(
    db: Session = Depends(get_db),
    usuario_logueado: dict = Depends(obtener_usuario_actual) 
):
    usuario_id = int(usuario_logueado.get("sub"))
    return PedidoService.listar_mis_pedidos(db, usuario_id)

@router.get("/{id}", response_model=PedidoResponse)
def obtener_pedido_por_id(
    id: int, 
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)    
):  
    return PedidoService.obtener_detalle(db, id)

@router.patch("/{id}/estado", response_model=PedidoResponse)
def actualizar_estado_pedido(
    id: int, 
    payload: ActualizarEstadoSchema, 
    db: Session = Depends(get_db),
    _ = Depends(verificar_admin)
):  
    return PedidoService.cambiar_estado(db, id, payload.estado)
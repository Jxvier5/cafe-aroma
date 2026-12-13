# routers/auth.py
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from database import get_db
from schemas.usuario import LoginRequest, LoginResponse, UserRegister, UserResponse
from services.usuario import UsuarioService
from utils.security import limitar_login

router = APIRouter(prefix="/api/auth", tags=["Autenticación"])


@router.post("/login", response_model=LoginResponse, dependencies=[Depends(limitar_login)])
def login(datos: LoginRequest, db: Session = Depends(get_db)):
    return UsuarioService.autenticar_usuario(db, datos)


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(limitar_login)])
def registrar(datos: UserRegister, db: Session = Depends(get_db)):
    # Registro público: el rol SIEMPRE es 'cliente'. Los empleados los crea un admin.
    return UsuarioService.registrar_usuario(db, datos, rol="cliente")
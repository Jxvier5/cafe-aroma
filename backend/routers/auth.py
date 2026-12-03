# // routers/auth.py
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from database import get_db
from schemas.usuario import LoginRequest, LoginResponse, UserRegister, UserResponse
from services.usuario import UsuarioService

router = APIRouter(prefix="/api/auth", tags=["Autenticación"])

@router.post("/login", response_model=LoginResponse)
def login(datos_login: LoginRequest, db: Session = Depends(get_db)):
    return UsuarioService.autenticar_usuario(db, datos_login)

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def registrar_usuario(datos_registro: UserRegister, db: Session = Depends(get_db)):
    return UsuarioService.registrar_usuario(db, datos_registro)
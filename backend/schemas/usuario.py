# // schemas/usuario.py
from pydantic import BaseModel, EmailStr
from typing import Optional

class LoginRequest(BaseModel):
    Correo: str
    Contrasena: str

class UserData(BaseModel):
    id: int
    Nombre: str
    Rol: str

    class Config:
        from_attributes = True

class LoginResponse(BaseModel):
    token: str
    user: UserData

class UserRegister(BaseModel):
    Nombre: str
    Correo: str
    Contrasena: str
    Rol: str = "cliente"

class UserResponse(BaseModel):
    id: int
    Nombre: str
    Correo: str
    Telefono: Optional[str] = None
    Foto_Perfil: Optional[str] = None
    Banner_Perfil: Optional[str] = None

    class Config:
        from_attributes = True
        
class UserUpdateProfile(BaseModel):
    nombre: str
    email: EmailStr
    telefono: Optional[str] = None

    class Config:
        from_attributes = True
        
class CambiarPasswordRequest(BaseModel):
    contrasena_actual: str
    contrasena_nueva: str
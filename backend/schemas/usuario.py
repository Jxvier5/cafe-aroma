# schemas/usuario.py
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

RolTipo = Literal["admin", "trabajador", "cliente"]


def _validar_password(v: str) -> str:
    if len(v) < 8:
        raise ValueError("La contraseña debe tener al menos 8 caracteres")
    if len(v.encode("utf-8")) > 72:
        raise ValueError("La contraseña es demasiado larga (máx. 72 bytes)")
    if not any(c.isalpha() for c in v) or not any(c.isdigit() for c in v):
        raise ValueError("La contraseña debe incluir letras y números")
    return v


class LoginRequest(BaseModel):
    Correo: str = Field(..., min_length=3, max_length=100)
    Contrasena: str = Field(..., min_length=1, max_length=128)


class UserData(BaseModel):
    id: int
    Nombre: str
    Rol: str
    model_config = ConfigDict(from_attributes=True)


class LoginResponse(BaseModel):
    token: str
    user: UserData


class UserRegister(BaseModel):
    """Registro PÚBLICO: nunca acepta rol (siempre 'cliente')."""
    model_config = ConfigDict(str_strip_whitespace=True)
    Nombre: str = Field(..., min_length=2, max_length=100)
    Correo: EmailStr
    Contrasena: str

    _pw = field_validator("Contrasena")(_validar_password)


class AdminUserCreate(UserRegister):
    Rol: Literal["admin", "trabajador"] = "trabajador"


class AdminUserUpdate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)
    Nombre: Optional[str] = Field(None, min_length=2, max_length=100)
    Rol: Optional[RolTipo] = None
    Activo: Optional[bool] = None


class UserResponse(BaseModel):
    id: int
    Nombre: str
    Correo: str
    Rol: str
    Activo: bool = True
    Telefono: Optional[str] = None
    Foto_Perfil: Optional[str] = None
    Banner_Perfil: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)


class UserUpdateProfile(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, from_attributes=True)
    nombre: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    telefono: Optional[str] = Field(None, max_length=20, pattern=r"^[0-9+\-\s()]*$")


class CambiarPasswordRequest(BaseModel):
    contrasena_actual: str = Field(..., max_length=128)
    contrasena_nueva: str

    _pw = field_validator("contrasena_nueva")(_validar_password)
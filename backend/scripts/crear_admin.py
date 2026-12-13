# Uso (desde /backend):  python -m scripts.crear_admin
import getpass
from database import SessionLocal, Base, engine
import models.usuario, models.producto, models.pedido  # noqa: F401
from repositories.usuario import UsuarioRepository
from utils.security import generar_hash_contrasena


def main():
    Base.metadata.create_all(bind=engine)
    nombre = input("Nombre: ").strip()
    correo = input("Correo: ").strip().lower()
    clave = getpass.getpass("Contraseña (mín. 8, letras y números): ")
    if len(clave) < 8:
        raise SystemExit("Contraseña muy corta.")
    db = SessionLocal()
    try:
        if UsuarioRepository.obtener_por_correo(db, correo):
            raise SystemExit("Ese correo ya existe. Para promoverlo usa SQL: UPDATE usuario SET Rol='admin' ...")
        UsuarioRepository.crear_usuario_con_cliente(db, nombre, correo, generar_hash_contrasena(clave), "admin")
        print("✅ Administrador creado.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
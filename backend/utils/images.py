# utils/images.py — acepta cualquier imagen real, la valida y la optimiza a WebP
import io
import os
import uuid
from fastapi import HTTPException, UploadFile, status
from PIL import Image, ImageOps

import config

Image.MAX_IMAGE_PIXELS = 50_000_000
UPLOAD_ROOT = os.path.join("static", "uploads")


def guardar_imagen(file: UploadFile, subdir: str, prefijo: str, max_px: int = 1600) -> str:
    """Valida que sea imagen real (jpg, png, webp, gif, bmp, tiff...), la redimensiona y
    la guarda como .webp. Devuelve la ruta relativa: /static/uploads/<subdir>/<archivo>."""
    datos = file.file.read(config.MAX_UPLOAD_BYTES + 1)
    if len(datos) > config.MAX_UPLOAD_BYTES:
        raise HTTPException(status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                            f"La imagen supera {config.MAX_UPLOAD_BYTES // 1024 // 1024} MB.")
    try:
        Image.open(io.BytesIO(datos)).verify()
        img = ImageOps.exif_transpose(Image.open(io.BytesIO(datos)))
        img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
        img.thumbnail((max_px, max_px))
    except Exception:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "El archivo no es una imagen válida.")

    carpeta = os.path.join(UPLOAD_ROOT, subdir)
    os.makedirs(carpeta, exist_ok=True)
    nombre = f"{prefijo}_{uuid.uuid4().hex[:12]}.webp"
    img.save(os.path.join(carpeta, nombre), "WEBP", quality=85)
    return f"/static/uploads/{subdir}/{nombre}"


def borrar_imagen_local(url: str | None) -> None:
    """Borra un archivo subido anteriormente (solo si está dentro de static/uploads)."""
    if not url or "/static/uploads/" not in url:
        return
    ruta = os.path.normpath(url.split("/static/", 1)[1].lstrip("/"))
    ruta = os.path.join("static", ruta)
    base = os.path.abspath(UPLOAD_ROOT)
    if os.path.abspath(ruta).startswith(base) and os.path.isfile(ruta):
        try:
            os.remove(ruta)
        except OSError:
            pass
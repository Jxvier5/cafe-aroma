# main.py
import os
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

import config
from database import Base, engine
import models.usuario, models.producto, models.pedido  # noqa: F401  (registra tablas)
from routers import producto, auth, usuario, pedido

app = FastAPI(
    title="Café Aroma API",
    version="2.0.0",
    description="API por capas (Router → Service → Repository) con RBAC: admin, trabajador, cliente",
    docs_url="/docs" if config.ENTORNO != "produccion" else None,
    redoc_url=None,
)

Base.metadata.create_all(bind=engine)  # crea tablas nuevas; los cambios a existentes van en /migrations
os.makedirs(os.path.join("static", "uploads"), exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.middleware("http")
async def cabeceras_seguridad(request: Request, call_next):
    resp = await call_next(request)
    resp.headers.setdefault("X-Content-Type-Options", "nosniff")
    resp.headers.setdefault("X-Frame-Options", "DENY")
    resp.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    return resp


app.include_router(auth.router)
app.include_router(usuario.router)
app.include_router(producto.router)
app.include_router(pedido.router)


@app.get("/api/health", tags=["Health"])
def health():
    return {"status": "online", "version": app.version}
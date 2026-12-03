# // main.py
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import Base, engine
from routers import producto, auth, usuario, pedido

app = FastAPI(
    title="Café Aroma API", 
    version="1.1.0",
    description="Backend reestructurado con arquitectura por capas (Router, Service, Repository)"
)

os.makedirs(os.path.join("static", "uploads", "avatars"), exist_ok=True)
os.makedirs(os.path.join("static", "uploads", "banners"), exist_ok=True)

app.mount("/static", StaticFiles(directory="static"), name="static")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(usuario.router)
app.include_router(producto.router)
app.include_router(pedido.router)

@app.get("/", tags=["Health"])
def read_root():
    return {
        "status": "Online", 
        "message": "API de Café Aroma reestructurada exitosamente."
    }
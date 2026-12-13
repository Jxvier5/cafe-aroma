# ☕ Café Aroma

Sistema web para una cafetería-panadería: los clientes navegan el menú, personalizan productos, arman su carrito y envían el pedido; el personal gestiona la cola en tiempo real y el administrador controla productos, equipo, métricas y registros.

**Propuesta de valor:** pedidos sin filas (pick-up), cola operativa para baristas, control de stock en vivo y panel de métricas, con un diseño mobile-first listo para convertirse en PWA.

## Arquitectura

```
React + Vite + Tailwind v4 (SPA)  ──HTTP/JSON + JWT──▶  FastAPI  ──SQLAlchemy──▶  MySQL
 react-router · Context (Auth/Cart/Branch)               Router → Service → Repository
```

- **Frontend:** rutas con layouts separados (`ClientLayout`, `AdminLayout`, `StaffLayout`) y `ProtectedRoute` (valida sesión y rol). Los paneles se cargan con `lazy`, así el cliente no descarga código de administración.
- **Backend:** capas Router (HTTP) → Service (reglas de negocio) → Repository (SQL). Los roles se validan en **cada request contra la BD**: desactivar a alguien o cambiar su rol surte efecto de inmediato.
- **Flujo de compra:** `MenuView` (notas por producto) → `CartContext` (persistente en localStorage) → `CartView` → `CheckoutView` (requiere login/registro) → `POST /api/pedidos/`. El backend **ignora cualquier total del frontend**: recalcula precios, subtotal e impuesto desde la BD, valida stock con bloqueo de filas (`SELECT … FOR UPDATE`) y descuenta inventario en la misma transacción.
- **Estados del pedido:** `Pendiente → Preparando → Listo → Entregado` (o `Cancelado`, que devuelve el stock). Los saltos inválidos se rechazan en el backend.

## Roles y permisos

| Capacidad | cliente | trabajador | admin |
|---|:--:|:--:|:--:|
| Ver Home / Menú, usar carrito | ✅ | ✅ | ✅ |
| Hacer pedidos, ver su historial, editar su perfil | ✅ | ✅ | ✅ |
| Ver cola de pedidos y cambiar estados | ❌ | ✅ | ✅ |
| Cambiar stock y disponibilidad del día | ❌ | ✅ | ✅ |
| Crear / editar precios / eliminar productos | ❌ | ❌ | ✅ |
| Ventas del día, registros históricos, métricas | ❌ | ❌ | ✅ |
| Crear empleados, cambiar roles, desactivar cuentas | ❌ | ❌ | ✅ |

Rutas: cliente `/`, trabajador `/staff`, admin `/admin`. El registro público **siempre** crea clientes.

## Estructura y dónde editar

| Quiero cambiar… | Archivo |
|---|---|
| Nombre, slogan, logo, textos del Home, banners, beneficios | `frontend/src/config/brandConfig.js` |
| Sucursales, horarios, teléfonos | `brandConfig.js` → `branches` |
| Moneda, impuesto mostrado, límites, refrescos | `brandConfig.js` (`currency`, `taxRate`, `maxQtyPerLine`…) |
| Íconos de categorías | `brandConfig.js` → `categoryIcons` |
| Colores | `frontend/src/index.css` → bloque `@theme` |
| Logo | `frontend/public/logo.svg` |
| **Impuesto real**, zona horaria, CORS, límites de subida | `backend/.env` (`TASA_IMPUESTO`, `UTC_OFFSET_HORAS`, `CORS_ORIGINS`, `MAX_UPLOAD_MB`) |
| Flujo de estados | `backend/services/pedido.py` (`FLUJO`) y `frontend/src/utils/estados.js` |
| Reglas de contraseña | `backend/schemas/usuario.py` y `utils/validators.js` + `brandConfig.passwordMinLength` |

> Si cambias `TASA_IMPUESTO` en el backend, cambia también `taxRate` en `brandConfig.js` (el frontend solo muestra un estimado).

## Requisitos
Python 3.11+, Node.js 20.19+ (o 22.12+), MySQL 8+.

## Variables de entorno

`backend/.env` (copia `.env.example`): `DB_*`, `JWT_SECRET` (≥ 32 caracteres, obligatorio), `JWT_ALGORITHM`, `ACCESS_TOKEN_EXPIRE_MINUTES`, `CORS_ORIGINS`, `TASA_IMPUESTO`, `UTC_OFFSET_HORAS`, `MAX_UPLOAD_MB`.

`frontend/.env`:
```
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

## Instalación

### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    |   Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env            # y edítalo
# Base de datos existente: ejecuta una sola vez migrations/001_roles_notas_indices.sql
# Base nueva: crea el esquema vacío (CREATE DATABASE cafe_aroma;) y la app crea las tablas al iniciar.
python -m scripts.crear_admin   # crea el primer administrador
uvicorn main:app --reload --port 8000
```
Documentación interactiva: http://127.0.0.1:8000/docs

### Frontend
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # producción → dist/
```

## Seguridad
- Contraseñas con bcrypt; política mínima de 8 caracteres con letras y números.
- JWT con expiración + validación de usuario activo y rol en cada request.
- Totales y precios recalculados en el servidor; stock con bloqueo transaccional.
- Subida de imágenes: se verifica que sean imágenes reales (cualquier formato), se limitan a `MAX_UPLOAD_MB`, se re-codifican a WebP y se guardan con nombre aleatorio. Se rechaza SVG a propósito (puede contener scripts).
- CORS restringido a `CORS_ORIGINS`, cabeceras de seguridad, docs desactivadas con `ENTORNO=produccion`.
- Límite de intentos en login/registro (en memoria; con varios procesos usa Redis).
- **Nunca** subas `.env` al repositorio. Rota `JWT_SECRET` y la clave de MySQL si alguna vez se expusieron.

## Despliegue
- **Backend:** `uvicorn main:app --host 0.0.0.0 --port 8000` detrás de Nginx/Caddy con HTTPS; `ENTORNO=produccion`; `CORS_ORIGINS=https://tudominio.com`. La carpeta `static/uploads` debe persistir (volumen o almacenamiento de objetos).
- **Frontend:** `npm run build` y servir `dist/`. Como usa `BrowserRouter`, el servidor debe devolver `index.html` para cualquier ruta:
  - Nginx: `try_files $uri /index.html;`
  - Netlify/Cloudflare Pages: `/*  /index.html  200`
- Define `VITE_API_BASE_URL=https://api.tudominio.com/api` **antes** de compilar.
- Dominio gratuito: Netlify/Vercel/Cloudflare Pages para el frontend y Render/Railway/Fly.io para el backend + MySQL gestionado.

## Escalabilidad futura
- **PWA:** ya hay `manifest.webmanifest` y meta tags. Falta añadir iconos PNG 192/512 y un service worker (`vite-plugin-pwa`).
- **App nativa:** la API ya es independiente; se puede consumir desde React Native/Expo.
- **Imágenes:** ya se redimensionan y convierten a WebP. Siguiente paso: S3/Cloudinary + CDN.
- Pagos en línea (Stripe/Yappy), notificaciones push, WebSockets en vez de polling, Alembic para migraciones, tests (pytest + Vitest) y Redis para rate-limit.

## Solución de problemas
| Síntoma | Causa / solución |
|---|---|
| `RuntimeError: Define JWT_SECRET` | Falta `JWT_SECRET` (≥ 32 caracteres) en `backend/.env`. |
| CORS bloqueado en el navegador | Agrega el origen exacto (protocolo + puerto) a `CORS_ORIGINS` y reinicia uvicorn. |
| 401 al entrar a un panel | Sesión expirada o cuenta desactivada: vuelve a iniciar sesión. |
| 403 | Tu rol no tiene permiso (ver matriz). |
| 404 al recargar `/admin` en producción | Falta el fallback a `index.html` del servidor. |
| `Unknown column 'Activo'` | No ejecutaste la migración SQL. |
| Fotos no cargan | Revisa `VITE_API_BASE_URL` y que el backend sirva `/static`. |
| Error 422 al guardar | Mensaje de validación del backend (precio ≤ 0, contraseña débil, etc.). |
| Fechas con 5 h de diferencia | Usa el backend actualizado (serializa UTC) y revisa `UTC_OFFSET_HORAS`. |